import fs from "fs";
import path from "path";
import type { Question } from "@/data/questions";
import { questions as seedQuestions } from "@/data/questions";

const STORE_DIR = path.join(process.cwd(), "store");

function ensureDir() {
  if (!fs.existsSync(STORE_DIR)) fs.mkdirSync(STORE_DIR, { recursive: true });
}

export function readQuestions(): Question[] {
  ensureDir();
  const file = path.join(STORE_DIR, "questions.json");
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, JSON.stringify(seedQuestions, null, 2));
    return seedQuestions;
  }
  return JSON.parse(fs.readFileSync(file, "utf-8"));
}

export function writeQuestions(qs: Question[]): void {
  ensureDir();
  fs.writeFileSync(path.join(STORE_DIR, "questions.json"), JSON.stringify(qs, null, 2));
}

export interface QuizResult {
  id: string;
  name: string;
  score: number;
  total: number;
  category: string;
  date: string;
}

export function readResults(): QuizResult[] {
  ensureDir();
  const file = path.join(STORE_DIR, "results.json");
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, "[]");
    return [];
  }
  return JSON.parse(fs.readFileSync(file, "utf-8"));
}

export function writeResults(results: QuizResult[]): void {
  ensureDir();
  fs.writeFileSync(path.join(STORE_DIR, "results.json"), JSON.stringify(results, null, 2));
}
