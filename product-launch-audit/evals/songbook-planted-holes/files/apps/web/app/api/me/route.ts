import { serverClient } from "@/lib/supabase-server";
export async function GET() {
  const db = serverClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) return new Response("Unauthorized", { status: 401 });
  return Response.json({ id: user.id, email: user.email });
}
