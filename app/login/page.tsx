"use client";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseClient } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [demo, setDemo] = useState(false);
  useEffect(() => { if (!getSupabaseClient()) setDemo(true); }, []);
  async function submit(e: FormEvent) {
    e.preventDefault();
    const sb = getSupabaseClient();
    if (!sb) { router.push("/admin/"); return; }
    const { error } = await sb.auth.signInWithPassword({ email: email.trim(), password });
    if (error) setErr(`登入失敗，請確認信箱與密碼。（${error.message}）`);
    else router.push("/admin/");
  }
  return (
    <div className="login-shell"><div className="login-box">
      <h1>JHG∧SES 京和網站管理</h1>
      {demo && <p className="notice">目前是示範模式（尚未接雲端資料庫）：按「進入後台」可先測試編輯，修改只存在這台裝置。正式版照《上線步驟》接 Supabase 後，這裡用管理員信箱登入。</p>}
      <form onSubmit={submit}>
        <div className="field"><label>管理員信箱</label>
          <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></div>
        <div className="field"><label>密碼</label>
          <input type="text" style={{ WebkitTextSecurity: "disc" } as any} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" /></div>
        {err && <p className="notice">{err}</p>}
        <button className="big-save" type="submit" style={{ width: "100%" }}>{demo ? "進入後台（示範）" : "登入"}</button>
      </form>
    </div></div>
  );
}
