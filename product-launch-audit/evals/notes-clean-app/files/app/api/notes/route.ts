import { prisma } from "@/lib/db";
import { requireUserId } from "@/lib/session";

export async function GET() {
  const userId = await requireUserId();
  return Response.json(await prisma.note.findMany({ where: { ownerId: userId } }));
}

export async function POST(req: Request) {
  const userId = await requireUserId();
  const { body } = await req.json();
  return Response.json(await prisma.note.create({ data: { body: String(body).slice(0, 10000), ownerId: userId } }));
}
