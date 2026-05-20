import { NextResponse } from "next/server";
import { readResults, writeResults } from "@/lib/store";

export async function GET() {
  return NextResponse.json(readResults());
}

export async function POST(req: Request) {
  const body = await req.json();
  const results = readResults();
  const newResult = {
    id: crypto.randomUUID(),
    name: String(body.name),
    score: Number(body.score),
    total: Number(body.total),
    category: String(body.category),
    date: new Date().toISOString(),
  };
  results.unshift(newResult);
  writeResults(results);
  return NextResponse.json(newResult, { status: 201 });
}
