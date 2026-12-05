import { createClient } from "@/lib/supabase/server";
import { Users, Wallet, PiggyBank, GraduationCap, ArrowUpRight } from "lucide-react";
import Link from "next/link";
export default async function Dashboard(){
 const supabase=await createClient();
 const [{count:students},{count:payments},{count:savings},{count:grades},{data:{user}}]=await Promise.all([
  supabase.from("students").select("*",{count:"exact",head:true}),
  supabase.from("payments").select("*",{count:"exact",head:true}),
  supabase.from("savings_transactions").select("*",{count:"exact",head:true}),
  supabase.from("grades").select("*",{count:"exact",head:true}),
  supabase.auth.getUser()
 ]);
 const cards=[["DATA SISWA",students??0,"Data siswa terdaftar",Users,"/siswa"],["TRANSAKSI PEMBAYARAN",payments??0,"Catatan pembayaran",Wallet,"/pembayaran"],["TRANSAKSI TABUNGAN",savings??0,"Setoran dan penarikan",PiggyBank,"/tabungan"],["DATA NILAI",grades??0,"Nilai yang tersimpan",GraduationCap,"/nilai"]] as const;
 return <div className="space-y-7">
  <section className="rounded-[28px] bg-gradient-to-r from-blue-700 to-indigo-800 p-6 text-white shadow-lg sm:p-8"><div className="flex items-start justify-between"><div><p className="text-blue-100">Selamat datang di Portal Sekolah</p><h1 className="mt-2 text-2xl font-bold sm:text-3xl">{user?.email??"Pengguna"}</h1><p className="mt-2 text-blue-100">SMP Negeri 2 Mijen</p></div><div className="rounded-2xl border border-white/30 bg-white/15 p-4 text-2xl">🏫</div></div><div className="mt-7 flex flex-wrap gap-3 border-t border-white/20 pt-5"><span className="rounded-full bg-blue-950/30 px-4 py-2 text-sm">Sistem Administrasi Sekolah</span><span className="rounded-full bg-white/15 px-4 py-2 text-sm">Tahun Ajaran dapat diatur admin</span></div></section>
  <div><h2 className="mb-4 font-bold tracking-wide text-slate-600">RINGKASAN DATA</h2><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(([label,num,desc,Icon,href])=><Link href={href} key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"><div className="flex items-center justify-between"><span className="text-sm font-bold text-slate-500">{label}</span><span className="rounded-xl bg-blue-50 p-3 text-blue-700"><Icon/></span></div><p className="mt-6 text-3xl font-bold">{num.toLocaleString("id-ID")}</p><p className="mt-1 text-sm text-slate-400">{desc}</p><p className="mt-4 flex items-center gap-1 text-sm font-semibold text-blue-700">Buka menu <ArrowUpRight size={15}/></p></Link>)}</div></div>
  <section className="rounded-2xl border bg-white p-5"><h2 className="font-bold">Akses Cepat</h2><div className="mt-4 grid gap-3 sm:grid-cols-3">{[["Tambah Data Siswa","/siswa"],["Catat Pembayaran","/pembayaran"],["Input Nilai","/nilai"]].map(([t,h])=><Link href={h} key={h} className="rounded-xl bg-slate-50 p-4 font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700">{t} →</Link>)}</div></section>
 </div>
}