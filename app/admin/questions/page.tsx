"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Question, Category, QuestionType } from "@/data/questions";

const CATEGORIES: Category[] = ["MA", "MBP", "Platform", "공통"];
const TYPE_LABELS: Record<QuestionType, string> = { mcq: "4지선다", ox: "OX", fill: "빈칸" };
const CAT_STYLE: Record<string, { bg: string; text: string }> = {
  MA: { bg: "#dbeafe", text: "#1d4ed8" },
  MBP: { bg: "#ede9fe", text: "#7c3aed" },
  Platform: { bg: "#dcfce7", text: "#15803d" },
  공통: { bg: "#ffedd5", text: "#c2410c" },
};

interface FormState {
  type: QuestionType;
  category: Category;
  question: string;
  choices: string[];
  answer: string;
  explanation: string;
}

const DEFAULT_FORM: FormState = {
  type: "mcq",
  category: "MA",
  question: "",
  choices: ["", "", "", ""],
  answer: "",
  explanation: "",
};

export default function AdminQuestionsPage() {
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [filter, setFilter] = useState("전체");
  const [modal, setModal] = useState<{ mode: "add" | "edit"; id?: number } | null>(null);
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/questions")
      .then((r) => r.json())
      .then(setQuestions);
  }, []);

  const filtered =
    filter === "전체" ? questions : questions.filter((q) => q.category === filter);

  const openAdd = () => {
    setForm(DEFAULT_FORM);
    setModal({ mode: "add" });
  };

  const openEdit = (q: Question) => {
    setForm({
      type: q.type,
      category: q.category,
      question: q.question,
      choices: q.choices ? [...q.choices, "", "", "", ""].slice(0, 4) : ["", "", "", ""],
      answer: String(q.answer),
      explanation: q.explanation,
    });
    setModal({ mode: "edit", id: q.id });
  };

  const handleSave = async () => {
    if (!form.question.trim() || !form.answer.trim() || !form.explanation.trim()) {
      alert("문제, 정답, 해설은 필수입니다");
      return;
    }
    if (form.type === "mcq" && form.choices.filter((c) => c.trim()).length < 2) {
      alert("MCQ는 보기가 2개 이상 필요합니다");
      return;
    }
    setSaving(true);

    const payload: Partial<Question> = {
      type: form.type,
      category: form.category,
      question: form.question,
      explanation: form.explanation,
    };

    if (form.type === "mcq") {
      payload.choices = form.choices.filter((c) => c.trim());
      payload.answer = form.answer;
    } else if (form.type === "ox") {
      (payload as { answer: boolean }).answer = form.answer === "true";
    } else {
      payload.answer = form.answer;
    }

    if (modal?.mode === "add") {
      const res = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const newQ = await res.json();
      setQuestions((prev) => [...prev, newQ]);
    } else {
      const res = await fetch(`/api/questions/${modal?.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const updated = await res.json();
      setQuestions((prev) => prev.map((q) => (q.id === modal?.id ? updated : q)));
    }

    setSaving(false);
    setModal(null);
  };

  const handleDelete = async (id: number) => {
    await fetch(`/api/questions/${id}`, { method: "DELETE" });
    setQuestions((prev) => prev.filter((q) => q.id !== id));
    setDeleteId(null);
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  };

  return (
    <main className="min-h-screen bg-[#f7f7f8]">
      {/* Nav */}
      <nav className="bg-white border-b border-[#daddde] px-6 py-3 flex items-center gap-4">
        <span className="font-bold text-[#021457] text-lg mr-4">MOIN Quiz</span>
        <span className="text-sm font-semibold text-[#0082ff] border-b-2 border-[#0082ff] pb-0.5">
          문항 관리
        </span>
        <button
          onClick={() => router.push("/admin/dashboard")}
          className="text-sm font-semibold text-[#5b6270] hover:text-[#0082ff]"
        >
          점수 대시보드
        </button>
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
            <h1 className="text-2xl font-bold text-[#0f1623]">문항 관리</h1>
            <p className="text-sm text-[#5b6270]">총 {questions.length}문항</p>
          </div>
          <button
            onClick={openAdd}
            className="px-5 py-2.5 rounded-2xl font-semibold text-sm text-white"
            style={{ background: "#0082ff" }}
          >
            + 새 문항
          </button>
        </div>

        {/* Filter */}
        <div className="flex gap-2 mb-4 flex-wrap">
          {["전체", ...CATEGORIES].map((cat) => (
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
                <th className="text-left py-3 px-4 w-10 font-medium">#</th>
                <th className="text-left py-3 px-4 w-24 font-medium">카테고리</th>
                <th className="text-left py-3 px-4 w-20 font-medium">유형</th>
                <th className="text-left py-3 px-4 font-medium">문제</th>
                <th className="text-right py-3 px-4 w-28 font-medium">작업</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((q, i) => {
                const cs = CAT_STYLE[q.category] || CAT_STYLE["공통"];
                return (
                  <tr key={q.id} className="border-b border-[#f7f7f8] hover:bg-[#fafafa]">
                    <td className="py-3 px-4 text-sm text-[#a9abb4]">{i + 1}</td>
                    <td className="py-3 px-4">
                      <span
                        className="text-xs font-semibold px-2 py-1 rounded-full"
                        style={{ background: cs.bg, color: cs.text }}
                      >
                        {q.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs text-[#5b6270]">{TYPE_LABELS[q.type]}</td>
                    <td className="py-3 px-4 text-sm text-[#0f1623]">
                      {q.question.length > 55 ? q.question.slice(0, 55) + "…" : q.question}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {deleteId === q.id ? (
                        <span className="inline-flex gap-2">
                          <button
                            onClick={() => handleDelete(q.id)}
                            className="text-xs text-[#ff5d70] font-semibold"
                          >
                            확인
                          </button>
                          <button
                            onClick={() => setDeleteId(null)}
                            className="text-xs text-[#a9abb4]"
                          >
                            취소
                          </button>
                        </span>
                      ) : (
                        <span className="inline-flex gap-3">
                          <button
                            onClick={() => openEdit(q)}
                            className="text-xs text-[#0082ff] font-semibold"
                          >
                            수정
                          </button>
                          <button
                            onClick={() => setDeleteId(q.id)}
                            className="text-xs text-[#a9abb4] hover:text-[#ff5d70]"
                          >
                            삭제
                          </button>
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="text-center py-12 text-[#a9abb4] text-sm">문항이 없습니다</p>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      {modal && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4 py-8"
          onClick={(e) => e.target === e.currentTarget && setModal(null)}
        >
          <div className="bg-white rounded-3xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <h2 className="text-lg font-bold text-[#0f1623] mb-5">
              {modal.mode === "add" ? "새 문항 추가" : "문항 수정"}
            </h2>

            {/* Type */}
            <div className="mb-4">
              <label className="block text-xs font-semibold text-[#5b6270] mb-2">유형</label>
              <div className="flex gap-2">
                {(["mcq", "ox", "fill"] as QuestionType[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => setForm((f) => ({ ...f, type: t, answer: "" }))}
                    className={`px-3 py-1.5 rounded-full text-sm font-semibold transition ${
                      form.type === t ? "bg-[#0082ff] text-white" : "bg-[#f7f7f8] text-[#5b6270]"
                    }`}
                  >
                    {TYPE_LABELS[t]}
                  </button>
                ))}
              </div>
            </div>

            {/* Category */}
            <div className="mb-4">
              <label className="block text-xs font-semibold text-[#5b6270] mb-2">카테고리</label>
              <div className="flex gap-2 flex-wrap">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setForm((f) => ({ ...f, category: cat }))}
                    className={`px-3 py-1.5 rounded-full text-sm font-semibold transition ${
                      form.category === cat
                        ? "bg-[#021457] text-white"
                        : "bg-[#f7f7f8] text-[#5b6270]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Question */}
            <div className="mb-4">
              <label className="block text-xs font-semibold text-[#5b6270] mb-2">문제</label>
              <textarea
                value={form.question}
                onChange={(e) => setForm((f) => ({ ...f, question: e.target.value }))}
                rows={3}
                className="w-full border border-[#daddde] rounded-2xl px-4 py-3 text-sm text-[#0f1623] outline-none focus:border-[#0082ff] resize-none"
                placeholder="문제를 입력하세요"
              />
            </div>

            {/* MCQ Choices */}
            {form.type === "mcq" && (
              <div className="mb-4">
                <label className="block text-xs font-semibold text-[#5b6270] mb-2">보기 (최대 4개)</label>
                {form.choices.map((c, i) => (
                  <input
                    key={i}
                    value={c}
                    onChange={(e) => {
                      const choices = [...form.choices];
                      choices[i] = e.target.value;
                      setForm((f) => ({ ...f, choices, answer: f.answer === c ? "" : f.answer }));
                    }}
                    className="w-full border border-[#daddde] rounded-2xl px-4 py-2.5 text-sm text-[#0f1623] outline-none focus:border-[#0082ff] mb-2"
                    placeholder={`보기 ${i + 1}`}
                  />
                ))}
              </div>
            )}

            {/* Answer */}
            <div className="mb-4">
              <label className="block text-xs font-semibold text-[#5b6270] mb-2">정답</label>
              {form.type === "mcq" ? (
                <div className="flex flex-col gap-2">
                  {form.choices
                    .filter((c) => c.trim())
                    .map((c) => (
                      <label
                        key={c}
                        className={`flex items-center gap-3 px-4 py-2.5 rounded-2xl border-2 cursor-pointer transition ${
                          form.answer === c
                            ? "border-[#0082ff] bg-[#e5f2ff]"
                            : "border-[#daddde] hover:border-[#b2d9ff]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="answer"
                          value={c}
                          checked={form.answer === c}
                          onChange={() => setForm((f) => ({ ...f, answer: c }))}
                          className="hidden"
                        />
                        <span
                          className={`text-sm ${
                            form.answer === c ? "text-[#021457] font-semibold" : "text-[#0f1623]"
                          }`}
                        >
                          {c}
                        </span>
                      </label>
                    ))}
                  {form.choices.filter((c) => c.trim()).length === 0 && (
                    <p className="text-xs text-[#a9abb4]">보기를 먼저 입력하세요</p>
                  )}
                </div>
              ) : form.type === "ox" ? (
                <div className="flex gap-4">
                  {(
                    [
                      ["true", "O", "#0082ff"],
                      ["false", "X", "#ff5d70"],
                    ] as const
                  ).map(([val, label, color]) => (
                    <button
                      key={val}
                      onClick={() => setForm((f) => ({ ...f, answer: val }))}
                      className={`flex-1 h-16 rounded-2xl border-2 font-black text-3xl transition ${
                        form.answer === val ? "border-current" : "border-[#daddde] bg-white"
                      }`}
                      style={{ color, background: form.answer === val ? color + "15" : "" }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              ) : (
                <input
                  value={form.answer}
                  onChange={(e) => setForm((f) => ({ ...f, answer: e.target.value }))}
                  className="w-full border border-[#daddde] rounded-2xl px-4 py-2.5 text-sm text-[#0f1623] outline-none focus:border-[#0082ff]"
                  placeholder="정답을 입력하세요"
                />
              )}
            </div>

            {/* Explanation */}
            <div className="mb-6">
              <label className="block text-xs font-semibold text-[#5b6270] mb-2">해설</label>
              <textarea
                value={form.explanation}
                onChange={(e) => setForm((f) => ({ ...f, explanation: e.target.value }))}
                rows={3}
                className="w-full border border-[#daddde] rounded-2xl px-4 py-3 text-sm text-[#0f1623] outline-none focus:border-[#0082ff] resize-none"
                placeholder="해설을 입력하세요"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setModal(null)}
                className="flex-1 py-3 rounded-2xl font-semibold text-sm text-[#5b6270] bg-[#f7f7f8]"
              >
                취소
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex-1 py-3 rounded-2xl font-semibold text-sm text-white disabled:opacity-40"
                style={{ background: "#0082ff" }}
              >
                {saving ? "저장 중..." : "저장"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
