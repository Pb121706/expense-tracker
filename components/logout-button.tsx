"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function LogoutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function logout() {
    setPending(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return (
    <button
      onClick={logout}
      disabled={pending}
      className="rounded-full border border-ink/15 px-4 py-1.5 text-sm tracking-wide text-ink-soft transition hover:border-ink/30 hover:text-ink disabled:opacity-50"
    >
      {pending ? "登出中…" : "登出"}
    </button>
  );
}
