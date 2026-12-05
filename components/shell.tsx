"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Menu, X, LayoutDashboard, Users, Wallet, PiggyBank, GraduationCap, FileBarChart, UserCog, CalendarDays, LogOut, School } from "lucide-react";
const nav=[
 {title:"UTAMA",items:[["Dashboard","/",LayoutDashboard]]},
 {title:"DATA SEKOLAH",items:[["Data Siswa","/siswa",Users],["Data Kelas","/kelas",School],["Mata Pelajaran","/mapel",GraduationCap]]},
 {title:"KEUANGAN",items:[["Pembayaran OSIS / SPI / LKS","/pembayaran",Wallet],["Tabungan Siswa","/tabungan",PiggyBank]]},
 {title:"AKADEMIK",items:[["Input & Rekap Nilai","/nilai",GraduationCap],["Laporan & Unduhan","/laporan",FileBarChart]]},
 {title:"PENGATURAN",items:[["Manajemen Akun","/akun",UserCog],["Tahun Ajaran","/pengaturan",CalendarDays]]}
] as const;
export function Shell({children}:{children:React.ReactNode}){
 const [open,setOpen]=useState(false);const path=usePathname();
 async function logout(){await createClient().auth.signOut();window.location.href="/login"}
 return <div className="min-h-screen">
  <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b bg-white px-5 shadow-sm">
   <div className="flex items-center gap-4"><button onClick={()=>setOpen(!open)} className="rounded-xl p-2 hover:bg-slate-100"><Menu/></button><div className="flex h-11 w-11 items-center justify-center rounded-xl border bg-slate-50 text-xl">🏫</div><b className="hidden sm:block tracking-wide">SMP NEGERI 2 MIJEN</b></div>
   <div className="flex items-center gap-3"><span className="hidden text-sm text-slate-500 sm:block">Portal Administrasi Sekolah</span><button onClick={logout} title="Keluar" className="rounded-xl border p-3 hover:bg-slate-50"><LogOut size={19}/></button></div>
  </header>
  {open&&<div className="fixed inset-0 z-40 bg-black/40" onClick={()=>setOpen(false)}><aside onClick={e=>e.stopPropagation()} className="flex h-full w-[min(88vw,390px)] flex-col bg-white shadow-2xl">
   <div className="flex items-center justify-between border-b p-6"><b>NAVIGASI ADMINISTRASI</b><button onClick={()=>setOpen(false)}><X/></button></div>
   <nav className="flex-1 space-y-6 overflow-y-auto p-5">{nav.map(group=><section key={group.title}><p className="mb-3 text-xs font-bold tracking-wider text-slate-400">{group.title}</p>{group.items.map(([label,href,Icon])=><Link onClick={()=>setOpen(false)} key={href} href={href} className={`mb-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm ${path===href?"bg-blue-50 font-bold text-blue-700":"text-slate-600 hover:bg-slate-50"}`}><Icon size={19}/>{label}</Link>)}</section>)}</nav>
   <div className="border-t p-5 text-sm text-slate-400">SMP NEGERI 2 MIJEN <span className="float-right rounded-lg bg-blue-50 px-3 py-1 text-blue-700">Admin</span></div>
  </aside></div>}
  <main className="mx-auto max-w-7xl p-4 pb-24 sm:p-7">{children}</main>
  <nav className="fixed bottom-0 left-0 right-0 z-20 grid grid-cols-4 border-t bg-white/95 py-2 backdrop-blur sm:hidden">{[["Beranda","/",LayoutDashboard],["Siswa","/siswa",Users],["Keuangan","/pembayaran",Wallet],["Nilai","/nilai",GraduationCap]].map(([label,href,Icon]:any)=><Link key={href} href={href} className={`flex flex-col items-center gap-1 text-xs ${path===href?"text-blue-700":"text-slate-500"}`}><Icon size={21}/>{label}</Link>)}</nav>
 </div>
}