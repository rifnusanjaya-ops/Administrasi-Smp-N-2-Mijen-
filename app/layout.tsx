import "./globals.css";
export const metadata = { title: "Administrasi SMP Negeri 2 Mijen", description: "Sistem administrasi, keuangan, tabungan dan penilaian siswa" };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
 return <html lang="id"><body>{children}</body></html>;
}