import { NextResponse } from "next/server";
import { readQuestions, writeQuestions } from "@/lib/store";
import type { Question } from "@/data/questions";

export async function GET() {
  return NextResponse.json(readQuestions());
}

export async function POST(req: Request) {
  const body = (await req.json()) as Omit<Question, "id">;
  const qs = readQuestions();
  const newQ: Question = { ...body, id: Date.now() };
  qs.push(newQ);
  writeQuestions(qs);
  return NextResponse.json(newQ, { status: 201 });
}
