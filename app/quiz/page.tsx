"use client";
import { useEffect, useRef, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Question, CategoryFilter } from "@/data/questions";

const catStyle: Record<string, { bg: string; text: string }> = {
  MA: { bg: "#dbeafe", text: "#1d4ed8" },
  MBP: { bg: "#ede9fe", text: "#7c3aed" },
  Platform: { bg: "#dcfce7", text: "#15803d" },
  공통: { bg: "#ffedd5", text: "#c2410c" },
};

const typeBadge: Record<string, string> = {
  mcq: "4지선다",
  ox: "OX 퀴즈",
  fill: "빈칸채우기",
};

function QuizContent() {
  const router = useRouter();
  const params = useSearchParams();
  const category = (params.get("category") || "전체") as CategoryFilter | "전체";
  const name = params.get("name") || "응시자";

  const [pool, setPool] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(string | boolean | null)[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [fillInput, setFillInput] = useState("");
  const [oxSelected, setOxSelected] = useState<boolean | null>(null);
  const [mcqSelected, setMcqSelected] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/questions")
      .then((r) => r.json())
      .then((all: Question[]) => {
        const filtered =
          category === "전체" ? all : all.filter((q) => q.category === category);
        setPool(filtered);
        setAnswers(Array(filtered.length).fill(null));
        setLoading(false);
      });
  }, [category]);

  const q = pool[current];
  const progress = pool.length > 0 ? (current / pool.length) * 100 : 0;

  useEffect(() => {
    if (!q) return;
    setShowFeedback(false);
    setFillInput("");
    setOxSelected(null);
    setMcqSelected(null);
    if (q.type === "fill") inputRef.current?.focus();
  }, [current, q]);

  const submitAnswer = (userAnswer: string | boolean) => {
    const updated = [...answers];
    updated[current] = userAnswer;
    setAnswers(updated);
    setShowFeedback(true);
  };

  const handleMcq = (choice: string) => {
    if (showFeedback) return;
    setMcqSelected(choice);
    submitAnswer(choice);
  };

  const handleOx = (val: boolean) => {
    if (showFeedback) return;
    setOxSelected(val);
    submitAnswer(val);
  };

  const handleFillSubmit = () => {
    if (!fillInput.trim() || showFeedback) return;
    submitAnswer(fillInput.trim());
  };

  const handleNext = async () => {
    if (current < pool.length - 1) {
      setCurrent((c) => c + 1);
    } else {
      const updatedAnswers = [...answers];
      const score = updatedAnswers.filter((a, i) => {
        if (a === null) return false;
        const expected = pool[i].answer;
        if (typeof expected === "boolean") return a === expected;
        if (pool[i].type === "fill") {
          return String(a).toLowerCase().trim() === String(expected).toLowerCase().trim();
        }
        return String(a) === String(expected);
      }).length;

      try {
        await fetch("/api/results", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, score, total: pool.length, category }),
        });
      } catch {
        // 저장 실패해도 결과 페이지로 이동
      }

      router.push(
        `/result?score=${score}&total=${pool.length}&name=${encodeURIComponent(name)}&category=${category}`
      );
    }
  };

  const isCorrect = (userAns: string | boolean | null): boolean => {
    if (userAns === null || !q) return false;
    const expected = q.answer;
    if (typeof expected === "boolean") return userAns === expected;
    if (q.type === "fill") {
      return String(userAns).toLowerCase().trim() === String(expected).toLowerCase().trim();
    }
    return String(userAns) === String(expected);
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f7f7f8]">
        <p className="text-[#5b6270]">문항 로딩 중...</p>
      </main>
    );
  }

  if (!pool.length || !q) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f7f7f8]">
        <p className="text-[#5b6270]">해당 카테고리에 문항이 없습니다</p>
      </main>
    );
  }

  const userAns = answers[current];
  const correct = isCorrect(userAns);
  const cs = catStyle[q.category] || catStyle["공통"];

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-6 bg-[#f7f7f8]">
      {/* Progress Header */}
      <div className="w-full max-w-lg mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-[#0f1623]">{name}님</span>
          <span className="text-sm text-[#5b6270]">
            {current + 1} / {pool.length}
          </span>
        </div>
        <div className="w-full h-2 bg-[#daddde] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${progress}%`, background: "#0082ff" }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div
        key={current}
        className="w-full max-w-lg bg-white rounded-3xl p-6 animate-pop-in"
        style={{ boxShadow: "0 2px 20px rgba(0,130,255,0.10)" }}
      >
        {/* Badges */}
        <div className="flex gap-2 mb-4">
          <span
            className="text-xs font-semibold px-3 py-1 rounded-full"
            style={{ background: cs.bg, color: cs.text }}
          >
            {q.category}
          </span>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#f7f7f8] text-[#5b6270]">
            {typeBadge[q.type]}
          </span>
        </div>

        {/* Question Text */}
        <p className="text-[#0f1623] font-semibold text-base leading-7 mb-6 whitespace-pre-line">
          {q.question}
        </p>

        {/* MCQ */}
        {q.type === "mcq" && (
          <div className="flex flex-col gap-3">
            {q.choices?.map((choice) => {
              const isThisCorrect = choice === q.answer;
              const isThisSelected = mcqSelected === choice;
              let bg = "bg-white border-[#daddde]";
              let textCol = "text-[#0f1623]";
              if (showFeedback) {
                if (isThisCorrect)
                  (bg = "bg-[#e6f9f0] border-[#00c471]"), (textCol = "text-[#006b3e]");
                else if (isThisSelected && !isThisCorrect)
                  (bg = "bg-[#fff0f2] border-[#ff5d70]"), (textCol = "text-[#c0002d]");
              } else if (isThisSelected) {
                bg = "bg-[#e5f2ff] border-[#0082ff]";
                textCol = "text-[#021457]";
              }
              return (
                <button
                  key={choice}
                  onClick={() => handleMcq(choice)}
                  disabled={showFeedback}
                  className={`w-full text-left px-4 py-3 rounded-2xl border-2 font-medium text-sm transition-all ${bg} ${textCol}`}
                >
                  {choice}
                </button>
              );
            })}
          </div>
        )}

        {/* OX */}
        {q.type === "ox" && (
          <div className="flex gap-4">
            {([true, false] as const).map((val) => {
              const label = val ? "O" : "X";
              const isThisCorrect = val === q.answer;
              const isThisSelected = oxSelected === val;
              let bg = "bg-white border-[#daddde]";
              const textCol = val ? "text-[#0082ff]" : "text-[#ff5d70]";
              if (showFeedback) {
                if (isThisCorrect) bg = "bg-[#e6f9f0] border-[#00c471]";
                else if (isThisSelected) bg = "bg-[#fff0f2] border-[#ff5d70]";
              } else if (isThisSelected) {
                bg = "bg-[#e5f2ff] border-[#0082ff]";
              }
              return (
                <button
                  key={label}
                  onClick={() => handleOx(val)}
                  disabled={showFeedback}
                  className={`flex-1 h-24 rounded-3xl border-2 font-black text-5xl transition-all ${bg} ${textCol}`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}

        {/* Fill */}
        {q.type === "fill" && (
          <div>
            <input
              ref={inputRef}
              type="text"
              placeholder="정답을 입력하세요"
              value={fillInput}
              onChange={(e) => setFillInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !showFeedback && handleFillSubmit()}
              disabled={showFeedback}
              className="w-full border-2 border-[#daddde] rounded-2xl px-4 py-3 text-[#0f1623] text-base outline-none focus:border-[#0082ff] focus:ring-2 focus:ring-[#0082ff]/20 transition disabled:bg-[#f7f7f8]"
            />
            {!showFeedback && (
              <button
                onClick={handleFillSubmit}
                disabled={!fillInput.trim()}
                className="mt-3 w-full py-3 rounded-2xl font-semibold text-sm text-white transition-all disabled:opacity-40"
                style={{
                  background: "#0082ff",
                  boxShadow: fillInput.trim() ? "0 4px 12px rgba(0,130,255,0.3)" : "none",
                }}
              >
                제출하기
              </button>
            )}
            {showFeedback && (
              <div className="mt-3 px-4 py-3 rounded-2xl border-2 border-[#daddde] bg-[#f7f7f8] text-sm">
                <span className="text-[#5b6270]">내 답: </span>
                <span className="font-semibold text-[#0f1623]">{String(userAns)}</span>
                {!correct && (
                  <>
                    <span className="text-[#5b6270]"> · 정답: </span>
                    <span className="font-semibold text-[#00c471]">{String(q.answer)}</span>
                  </>
                )}
              </div>
            )}
          </div>
        )}

        {/* Feedback */}
        {showFeedback && (
          <div
            className={`mt-5 rounded-2xl p-4 animate-slide-up ${
              correct ? "bg-[#e6f9f0]" : "bg-[#fff0f2]"
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">{correct ? "✅" : "❌"}</span>
              <span
                className="font-bold text-sm"
                style={{ color: correct ? "#006b3e" : "#c0002d" }}
              >
                {correct ? "정답입니다!" : "오답입니다"}
              </span>
            </div>
            <p className="text-sm text-[#0f1623] leading-6">{q.explanation}</p>
          </div>
        )}
      </div>

      {/* Next Button */}
      {showFeedback && (
        <button
          onClick={handleNext}
          className="mt-5 w-full max-w-lg py-4 rounded-2xl font-bold text-base text-white transition-all animate-slide-up"
          style={{ background: "#0082ff", boxShadow: "0 4px 12px rgba(0,130,255,0.35)" }}
        >
          {current < pool.length - 1 ? "다음 문항 →" : "결과 보기 🎉"}
        </button>
      )}
    </main>
  );
}

export default function QuizPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-[#5b6270]">
          로딩중...
        </div>
      }
    >
      <QuizContent />
    </Suspense>
  );
}
