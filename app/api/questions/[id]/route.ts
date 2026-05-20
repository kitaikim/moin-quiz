import { NextResponse } from "next/server";
import { readQuestions, writeQuestions } from "@/lib/store";

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = await req.json();
  const qs = readQuestions();
  const idx = qs.findIndex((q) => q.id === Number(id));
  if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });
  qs[idx] = { ...qs[idx], ...body };
  writeQuestions(qs);
  return NextResponse.json(qs[idx]);
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const qs = readQuestions().filter((q) => q.id !== Number(id));
  writeQuestions(qs);
  return NextResponse.json({ ok: true });
}
