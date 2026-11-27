 "use client";

import { useState } from "react";

type Session = { sessionId: string; continueUrl: string };

export default function Home() {
  const [session, setSession] = useState<Session | null>(null);
  const [key, setKey] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function start() {
    setBusy(true); setMessage(""); setKey("");
    try {
      const response = await fetch("/api/session", { method: "POST" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Không thể tạo phiên.");
      setSession(data);
      window.location.href = data.continueUrl;
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Có lỗi xảy ra.");
      setBusy(false);
    }
  }

  async function getKey() {
    if (!session) return;
    setBusy(true); setMessage("");
    try {
      const response = await fetch(`/api/key?session=${encodeURIComponent(session.sessionId)}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Chưa xác nhận hoàn thành Link4M.");
      setKey(data.key);
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Có lỗi xảy ra.");
    } finally { setBusy(false); }
  }

  return (
    <main className="shell">
      <div className="glow glowOne" /><div className="glow glowTwo" />
      <section className="panel">
        <div className="logo">DPJ<span>KEY</span></div>
        <div className="pill"><i /> KEY GENERATOR</div>
        <h1>Get your <span>DPJ Key</span></h1>
        <p className="intro">Hoàn thành bước xác minh để nhận mã truy cập riêng của bạn.</p>

        {!session && !key && <button className="primary" onClick={start} disabled={busy}>
          {busy ? "Đang tạo phiên..." : "GET KEY"} <b>↗</b>
        </button>}

        {session && !key && <div className="result">
          <div className="status">Phiên đã được tạo</div>
          <p>Session ID: <code>{session.sessionId}</code></p>
          <p className="hint">Sau khi hoàn thành Link4M và được chuyển lại trang này, nhấn nút bên dưới.</p>
          <button className="primary" onClick={getKey} disabled={busy}>
            {busy ? "Đang kiểm tra..." : "CHECK & GET KEY"}
          </button>
        </div>}

        {key && <div className="result">
          <div className="status success">✓ KEY ĐÃ ĐƯỢC CẤP</div>
          <div className="keyBox">{key}</div>
          <button className="primary" onClick={() => navigator.clipboard.writeText(key)}>COPY KEY</button>
        </div>}

        {message && <div className="error">{message}</div>}
        <div className="foot"><span>DPJ SYSTEM</span><span>SECURE KEY DELIVERY</span></div>
      </section>
      <p className="bottom">© {new Date().getFullYear()} DPJ Key System</p>
    </main>
  );
}