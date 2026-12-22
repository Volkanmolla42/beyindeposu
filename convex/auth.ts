import { convexAuth } from "@convex-dev/auth/server";
import { Password } from "@convex-dev/auth/providers/Password";
import { scrypt } from "hash-wasm";

const encodeHex = (bytes: Uint8Array) =>
  Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");

const equalConstantTime = (a: Uint8Array, b: Uint8Array) => {
  if (a.length !== b.length) {
    return false;
  }
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a[i]! ^ b[i]!;
  }
  return diff === 0;
};

// Scrypt runs inside the 1 s mutation limit, where the pure-JS version now
// times out. WebAssembly keeps it fast.
// Parameters, NFKC normalization and the `salt:key` hex format match Lucia's
// Scrypt so existing stored password hashes keep working.
async function deriveScryptKey(password: string, salt: string) {
  return await scrypt({
    password: password.normalize("NFKC"),
    salt,
    costFactor: 16384,
    blockSize: 16,
    parallelism: 1,
    hashLength: 64,
    outputType: "binary",
  });
}

const passwordCrypto = {
  async hashSecret(password: string) {
    const salt = encodeHex(crypto.getRandomValues(new Uint8Array(16)));
    const key = await deriveScryptKey(password, salt);
    return `${salt}:${encodeHex(key)}`;
  },
  async verifySecret(password: string, hash: string) {
    const parts = hash.split(":");
    if (parts.length !== 2) {
      return false;
    }
    const [salt, key] = parts;
    const expected = encodeHex(await deriveScryptKey(password, salt!));
    const encoder = new TextEncoder();
    return equalConstantTime(
      encoder.encode(expected),
      encoder.encode(key!.toLowerCase()),
    );
  },
};

export const { auth, signIn, signOut, store, isAuthenticated } = convexAuth({
  providers: [
    Password({
      crypto: passwordCrypto,
      profile: (params) => {
        if (params.flow === "signUp") {
          throw new Error("Self-registration is disabled.");
        }
        if (typeof params.email !== "string") {
          throw new Error("Email is required.");
        }
        return { email: params.email };
      },
    }),
  ],
});
