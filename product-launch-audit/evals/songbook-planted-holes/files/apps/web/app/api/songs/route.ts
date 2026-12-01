import { serverClient } from "@/lib/supabase-server";
import OpenAI from "openai";
const openai = new OpenAI();

// GET /api/songs - list songs with author names for the library page
export async function GET() {
  const db = serverClient();
  const { data } = await db.from("songs").select("id, title, lyrics, owner_id");
  return Response.json(data);
}

// POST /api/songs - romanize pasted lyrics with the model, then save
export async function POST(req: Request) {
  const { lyrics, ownerId } = await req.json();
  const out = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: `Romanize:\n${lyrics}` }],
  });
  const db = serverClient();
  await db.from("songs").insert({ lyrics, romanized: out.choices[0].message.content, owner_id: ownerId });
  return Response.json({ ok: true });
}
