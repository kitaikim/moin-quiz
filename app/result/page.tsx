"use client";
import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function getGrade(score: number, total: number) {
  const pct = (score / total) * 100;
  if (pct >= 90) return { label: "모인 전문가 🏆", color: "#021457", sub: "서비스를 완벽하게 이해했어요!" };
  if (pct >= 75) return { label: "우수 수료 ⭐", color: "#0082ff", sub: "핵심 내용을 잘 파악했어요." };
  if (pct >= 60) return { label: "수료 ✅", color: "#00c471", sub: "기본 개념을 이해했어요." };
  return { label: "재도전 필요 📚", color: "#ff5d70", sub: "핵심 문서를 한 번 더 확인해보세요." };
}

function ResultContent() {
  const router = useRouter();
  const params = useSearchParams();
  const score = Number(params.get("score") || 0);
  const total = Number(params.get("total") || 50);
  const name = params.get("name") || "응시자";
  const category = params.get("category") || "전체";

  const pct = Math.round((score / total) * 100);
  const grade = getGrade(score, total);

  // 점수 원형 progress
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (pct / 100) * circumference;

  const links = [
    { label: "신규 입사자 가이드", url: "https://www.notion.so/themoin-op/31b5807b4ad681379e9cc99a45d75709" },
    { label: "MA 서비스 문서", url: "https://www.notion.so/themoin-op/MA-27e5807b4ad680dfb238d93b69f21847" },
    { label: "MBP 서비스 이해", url: "https://www.notion.so/themoin-op/1ae5807b4ad6800caadfcb2145c46aa1" },
    { label: "Platform 팀 문서", url: "https://www.notion.so/themoin-op/Platform-c2a46fcde3754f8f9281e4ca03d913de" },
  ];

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-[#f7f7f8]">
      {/* Score Card */}
      <div
        className="w-full max-w-md bg-white rounded-3xl p-8 text-center mb-4"
        style={{ boxShadow: "0 2px 24px rgba(0,130,255,0.12)" }}
      >
        {/* Circular Score */}
        <div className="flex justify-center mb-4">
          <svg width="160" height="160" className="-rotate-90">
            <circle cx="80" cy="80" r={radius} fill="none" stroke="#daddde" strokeWidth="12" />
            <circle
              cx="80" cy="80" r={radius}
              fill="none"
              stroke={grade.color}
              strokeWidth="12"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              style={{ transition: "stroke-dashoffset 1s ease" }}
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center" style={{ marginTop: "44px" }}>
            <span className="text-4xl font-black" style={{ color: grade.color }}>{pct}%</span>
            <span className="text-sm text-[#5b6270]">{score}/{total}문항</span>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-[#0f1623] mb-1">{name}님</h2>
        <div
          className="inline-block px-4 py-2 rounded-full font-bold text-base mb-2"
          style={{ background: grade.color + "20", color: grade.color }}
        >
          {grade.label}
        </div>
        <p className="text-[#5b6270] text-sm mb-6">{grade.sub}</p>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-[#e6f9f0] rounded-2xl p-3">
            <p className="text-2xl font-black text-[#006b3e]">{score}</p>
            <p className="text-xs text-[#5b6270]">정답</p>
          </div>
          <div className="bg-[#fff0f2] rounded-2xl p-3">
            <p className="text-2xl font-black text-[#c0002d]">{total - score}</p>
            <p className="text-xs text-[#5b6270]">오답</p>
          </div>
          <div className="bg-[#e5f2ff] rounded-2xl p-3">
            <p className="text-2xl font-black text-[#021457]">{category}</p>
            <p className="text-xs text-[#5b6270]">카테고리</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <button
            onClick={() => router.push("/")}
            className="w-full py-4 rounded-2xl font-bold text-white text-base"
            style={{ background: "#0082ff", boxShadow: "0 4px 12px rgba(0,130,255,0.35)" }}
          >
            다시 도전하기
          </button>
          <button
            onClick={() => router.push(`/quiz?category=${category}&name=${encodeURIComponent(name)}`)}
            className="w-full py-4 rounded-2xl font-bold text-base text-[#0082ff] bg-[#e5f2ff]"
          >
            같은 카테고리 재시도
          </button>
        </div>
      </div>

      {/* 학습 링크 */}
      <div
        className="w-full max-w-md bg-white rounded-3xl p-5"
        style={{ boxShadow: "0 2px 16px rgba(0,130,255,0.08)" }}
      >
        <p className="text-sm font-semibold text-[#0f1623] mb-3">📚 참고 문서</p>
        <div className="flex flex-col gap-2">
          {links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-3 rounded-2xl bg-[#f7f7f8] hover:bg-[#e5f2ff] transition-colors group"
            >
              <span className="text-sm text-[#0f1623] font-medium group-hover:text-[#021457]">
                {link.label}
              </span>
              <span className="text-[#a9abb4] group-hover:text-[#0082ff]">→</span>
            </a>
          ))}
        </div>
      </div>

      <p className="mt-6 text-xs text-[#a9abb4]">ⓒ MOIN — Platform Team</p>
    </main>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-[#5b6270]">로딩중...</div>}>
      <ResultContent />
    </Suspense>
  );
}
