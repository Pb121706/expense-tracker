"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

// 登入與註冊共用的表單
export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isRegister = mode === "register";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (isRegister && password !== confirm) {
      setError("兩次輸入的密碼不一樣");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "發生錯誤");

      // 只接受站內路徑，避免被帶去外部網站
      const next = searchParams.get("next");
      router.push(next?.startsWith("/") && !next.startsWith("//") ? next : "/review");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "發生錯誤");
      setLoading(false);
    }
  }

  
  return (
    <form onSubmit={handleSubmit} className="card p-7 sm:p-8">
      <label className="block text-sm font-medium text-ink">
        Email
        <input
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="field"
        />
      </label>
      <label className="mt-5 block text-sm font-medium text-ink">
        密碼{isRegister && <span className="font-normal text-ink-mute">（至少 8 個字元）</span>}
        <input
          type="password"
          required
          minLength={isRegister ? 8 : undefined}
          autoComplete={isRegister ? "new-password" : "current-password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="field"
        />
      </label>
      {isRegister && (
        <label className="mt-5 block text-sm font-medium text-ink">
          確認密碼
          <input
            type="password"
            required
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className="field"
          />
        </label>
      )}

      {error && <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="btn-primary mt-7 w-full"
      >
        {loading ? "處理中…" : isRegister ? "註冊" : "登入"}
      </button>

      <p className="mt-6 text-center text-sm text-ink-mute">
        {isRegister ? "已經有帳號了？" : "還沒有帳號？"}
        <Link href={isRegister ? "/login" : "/register"} className="link ml-1">
          {isRegister ? "登入" : "註冊"}
        </Link>
      </p>
    </form>
  );
}
