/* Alamat halaman login. Ubah di sini jika letak file berubah. */
const LOGIN='index.html';

/* ---------- Data konten ---------- */
const FITUR=[
['Ajukan dari mana saja','Pilih alat dari katalog, tentukan jumlah dan tanggal, lalu kirim Pengajuan lewat satu form.'],
['Validasi dosen pengampu','Dosen memeriksa kebutuhan praktikum sebelum Pengajuan diteruskan.'],
['Persetujuan Kajur atau Sekjur','Persetujuan dari jurusan sebelum alat diserahkan.'],
['Pantau status','Linimasa menunjukkan posisi Pengajuan, dari menunggu validasi sampai dikembalikan.'],
['Notifikasi','Kabar persetujuan, penolakan, dan jatuh tempo pengembalian muncul di satu tempat.'],
['Riwayat dan ketersediaan','Setiap peminjaman tercatat, dan jumlah alat yang tersedia terlihat di katalog.']];
const ALUR=[
['Pilih alat','Telusuri katalog dan cek ketersediaan pada tanggal pilihan.'],
['Ajukan','Isi dosen, mata kuliah, alat, tanggal (Senin–Jumat), dan keperluan.'],
['Validasi dan persetujuan','Dosen memvalidasi, lalu Kajur atau Sekjur menyetujui.'],
['Ambil dan kembalikan','Ambil alat di laboratorium, lalu kembalikan sesuai tanggal.']];
const PERAN=[
['Mahasiswa','Mengajukan peminjaman untuk kelas dan memantau statusnya.'],
['Dosen','Memvalidasi Pengajuan praktikum dari kelas yang diampu.'],
['Kajur','Memberikan persetujuan atas Pengajuan yang sudah divalidasi.'],
['Sekjur','Memberikan persetujuan, sama seperti Kajur.'],
['Laboran','Menyerahkan dan menerima kembali alat praktikum.'],
['Admin','Mengelola akun pengguna yang dipakai untuk masuk.']];
const FAQ=[
['Siapa yang bisa memakai PINTAR-TI?','Akun dikelola oleh Admin jurusan. Jika belum memiliki akses, hubungi Admin jurusan.'],
['Kapan alat bisa diambil?','Pengambilan hanya pada hari Senin sampai Jumat.'],
['Bagaimana jika lupa sandi?','Pemulihan sandi dilakukan oleh Admin jurusan.'],
['Siapa yang menyetujui Pengajuan?','Dosen pengampu memvalidasi, lalu Kajur atau Sekjur memberikan persetujuan. Statusnya bisa dipantau di menu Pengajuan saya.']];

/* ---------- Render (textContent agar aman) ---------- */
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const kartu=(id,data,nomor)=>{const w=document.getElementById(id);data.forEach(([j,d],i)=>{const li=el(nomor?'li':'li','card');if(nomor)li.append(el('span','no',i+1));li.append(el('h3','',j),el('p','',d));w.append(li)})};
kartu('fitur-l',FITUR);kartu('alur-l',ALUR,1);kartu('peran-l',PERAN);
FAQ.forEach(([q,a])=>{const d=el('details'),s=el('summary','',q);d.append(s,el('p','',a));document.getElementById('faq-l').append(d)});
document.querySelectorAll('[data-login]').forEach(a=>a.href=LOGIN);

/* ---------- Menu mobile ---------- */
const nav=document.getElementById('nav'),mn=document.getElementById('mn');
mn.onclick=()=>mn.setAttribute('aria-expanded',nav.classList.toggle('on'));
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('on');mn.setAttribute('aria-expanded','false')}});

/* ---------- Tema gelap ---------- */
const tb=document.getElementById('tema'),root=document.documentElement;
const label=()=>{const g=root.classList.contains('gelap');tb.textContent=g?'☀️ Tema':'🌙 Tema';tb.setAttribute('aria-label',g?'Ganti ke tema terang':'Ganti ke tema gelap')};
tb.onclick=()=>{const g=root.classList.toggle('gelap');try{localStorage.setItem('tema',g?'gelap':'terang')}catch(e){}label()};
label();
