export { default } from "next-auth/middleware";
// Every API route except sign-in requires a session.
export const config = { matcher: ["/api/((?!auth).*)"] };
