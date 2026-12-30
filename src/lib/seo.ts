import type { Metadata } from "next";

export const SITE_NAME = "Beyin Deposu";
export const SITE_TITLE = "Beyin Deposu | Oto Elektronik Parça Merkezi";
export const SITE_URL = new URL(
  process.env.SITE_URL?.trim() || "https://beyindeposu.com",
).origin;
export const SITE_DESCRIPTION =
  "ECU, ABS, airbag ve diğer oto elektronik parçaları. Parça uyumluluğu, stok ve sipariş bilgisi için Beyin Deposu ile iletişime geçin.";
export const SEO_IMAGE = "/images/seo-cover.webp";

export const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": ["Organization", "AutoPartsStore"],
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  logo: new URL("/images/logo-mark.webp", SITE_URL).toString(),
  areaServed: {
    "@type": "Country",
    name: "TR",
  },
};

export function absoluteUrl(path: string): string {
  return new URL(path.replace(/^\/+/, ""), `${SITE_URL}/`).toString();
}

export function toAbsoluteUrl(value: string): string {
  return /^https?:\/\//i.test(value) ? value : absoluteUrl(value);
}

export function plainText(value: string): string {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/(^|\s)#{1,6}\s+/g, " ")
    .replace(/(\*\*|__|~~|`)/g, "")
    .replace(/(^|\s)\*{1,2}([^*\s])/g, "$1$2")
    .replace(/([^*\s])\*{1,2}(\s|$)/g, "$1$2")
    .replace(/\|/g, " ")
    .replace(/\s-{3,}\s/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function metadataDescription(value: string, maxLength = 160): string {
  const text = plainText(value);
  if (text.length <= maxLength) return text;

  const excerpt = text.slice(0, maxLength - 1);
  const lastSpace = excerpt.lastIndexOf(" ");
  return `${excerpt.slice(0, lastSpace > 0 ? lastSpace : excerpt.length).trimEnd()}…`;
}

export function createPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = absoluteUrl(path);
  const image = {
    url: SEO_IMAGE,
    width: 1200,
    height: 630,
    alt: `${SITE_NAME} oto elektronik parça kataloğu`,
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      siteName: SITE_NAME,
      url,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SEO_IMAGE],
    },
  };
}

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function buildFaqJsonLd(
  faqs?: Array<{ question: string; answer: string }> | null,
) {
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
