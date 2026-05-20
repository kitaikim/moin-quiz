"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!password) return;
    setLoading(true);
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setLoading(false);
    if (res.ok) {
      router.push("/admin/questions");
    } else {
      setError("비밀번호가 틀렸습니다");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f7f7f8] px-4">
      <div
        className="w-full max-w-sm bg-white rounded-3xl p-8"
        style={{ boxShadow: "0 2px 24px rgba(0,130,255,0.12)" }}
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-[#021457] text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <span>🔐</span>
            <span>관리자 로그인</span>
          </div>
          <h1 className="text-2xl font-bold text-[#021457]">MOIN Quiz Admin</h1>
        </div>

        <div className="mb-4">
          <input
            type="password"
            placeholder="관리자 비밀번호"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            className="w-full border border-[#daddde] rounded-2xl px-4 py-3 text-[#0f1623] text-base outline-none focus:border-[#0082ff] focus:ring-2 focus:ring-[#0082ff]/20 transition"
          />
        </div>

        {error && <p className="text-[#ff5d70] text-sm mb-4 text-center">{error}</p>}

        <button
          onClick={handleLogin}
          disabled={!password || loading}
          className="w-full py-3 rounded-2xl font-bold text-white text-base disabled:opacity-40"
          style={{ background: "#0082ff" }}
        >
          {loading ? "로그인 중..." : "로그인"}
        </button>

        <p className="text-center text-xs text-[#a9abb4] mt-4">
          기본 비밀번호: moin2024 (ADMIN_PASSWORD 환경변수로 변경)
        </p>
      </div>
    </main>
  );
}
