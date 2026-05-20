"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { categories, type CategoryFilter } from "@/data/questions";

const categoryMeta: Record<
  CategoryFilter,
  { label: string; desc: string; color: string; bg: string; icon: string; count: number }
> = {
  전체: { label: "전체", desc: "MA + MBP + Platform + 공통 50문항", color: "text-[#021457]", bg: "bg-[#e5f2ff]", icon: "🏦", count: 50 },
  MA: { label: "MA (모인 앱)", desc: "소액해외송금 서비스 이해 20문항", color: "text-blue-700", bg: "bg-blue-50", icon: "📱", count: 20 },
  MBP: { label: "MBP (비즈플러스)", desc: "기업 송금 서비스 이해 15문항", color: "text-purple-700", bg: "bg-purple-50", icon: "🏢", count: 15 },
  Platform: { label: "Platform 팀", desc: "BE 도메인·인프라·Validator 15문항", color: "text-green-700", bg: "bg-green-50", icon: "⚙️", count: 15 },
  공통: { label: "공통/Compliance", desc: "AML·다우존스·규정 5문항", color: "text-orange-700", bg: "bg-orange-50", icon: "📋", count: 5 },
};

export default function HomePage() {
  const router = useRouter();
  const [selected, setSelected] = useState<CategoryFilter>("전체");
  const [name, setName] = useState("");

  const handleStart = () => {
    if (!name.trim()) {
      alert("이름을 입력해주세요");
      return;
    }
    router.push(`/quiz?category=${selected}&name=${encodeURIComponent(name.trim())}`);
  };

  const meta = categoryMeta[selected];

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-[#021457] text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
          <span>🚀</span>
          <span>모인 신규 입사자 온보딩</span>
        </div>
        <h1 className="text-3xl font-bold text-[#021457] mb-2">
          서비스 이해도 퀴즈
        </h1>
        <p className="text-[#5b6270] text-base">
          MA · MBP · Platform 서비스를 얼마나 이해하고 있나요?
        </p>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-md bg-white rounded-3xl p-6" style={{ boxShadow: "0 2px 24px rgba(0,130,255,0.10)" }}>
        {/* Name Input */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-[#0f1623] mb-2">
            이름 입력
          </label>
          <input
            type="text"
            placeholder="홍길동"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleStart()}
            className="w-full border border-[#daddde] rounded-2xl px-4 py-3 text-[#0f1623] placeholder-[#a9abb4] text-base outline-none focus:border-[#0082ff] focus:ring-2 focus:ring-[#0082ff]/20 transition"
          />
        </div>

        {/* Category Select */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-[#0f1623] mb-3">
            카테고리 선택
          </label>
          <div className="flex flex-col gap-2">
            {(categories as readonly CategoryFilter[]).map((cat) => {
              const m = categoryMeta[cat];
              const isSelected = selected === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelected(cat)}
                  className={`flex items-center gap-3 p-4 rounded-2xl border-2 text-left transition-all ${
                    isSelected
                      ? "border-[#0082ff] bg-[#e5f2ff]"
                      : "border-[#daddde] bg-white hover:border-[#b2d9ff]"
                  }`}
                >
                  <span className="text-2xl">{m.icon}</span>
                  <div className="flex-1">
                    <p className={`font-semibold text-sm ${isSelected ? "text-[#021457]" : "text-[#0f1623]"}`}>
                      {m.label}
                    </p>
                    <p className="text-xs text-[#5b6270] mt-0.5">{m.desc}</p>
                  </div>
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded-full ${
                      isSelected ? "bg-[#0082ff] text-white" : "bg-[#f7f7f8] text-[#5b6270]"
                    }`}
                  >
                    {m.count}문항
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Start Button */}
        <button
          onClick={handleStart}
          disabled={!name.trim()}
          className="w-full py-4 rounded-2xl font-bold text-base text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          style={{
            background: name.trim() ? "#0082ff" : "#a9abb4",
            boxShadow: name.trim() ? "0 4px 12px rgba(0,130,255,0.35)" : "none",
          }}
        >
          퀴즈 시작하기 →
        </button>

        {/* Info */}
        <p className="text-center text-xs text-[#a9abb4] mt-4">
          문항당 제한시간 없음 · 정답 해설 바로 확인
        </p>
      </div>

      {/* Footer */}
      <p className="mt-8 text-xs text-[#a9abb4] text-center">
        ⓒ MOIN — Platform Team · 신규 입사자 온보딩 자료
      </p>
    </main>
  );
}
