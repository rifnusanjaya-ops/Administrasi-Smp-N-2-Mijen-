"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { LockKeyhole, UserRound } from "lucide-react";
export default function LoginPage(){
 const [identity,setIdentity]=useState(""); const [password,setPassword]=useState("");
 const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
 async function login(e:React.FormEvent){e.preventDefault();setBusy(true);setError("");
  const supabase=createClient();
  const email=identity.trim();
  const {error}=await supabase.auth.signInWithPassword({email,password});
  if(error)setError("Login gagal. Periksa email dan kata sandi Anda.");
  else window.location.href="/";
  setBusy(false);
 }
 return <main className="min-h-screen flex items-center justify-center p-5 bg-gradient-to-br from-blue-50 to-indigo-100">
  <section className="w-full max-w-xl overflow-hidden rounded-[30px] bg-white shadow-xl">
   <header className="bg-gradient-to-r from-blue-700 to-indigo-800 px-8 py-12 text-center text-white">
    <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-3xl bg-white text-4xl shadow">🏫</div>
    <h1 className="text-2xl font-bold">SMP NEGERI 2 MIJEN</h1>
    <p className="mt-2 text-blue-100">Sistem Administrasi & Penilaian Siswa</p>
   </header>
   <form onSubmit={login} className="space-y-6 p-8">
    <label className="block text-sm font-semibold">Email atau Username
     <span className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-4"><UserRound className="text-slate-400"/><input required type="email" value={identity} onChange={e=>setIdentity(e.target.value)} placeholder="Masukkan email akun" className="w-full outline-none"/></span>
    </label>
    <label className="block text-sm font-semibold">Kata Sandi
     <span className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-4"><LockKeyhole className="text-slate-400"/><input required type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Masukkan kata sandi" className="w-full outline-none"/></span>
    </label>
    {error&&<p className="text-sm text-red-600">{error}</p>}
    <button disabled={busy} className="w-full rounded-2xl bg-blue-600 py-4 font-bold text-white shadow-lg hover:bg-blue-700 disabled:opacity-60">{busy?"Memproses...":"Masuk ke Portal Sekolah"}</button>
    <p className="text-center text-sm text-slate-500">Lupa kata sandi? Hubungi Administrator Sekolah.</p>
    <p className="text-center text-xs text-slate-400">© 2026 SMP Negeri 2 Mijen</p>
   </form>
  </section>
 </main>
}