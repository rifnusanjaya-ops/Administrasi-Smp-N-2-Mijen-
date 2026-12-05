# Administrasi SMP Negeri 2 Mijen

Starter aplikasi administrasi sekolah dengan Next.js, Supabase Auth/Database, dan deployment Vercel. Desain responsif mengambil inspirasi dari referensi: header sekolah, kartu biru, panel navigasi, dan bottom navigation di ponsel.

## Fitur starter
- Login email/kata sandi melalui Supabase Auth.
- Dashboard ringkasan.
- Data siswa, kelas, mata pelajaran.
- Pencatatan pembayaran OSIS, SPI, LKS.
- Transaksi tabungan siswa.
- Input nilai.
- Impor Excel dan ekspor Excel pada menu data (maks. 500 baris).
- Skema role: admin, guru, bendahara, kepala_sekolah dan kebijakan RLS awal.

## 1. Buat database Supabase
1. Buat project di https://supabase.com (Free).
2. Buka SQL Editor, jalankan seluruh isi `supabase/schema.sql`.
3. Buka Project Settings > API, salin Project URL dan anon/public key.
4. Buat user admin pertama di Authentication > Users > Add user.
5. Salin UUID user tersebut, lalu jalankan SQL contoh di bagian akhir `schema.sql` untuk memasukkannya ke `profiles` dengan role `admin`.

## 2. Jalankan lokal
1. Install Node.js versi LTS.
2. Ekstrak project, buka terminal pada folder project.
3. Jalankan `npm install`.
4. Salin `.env.example` menjadi `.env.local`, isi URL dan anon key Supabase.
5. Jalankan `npm run dev`, buka http://localhost:3000.

## 3. Deploy gratis ke Vercel
1. Upload project ke repository GitHub.
2. Login ke https://vercel.com lalu pilih Add New > Project dan import repository.
3. Tambahkan environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Klik Deploy. Setiap push ke GitHub akan memicu deployment baru.

## Penting sebelum dipakai sekolah
Ini adalah **starter/MVP pengembangan**, bukan sistem produksi final. RLS di SQL adalah lapisan keamanan database, tetapi halaman dan komponen CRUD perlu disempurnakan untuk pembatasan menu per role, validasi data, audit log, backup, dan alur persetujuan. Beberapa menu awal hanya kerangka. Pembuatan akun staf belum diaktifkan dari browser: implementasikan Supabase Edge Function atau Next.js Route Handler yang memverifikasi role admin dan memakai `SUPABASE_SERVICE_ROLE_KEY` hanya di server. Jangan pernah membagikan service role key.

### Catatan data
- Saat input transaksi, kolom `student_id` pada starter menerima teks; masukkan NIS siswa. Tahap lanjutan sebaiknya mengubahnya menjadi UUID foreign key ke `students.id` dan menyediakan dropdown pencarian nama/NIS.
- Impor Excel harus memakai header kolom database: `nis`, `nisn`, `full_name`, `class_name`, `gender`, `status` untuk siswa.
- Unduhan Excel saat ini mengunduh data yang tampil di tabel; laporan PDF, filter per kelas/tanggal/semester, dan rekap saldo otomatis perlu ditambahkan pada tahap berikutnya.
- Terapkan aturan backup berkala dan uji pemulihan sebelum menyimpan data resmi siswa.
