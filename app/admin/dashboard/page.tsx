"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface QuizResult {
  id: string;
  name: string;
  score: number;
  total: number;
  category: string;
  date: string;
}

type SortField = "name" | "category" | "score" | "pct" | "date";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [results, setResults] = useState<QuizResult[]>([]);
  const [filter, setFilter] = useState("전체");
  const [sort, setSort] = useState<{ field: SortField; asc: boolean }>({
    field: "date",
    asc: false,
  });

  useEffect(() => {
    fetch("/api/results")
      .then((r) => r.json())
      .then(setResults);
  }, []);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  };

  const filtered =
    filter === "전체" ? results : results.filter((r) => r.category === filter);

  const sorted = [...filtered].sort((a, b) => {
    let av: number | string;
    let bv: number | string;
    switch (sort.field) {
      case "name":
        av = a.name;
        bv = b.name;
        break;
      case "category":
        av = a.category;
        bv = b.category;
        break;
      case "score":
        av = a.score;
        bv = b.score;
        break;
      case "pct":
        av = a.score / a.total;
        bv = b.score / b.total;
        break;
      default:
        av = a.date;
        bv = b.date;
    }
    if (av < bv) return sort.asc ? -1 : 1;
    if (av > bv) return sort.asc ? 1 : -1;
    return 0;
  });

  const toggleSort = (field: SortField) => {
    setSort((s) => (s.field === field ? { ...s, asc: !s.asc } : { field, asc: true }));
  };

  const avgPct =
    filtered.length
      ? Math.round(
          filtered.reduce((s, r) => s + (r.score / r.total) * 100, 0) / filtered.length
        )
      : 0;

  const SortArrow = ({ field }: { field: SortField }) =>
    sort.field === field ? (
      <span className="ml-1 text-[#0082ff]">{sort.asc ? "↑" : "↓"}</span>
    ) : (
      <span className="ml-1 text-[#daddde]">↕</span>
    );

  const gradeColor = (pct: number) => {
    if (pct >= 90) return "#006b3e";
    if (pct >= 75) return "#1d4ed8";
    if (pct >= 60) return "#00c471";
    return "#c0002d";
  };

  return (
    <main className="min-h-screen bg-[#f7f7f8]">
      {/* Nav */}
      <nav className="bg-white border-b border-[#daddde] px-6 py-3 flex items-center gap-4">
        <span className="font-bold text-[#021457] text-lg mr-4">MOIN Quiz</span>
        <button
          onClick={() => router.push("/admin/questions")}
          className="text-sm font-semibold text-[#5b6270] hover:text-[#0082ff]"
        >
          문항 관리
        </button>
        <span className="text-sm font-semibold text-[#0082ff] border-b-2 border-[#0082ff] pb-0.5">
          점수 대시보드
        </span>
        <div className="flex-1" />
        <button
          onClick={() => router.push("/")}
          className="text-sm text-[#5b6270] hover:text-[#0082ff] mr-2"
        >
          퀴즈 홈 →
        </button>
        <button onClick={handleLogout} className="text-sm text-[#ff5d70] font-semibold">
          로그아웃
        </button>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-[#0f1623]">점수 대시보드</h1>
            <p className="text-sm text-[#5b6270]">
              총 {filtered.length}회 응시
              {filtered.length > 0 && ` · 평균 정답률 ${avgPct}%`}
            </p>
          </div>
        </div>

        {/* Summary Cards */}
        {filtered.length > 0 && (
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-white rounded-2xl p-4" style={{ boxShadow: "0 2px 12px rgba(0,130,255,0.08)" }}>
              <p className="text-xs text-[#5b6270] mb-1">총 응시</p>
              <p className="text-2xl font-black text-[#021457]">{filtered.length}회</p>
            </div>
            <div className="bg-white rounded-2xl p-4" style={{ boxShadow: "0 2px 12px rgba(0,130,255,0.08)" }}>
              <p className="text-xs text-[#5b6270] mb-1">평균 정답률</p>
              <p className="text-2xl font-black" style={{ color: gradeColor(avgPct) }}>{avgPct}%</p>
            </div>
            <div className="bg-white rounded-2xl p-4" style={{ boxShadow: "0 2px 12px rgba(0,130,255,0.08)" }}>
              <p className="text-xs text-[#5b6270] mb-1">90% 이상 (모인 전문가)</p>
              <p className="text-2xl font-black text-[#006b3e]">
                {filtered.filter((r) => (r.score / r.total) * 100 >= 90).length}명
              </p>
            </div>
          </div>
        )}

        {/* Filter */}
        <div className="flex gap-2 mb-4 flex-wrap">
          {["전체", "MA", "MBP", "Platform", "공통"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 rounded-full text-sm font-semibold transition ${
                filter === cat
                  ? "bg-[#0082ff] text-white"
                  : "bg-white text-[#5b6270] border border-[#daddde]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Table */}
        <div
          className="bg-white rounded-3xl overflow-hidden"
          style={{ boxShadow: "0 2px 16px rgba(0,130,255,0.08)" }}
        >
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#f0f0f0] text-[#5b6270] text-sm">
                <th
                  className="text-left py-3 px-4 font-medium cursor-pointer select-none hover:text-[#0082ff]"
                  onClick={() => toggleSort("name")}
                >
                  이름 <SortArrow field="name" />
                </th>
                <th
                  className="text-left py-3 px-4 font-medium cursor-pointer select-none hover:text-[#0082ff]"
                  onClick={() => toggleSort("category")}
                >
                  카테고리 <SortArrow field="category" />
                </th>
                <th
                  className="text-left py-3 px-4 font-medium cursor-pointer select-none hover:text-[#0082ff]"
                  onClick={() => toggleSort("score")}
                >
                  점수 <SortArrow field="score" />
                </th>
                <th
                  className="text-left py-3 px-4 font-medium cursor-pointer select-none hover:text-[#0082ff]"
                  onClick={() => toggleSort("pct")}
                >
                  정답률 <SortArrow field="pct" />
                </th>
                <th
                  className="text-left py-3 px-4 font-medium cursor-pointer select-none hover:text-[#0082ff]"
                  onClick={() => toggleSort("date")}
                >
                  응시일시 <SortArrow field="date" />
                </th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((r) => {
                const pct = Math.round((r.score / r.total) * 100);
                const color = gradeColor(pct);
                const gradeLabel =
                  pct >= 90
                    ? "모인 전문가"
                    : pct >= 75
                    ? "우수 수료"
                    : pct >= 60
                    ? "수료"
                    : "재도전 필요";
                return (
                  <tr key={r.id} className="border-b border-[#f7f7f8] hover:bg-[#fafafa]">
                    <td className="py-3 px-4 font-semibold text-sm text-[#0f1623]">{r.name}</td>
                    <td className="py-3 px-4 text-sm text-[#5b6270]">{r.category}</td>
                    <td className="py-3 px-4 text-sm text-[#0f1623]">
                      {r.score}/{r.total}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className="inline-flex items-center gap-1.5 text-sm font-bold"
                        style={{ color }}
                      >
                        {pct}%
                        <span className="text-xs font-normal">({gradeLabel})</span>
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-[#a9abb4]">
                      {new Date(r.date).toLocaleString("ko-KR", {
                        month: "numeric",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {sorted.length === 0 && (
            <p className="text-center py-16 text-[#a9abb4] text-sm">응시 기록이 없습니다</p>
          )}
        </div>
      </div>
    </main>
  );
}
