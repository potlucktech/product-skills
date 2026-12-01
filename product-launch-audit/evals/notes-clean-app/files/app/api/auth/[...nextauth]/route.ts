import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";
import { signInLimit } from "@/lib/ratelimit";

const handler = NextAuth(authOptions);
export { handler as GET };

// Sign-in requests are rate-limited per IP before NextAuth handles them.
export async function POST(req: Request, ctx: { params: { nextauth: string[] } }) {
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";
  const { success } = await signInLimit.limit(`signin:${ip}`);
  if (!success) return new Response("Too many requests", { status: 429 });
  return handler(req, ctx);
}
