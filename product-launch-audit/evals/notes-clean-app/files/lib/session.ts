import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
export async function requireUserId(): Promise<string> {
  const s = await getServerSession(authOptions);
  if (!s?.user?.id) throw new Response("Unauthorized", { status: 401 });
  return s.user.id;
}
