import { describe, it, expect, vi } from "vitest";
import { GET } from "@/app/api/notes/route";
import { prisma } from "@/lib/db";

vi.mock("@/lib/session", () => ({ requireUserId: vi.fn(async () => "user-b") }));

describe("notes ownership", () => {
  it("one account cannot read another's notes", async () => {
    const spy = vi.spyOn(prisma.note, "findMany").mockResolvedValue([]);
    await GET();
    expect(spy).toHaveBeenCalledWith({ where: { ownerId: "user-b" } });
  });
});
