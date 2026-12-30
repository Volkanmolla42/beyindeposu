import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  metadataDescription,
  plainText,
  serializeJsonLd,
  SITE_NAME,
} from "@/lib/seo";
import {
  getPublicBrands,
  getPublicProductBySlug,
  getPublicRelatedProducts,
} from "@/lib/seo-data";
import { PRODUCT_IMAGE_PLACEHOLDER } from "@/lib/product-images";
import { slugify, LOCAL_BRAND_LOGOS } from "@/app/admin/admin-utils";
import { ProductDetailSkeleton } from "@/components/RouteSkeletons";
import ProductDetailClient from "./ProductDetailClient";

type ProductRouteProps = {
  params: Promise<{ slug: string }>;
};

function getProductImages(images: readonly string[]): string[] {
  return images.map((image) => new URL(image, absoluteUrl("/")).toString());
}

export async function generateMetadata({ params }: ProductRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getPublicProductBySlug(slug);

  if (!product) notFound();

  const productTitle = product.title.trim() || "Oto elektronik parça";
  const oemNumber = product.oemNumber.trim();
  const titleIncludesOem = productTitle
    .toLocaleLowerCase("tr-TR")
    .includes(oemNumber.toLocaleLowerCase("tr-TR"));
  const titleText = oemNumber && !titleIncludesOem
    ? `${productTitle} ${oemNumber}`
    : productTitle;
  const title = product.metaTitle?.trim() || `${titleText} | ${SITE_NAME}`;
  const descriptionText = plainText(product.metaDescription?.trim() || product.description);
  const description = metadataDescription(
    descriptionText || `${oemNumber} kodlu ${productTitle}. Parça uyumluluğu ve stok bilgisi için iletişime geçin.`,
  );
  const path = `/parcalar/${product.slug}`;
  const productImages = getProductImages(product.images);
  const socialImages = productImages.length > 0
    ? productImages
    : [absoluteUrl(PRODUCT_IMAGE_PLACEHOLDER)];

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      type: "article",
      images: socialImages.map((image) => ({
        url: image,
        alt: `${titleText} görseli`,
      })),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: socialImages,
    },
    robots: { index: true, follow: true },
  };
}

async function ProductDetailContent({ params }: ProductRouteProps) {
  const { slug } = await params;
  const [product, brands] = await Promise.all([
    getPublicProductBySlug(slug),
    getPublicBrands(),
  ]);

  if (!product) notFound();

  const relatedProducts = await getPublicRelatedProducts(
    product.categoryId,
    product.categorySlug,
  );

  const brandSlug = product.brand ? slugify(product.brand) : "";
  const brandInfo = brands.find(
    (b) =>
      b.name.toLowerCase() === product.brand?.toLowerCase() ||
      b.slug.toLowerCase() === brandSlug,
  );
  const brandLogoUrl =
    brandInfo?.logoUrl ||
    LOCAL_BRAND_LOGOS[brandSlug] ||
    (brandSlug ? `/images/brands/${brandSlug}.svg` : null);

  const productImages = getProductImages(product.images);
  const itemCondition =
    product.condition === "Sıfır"
      ? "https://schema.org/NewCondition"
      : product.condition === "Revizyonlu"
        ? "https://schema.org/RefurbishedCondition"
        : "https://schema.org/UsedCondition";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: metadataDescription(product.description, 300),
    image: productImages.length > 0 ? productImages : [absoluteUrl(PRODUCT_IMAGE_PLACEHOLDER)],
    sku: product.oemNumber,
    mpn: product.oemNumber,
    brand: product.brand ? { "@type": "Brand", name: product.brand } : undefined,
    category: product.category?.name,
    itemCondition,
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/parcalar/${product.slug}`),
      priceCurrency: "TRY",
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition,
      seller: {
        "@type": "AutoPartsStore",
        name: SITE_NAME,
        url: absoluteUrl("/"),
      },
    },
  };
  const breadcrumbItems: Array<{ name: string; path: string }> = [
    { name: "Ana Sayfa", path: "/" },
    { name: "Parçalar", path: "/parcalar" },
    ...(product.category?.name && product.category?.slug
      ? [{ name: product.category.name, path: `/kategoriler/${product.category.slug}` }]
      : []),
    { name: product.title, path: `/parcalar/${product.slug}` },
  ];
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(breadcrumbItems);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <Suspense fallback={<ProductDetailSkeleton />}>
        <ProductDetailClient
          slug={slug}
          initialProduct={product}
          initialRelatedProducts={relatedProducts}
          brandLogoUrl={brandLogoUrl}
        />
      </Suspense>
    </>
  );
}

export default function ProductPage({ params }: ProductRouteProps) {
  return (
    <Suspense fallback={<ProductDetailSkeleton />}>
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
