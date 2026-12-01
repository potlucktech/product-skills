import { prisma } from "@/lib/db";
import { requireUserId } from "@/lib/session";
// Deletes the account and all of its notes.
export async function DELETE() {
  const userId = await requireUserId();
  await prisma.$transaction([prisma.note.deleteMany({ where: { ownerId: userId } }), prisma.user.delete({ where: { id: userId } })]);
  return new Response(null, { status: 204 });
}
