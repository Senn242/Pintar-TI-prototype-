const ic=p=>`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I={chev:ic('<path d="m6 9 6 6 6-6"/>'),cal:ic('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>'),eye:ic('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),bell:ic('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4"/>'),out:ic('<path d="M5 12h14M13 6l6 6-6 6"/>')};
const MON=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const pd=s=>{const[a,b,c]=s.split('-').map(Number);return{y:a,m:MON[b-1],d:c}};
const fd=s=>{if(!s)return'';const x=pd(s);return`${x.d} ${x.m} ${x.y}`};
const fp=(a,b)=>{const x=pd(a),y=pd(b);return x.m===y.m?`${x.d}–${y.d} ${y.m} ${y.y}`:`${x.d} ${x.m}–${y.d} ${y.m} ${y.y}`};
const wk=s=>{const d=new Date(s+'T00:00').getDay();return d>0&&d<6};
const ST={wait:['Menunggu Validasi Dosen','b-w'],ok:['Disetujui','b-g'],out:['Dipinjam','b-b'],ret:['Dikembalikan','b-g'],rej:['Ditolak','b-r'],can:['Dibatalkan','b-x']};
const bd=k=>`<span class="badge ${ST[k][1]}">${ST[k][0]}</span>`;
const TOOLS=[{k:'ARD-001',n:'Arduino Uno R3',a:24,t:30,c:'Mikrokontroler',i:'assets/arduino-uno-r3.png'},{k:'BRD-001',n:'Breadboard 830 titik',a:1,t:10,c:'Prototyping',i:'assets/breadboard-830.png'},{k:'JMP-001',n:'Kabel jumper',a:60,t:80,c:'Kabel',i:'assets/kabel-jumper.png'}];
const DOSEN=['Dosen contoh (D-01)'],MK=['Mikrokontroler','Internet of Things'];
const D='Dosen contoh (D-01)',NEED='Praktikum Mikrokontroler sesuai jadwal kelas 25A';
const SUB=[
{id:'P-2026-25A-001',it:[['Arduino Uno R3',2]],f:'2026-11-30',t:'2026-12-02',st:'wait',mk:'Mikrokontroler',need:NEED},
{id:'P-2026-25A-002',it:[['Arduino Uno R3',1]],f:'2026-11-30',t:'2026-12-02',st:'ok',mk:'Mikrokontroler',need:NEED},
{id:'P-2026-25A-003',it:[['Kabel jumper',2]],f:'2026-11-30',t:'2026-12-02',st:'out',mk:'Mikrokontroler',need:NEED},
{id:'P-2026-25A-004',it:[['Breadboard 830 titik',1]],f:'2026-11-03',t:'2026-11-05',st:'ret',mk:'Mikrokontroler',need:NEED,note:'Kondisi alat baik'},
{id:'P-2026-25A-005',it:[['Arduino Uno R3',1]],f:'2026-11-10',t:'2026-11-12',st:'rej',mk:'Mikrokontroler',need:NEED,note:'Jadwal praktikum belum sesuai dengan kelas yang diajukan'},
{id:'P-2026-25A-006',it:[['Kabel jumper',2]],f:'2026-11-17',t:'2026-11-19',st:'can',mk:'Mikrokontroler',need:NEED,note:'Dibatalkan oleh pengaju'}];
const N=[{t:'Pengajuan disetujui',d:'P-2026-25A-002 · Disetujui oleh Kajur contoh.',w:'Baru · 30 November 2026',u:1,b:['Lihat detail Pengajuan','det','P-2026-25A-002']},
{t:'Pengajuan belum disetujui, hubungi Laboran',d:'PG-2026-001 · Pengajuan Anda belum disetujui. Hubungi Laboran untuk penjelasan lebih lanjut.',w:'Baru · 30 November 2026',u:1,b:['Hubungi Laboran via WhatsApp','wa']},
{t:'Jatuh tempo pengembalian besok',d:'P-2026-25A-003 · Kembalikan alat pada 2 Desember 2026.',w:'Baru · 1 Desember 2026',u:1,b:['Lihat detail Pengajuan','det','P-2026-25A-003']}];
const ACC={e:'kelas25a.contoh@mhs.uin-antasari.ac.id',p:'contoh123'};
const blank=()=>({dosen:'',mk:'',rows:[{n:'Arduino Uno R3',q:0}],f:'',t:'',need:'',err:0});
const S={r:'login',lg:{s:'def',e:'',p:'',show:0},sel:'P-2026-25A-001',tool:null,q:'',cf:'2026-11-30',ct:'2026-12-02',modal:null,toast:null,okMsg:0,hs:{st:'',f:'2026-11-03',t:'2026-12-02'},F:blank(),prof:{n:'Ketua Kelas 25A (contoh)',e:ACC.e},last:null};
const $=document.getElementById('app'),by=id=>SUB.find(s=>s.id===id);
const itx=s=>s.it.map(([n,q])=>`${n} × ${q}`).join(' · ');
let tm;const info=m=>{S.toast=m;clearTimeout(tm);tm=setTimeout(()=>{S.toast=null;R()},3500);R()};
const go=(r,x)=>{S.r=r;S.modal=null;if(x!==undefined)S.sel=x;scrollTo(0,0);R()};

/* ---------- komponen ---------- */
const fld=(l,body,hint,err)=>`<div class="fl"><b>${l}</b>${body}${err?`<span class="em">⚠ ${err}</span>`:hint?`<span class="cap">${hint}</span>`:''}</div>`;
const hdr=a=>{const u=N.filter(n=>n.u).length;const m=[['katalog','Katalog'],['pengajuan','Pengajuan saya'],['riwayat','Riwayat']];
return`<header class="hd"><button class="brand" data-a="go" data-v="beranda"><span class="mk"></span>PINTAR-TI</button><nav class="nav">${m.map(([k,l])=>`<button class="${a===k?'on':''}" data-a="go" data-v="${k}">${l}</button>`).join('')}</nav>
<button class="bell" data-a="go" data-v="notif" aria-label="Notifikasi">${I.bell}${u}</button>
<button class="usr" data-a="go" data-v="profil"><span class="av">KK</span><span><b style="display:block">Ketua Kelas 25A</b><span class="cap">Mahasiswa</span></span></button>
<button class="lo" data-a="modal" data-v="logout">${I.out}Logout</button></header>`};
const page=(a,body)=>`<div class="pg">${hdr(a)}<main>${body}</main><footer class="ft"><span>© 2026 PINTAR-TI. Jurusan Teknologi Informasi, UIN Antasari Banjarmasin.</span><span>Kelompok 4 TI25A</span></footer></div>`;
const modal=()=>{const m=S.modal;if(!m)return'';let c='',w=520;
if(m.t==='logout'){w=358;c=`<h3 style="font-size:24px;line-height:32px">Yakin ingin logout?</h3><p>Anda akan keluar dari akun.</p><div class="row a" style="gap:8px"><button class="btn" data-a="close">Batal</button><button class="btn p" data-a="logout">Logout</button></div>`}
if(m.t==='dosen'){c=`<h3>Dosen pengampu</h3>${DOSEN.map(d=>`<button class="btn" data-a="pick" data-k="dosen" data-v="${d}">${d}</button>`).join('')}<button class="btn" data-a="close">Batal</button>`}
if(m.t==='mk'){c=`<h3>Mata kuliah</h3>${MK.map(d=>`<button class="btn" data-a="pick" data-k="mk" data-v="${d}">${d}</button>`).join('')}<button class="btn" data-a="close">Batal</button>`}
if(m.t==='cancel'){c=`<h3>Batalkan Pengajuan?</h3><p class="sub">${m.v} akan berstatus Dibatalkan. Tindakan ini tidak dapat dibatalkan.</p><button class="btn" data-a="close">Tidak</button><button class="btn p" data-a="docancel" data-v="${m.v}">Ya, batalkan</button>`}
if(m.t==='confirm'){w=720;const F=S.F;c=`<h3>Konfirmasi sebelum kirim</h3><div class="fl" style="gap:12px"><span>Ketua Kelas 25A (contoh) · Kelas 25A</span><span>${ACC.e}</span><span>Dosen pengampu: ${F.dosen}</span><span>${F.rows.map(r=>`${r.n} × ${r.q}`).join(' · ')}</span><span>${new Date(F.f+'T00:00').toLocaleDateString('id-ID',{weekday:'long'})}, ${fd(F.f)} – ${new Date(F.t+'T00:00').toLocaleDateString('id-ID',{weekday:'long'})}, ${fd(F.t)}</span><span>Keperluan: ${F.need.replace(/</g,'&lt;')}</span><span class="sub">Pengajuan diteruskan ke dosen pengampu untuk divalidasi.</span></div><div class="row a"><button class="btn p" data-a="send">Kirim Pengajuan</button><button class="btn" data-a="close">Batal</button></div>`}
return`<div class="ov" data-a="bg"><div class="md" role="dialog" aria-modal="true" style="max-width:${w}px${m.t==='logout'?';padding:24px;gap:24px':''}">${c}</div></div>`};

/* ---------- halaman ---------- */
const V={
login(){const L=S.lg,e=L.s==='err';
return`<div class="lg"><div class="id w"><span class="lgo"></span><div><b style="font-size:16px;line-height:24px;display:block">UIN Antasari Banjarmasin</b><span class="sub">Jurusan Teknologi Informasi</span></div></div>
<div class="ar w"><section class="card pen"><span class="mas"></span><span class="tag">Peminjaman alat praktikum</span><div class="pt">Praktikum lebih siap,<br>peminjaman lebih tertib.</div><p class="sub" style="font-size:16px;line-height:24px">Peminjaman dan Inventaris Terpadu Alat Praktikum Teknologi Informasi.<br><br>Ajukan peminjaman dan pantau status alat<br>melalui satu layanan jurusan.</p></section>
<section class="card frm"><div class="fl"><div class="pt">Masuk ke PINTAR-TI</div><span class="sub">Gunakan akun yang dikelola Admin.</span></div>
<div class="fl" style="gap:16px"><div class="fl"><b style="font-size:16px">Email</b><div class="ctl" data-a="fillacc"><input id="lge" data-m="e" type="email" placeholder="Masukkan email" value="${L.e}" autocomplete="off"></div></div>
<div class="fl"><b style="font-size:16px">Sandi</b><div class="ctl"><input id="lgp" data-m="p" type="${L.show?'text':'password'}" placeholder="Masukkan sandi" value="${L.p}"><button data-a="eye" aria-label="Lihat atau sembunyikan sandi" style="width:44px;height:44px;margin:-10px">${I.eye}</button></div></div></div>
<div style="text-align:right"><button class="btn g" data-a="info" data-v="Pemulihan sandi dilakukan oleh Admin jurusan.">Lupa sandi?</button></div>
<button class="btn p w" data-a="login">Masuk</button>
${e?'<div class="hlp e" role="alert">Email atau kata sandi belum benar. Periksa lagi atau hubungi Admin jurusan.</div>':`<button class="hlp" data-a="info" data-v="Akun dikelola Admin jurusan. Hubungi Admin untuk meminta akses.">Belum memiliki akses?<br>Hubungi Admin jurusan.</button>`}</section></div>
${L.s==='fill'?`<div class="w"><div class="sw"><button class="btn g" data-a="resetlg" style="padding:0;height:36px">Ganti akun</button></div></div>`:''}
<div class="cp w" style="margin-top:auto">© Kelompok 4. All Rights Reserved.</div></div>`},
beranda(){const c=k=>SUB.filter(s=>s.st===k).length,l=SUB.filter(s=>['wait','ok','out'].includes(s.st))[0]||SUB[0];
return page('',`<h1>Beranda Mahasiswa</h1><div><h3 style="font-size:18px">Selamat datang, Ketua Kelas 25A</h3><p class="sub" style="margin-top:8px">Kelola Pengajuan alat praktikum kelas Anda di satu tempat.</p></div>
<div class="g3">${['wait','ok','out'].map(k=>`<div class="card"><h1 style="font-size:28px">${c(k)}</h1>${bd(k)}</div>`).join('')}</div>
<div class="card"><h3>Siapkan praktikum berikutnya</h3><p class="sub">Cari Arduino Uno R3, Breadboard 830 titik, dan Kabel jumper.</p><button class="btn p w" data-a="go" data-v="katalog">Buka katalog</button></div>
<div class="card"><h3>${l.id}</h3>${bd(l.st)}<p>${fp(l.f,l.t)}</p><button class="btn p w" data-a="go" data-v="pengajuan">Lihat Pengajuan saya</button></div>`)},
katalog(){const q=S.q.toLowerCase(),L=TOOLS.filter(t=>t.n.toLowerCase().includes(q)||t.k.toLowerCase().includes(q));
return page('katalog',`<div><h1>Katalog alat</h1><p class="sub">Pilih alat praktikum untuk kelas Anda.</p></div>
<div class="row a" style="align-items:flex-start;flex-wrap:wrap">${fld('Cari alat',`<div class="ctl"><input id="qq" placeholder="Nama atau kode alat" value="${S.q}"></div>`,'Contoh: ARD-001')}
${fld('Tanggal pinjam',`<div class="ctl"><input type="date" data-m="cf" value="${S.cf}">${I.cal}</div>`,'Pengambilan hanya Senin sampai Jumat')}
${fld('Tanggal kembali',`<div class="ctl"><input type="date" data-m="ct" value="${S.ct}">${I.cal}</div>`,'Setelah tanggal pinjam · Senin sampai Jumat')}
<button class="btn p" data-a="cari" style="margin-top:28px;flex:0 0 144px">Cari alat</button></div>
<div class="g3">${L.map(t=>`<div class="card"><div class="foto" style="background-image:url(${t.i})"></div><span class="cap" style="font-weight:600;color:${t.a===0?'var(--err)':t.a<5?'var(--strong)':'var(--ok)'}">${t.a===0?'✕ Habis':t.a<5?'! Terbatas':'✓ Tersedia'}</span><h3>${t.n}</h3><span class="cap">${t.k}</span><span>${t.a} tersedia dari ${t.t}</span><button class="btn p w" data-a="tool" data-v="${t.k}" ${t.a?'':'disabled'}>Ajukan peminjaman</button></div>`).join('')||'<p class="sub">Alat tidak ditemukan. Coba nama atau kode lain.</p>'}</div>`)},
detail(){const t=TOOLS.find(x=>x.k===S.tool)||TOOLS[0];
return page('katalog',`<span class="cap">Mahasiswa / Katalog / Detail alat</span><h1>Detail alat</h1>
<div class="row a" style="align-items:flex-start"><div class="card"><div class="foto" style="background-image:url(${t.i})"></div><span class="cap">Foto alat · Placeholder wireframe</span></div>
<div class="card"><h3>${t.n}</h3><span class="cap">${t.k} · ${t.c}</span><b style="color:var(--ok)">✓ Kondisi baik</b><h3>${t.a} tersedia dari ${t.t}</h3><span>Lokasi: Lab Teknologi Kota Cerdas</span>
<div class="row">${fld('Tanggal pinjam',`<div class="ctl"><input type="date" data-m="cf" value="${S.cf}">${I.cal}</div>`)}${fld('Tanggal kembali',`<div class="ctl"><input type="date" data-m="ct" value="${S.ct}">${I.cal}</div>`)}</div>
<span class="cap">Pengambilan hanya Senin sampai Jumat</span><div class="al ok">✓ ${t.a} unit tersedia pada tanggal pilihan</div>
<button class="btn p w" data-a="ajukan" data-v="${t.k}">Ajukan peminjaman</button></div></div>`)},
form(){const F=S.F,E=F.err?{d:!F.dosen,m:!F.mk,q:F.rows.some(r=>r.q<1),f:!F.f||!wk(F.f),t:!F.t||!wk(F.t)||F.t<=F.f,n:!F.need.trim()}:{};
const sel=(k,v,ph)=>`<button class="ctl ${E[k==='dosen'?'d':'m']?'e':''}" data-a="modal" data-v="${k}"><span style="flex:1" class="${v?'':'ph'}">${v||ph}</span>${I.chev}</button>`;
return page('katalog',`<h1>Form Pengajuan</h1>
<div class="card s"><h3>Pengaju dan kelas</h3><span class="cap">Otomatis dari akun · Baca saja</span><div class="row">${[['Nama','Ketua Kelas 25A (contoh)'],['Email kampus',ACC.e],['Kelas','25A']].map(([a,b])=>`<div><span class="cap">${a}</span><br>${b}</div>`).join('')}</div></div>
<div class="row a" style="align-items:flex-start"><div class="card" style="flex:1 1 560px">
<h3>Rincian Pengajuan</h3>${fld('Dosen pengampu *',sel('dosen',F.dosen,'Pilih dosen pengampu'),'Wajib dipilih',E.d&&'Dosen pengampu wajib dipilih')}
${fld('Mata kuliah *',sel('mk',F.mk,'Pilih mata kuliah'),'Pilihan: Mikrokontroler / Internet of Things',E.m&&'Mata kuliah wajib dipilih')}
<div class="card s" style="gap:12px"><b>Alat dan jumlah *</b>${F.rows.map((r,i)=>`<div class="row a" style="align-items:flex-start"><div style="flex:1">${fld('Alat',`<div class="ctl"><span style="flex:1">${r.n}</span>${I.chev}</div>`,'Pilih alat dari katalog')}</div>
<div class="fl" style="flex:0 0 176px"><b>Jumlah</b><div class="step ${E.q&&r.q<1?'e':''}"><button data-a="qty" data-i="${i}" data-v="-1" aria-label="Kurangi">−</button><span>${r.q}</span><button data-a="qty" data-i="${i}" data-v="1" aria-label="Tambah">+</button></div></div>
<button class="btn g" data-a="del" data-i="${i}" style="margin-top:28px">Hapus</button></div>`).join('')}
${F.rows.length<TOOLS.length?'<button class="btn w" data-a="add" style="height:50px">Tambah alat</button>':''}</div>
<div class="row">${fld('Tanggal pinjam *',`<div class="ctl ${E.f?'e':''}"><input type="date" data-f="f" value="${F.f}">${I.cal}</div>`,'Pengambilan hanya Senin sampai Jumat',E.f&&'Tanggal pinjam wajib diisi. Pilih hari Senin sampai Jumat.')}
${fld('Tanggal kembali *',`<div class="ctl ${E.t?'e':''}"><input type="date" data-f="t" value="${F.t}">${I.cal}</div>`,'Setelah tanggal pinjam · Senin sampai Jumat',E.t&&'Tanggal kembali wajib diisi, setelah tanggal pinjam, Senin sampai Jumat.')}</div>
${fld('Keperluan *',`<div class="ctl ta ${E.n?'e':''}"><textarea rows="3" data-f="need">${F.need}</textarea></div>`,'Jelaskan penggunaan alat',E.n&&'Catatan keperluan wajib diisi')}</div>
<aside class="card" style="flex:0 0 352px"><h3>Sebelum melanjutkan</h3><p class="sub">1. Lengkapi data wajib<br>2. Pilih hari kerja<br>3. Pastikan tidak ada pinjaman terlambat<br>4. Periksa ketersediaan alat</p><p class="sub">Dosen memvalidasi praktikum. Kajur atau Sekjur memberikan persetujuan.</p><p>Pengajuan baru berstatus Menunggu Validasi Dosen.</p></aside></div>
<div class="row a" style="flex-wrap:wrap"><button class="btn p" data-a="kirim" style="flex:0 0 240px">Kirim Pengajuan</button><button class="btn" data-a="batalform" style="flex:0 0 144px">Batal</button></div>`)},
terkirim(){const s=by(S.last);
return page('',`<div class="al ok">✓ Pengajuan terkirim</div><h1>Pengajuan terkirim</h1><div class="card" style="padding:32px;align-items:center;text-align:center"><h3 style="font-size:24px">✓ Pengajuan terkirim</h3><span>Nomor Pengajuan: ${s.id}</span>${bd('wait')}<p class="sub">Pengajuan Anda diteruskan ke dosen pengampu untuk divalidasi. Pantau perkembangannya di Pengajuan saya.</p><p>${itx(s).replace(/ · /g,' · ')}</p><div class="row a" style="width:100%"><button class="btn p" data-a="go" data-v="pengajuan">Lihat Pengajuan saya</button><button class="btn" data-a="go" data-v="katalog">Kembali ke katalog</button></div></div>`)},
pengajuan(){const A=SUB.filter(s=>['wait','ok','out'].includes(s.st)),s=by(S.sel)&&A.includes(by(S.sel))?by(S.sel):A[0];
return page('pengajuan',`<div><h1>Pengajuan saya</h1><p class="sub" style="margin-top:8px">Pengajuan aktif untuk kelas 25A · Ketua Kelas 25A (contoh)</p></div>
<div class="card tb"><div class="tr h"><span>Nomor</span><span>Alat</span><span>Periode</span><span>Status</span><span>Aksi</span></div>${A.map(x=>`<div class="tr"><span>${x.id}</span><span>${itx(x)}</span><span>${fp(x.f,x.t)}</span>${bd(x.st)}<button class="btn g" data-a="sel" data-v="${x.id}">Lihat detail</button></div>`).join('')||'<p class="sub" style="padding:24px">Belum ada Pengajuan aktif. Ajukan alat dari katalog.</p>'}</div>
${s?`<div class="card"><h3>${s.id}</h3>${bd(s.st)}<span class="sub">Disetujui oleh Kajur atau Sekjur setelah validasi dosen.</span><span>Dosen pengampu: ${D} · ${s.mk}</span><div class="row a"><button class="btn p" data-a="go" data-v="det" data-x="${s.id}" style="flex:0 0 248px">Buka detail Pengajuan</button>${s.st==='wait'?`<button class="btn" data-a="modal" data-v="cancel" data-x="${s.id}" style="flex:0 0 144px">Batalkan</button>`:''}</div></div>`:''}`)},
det(){const s=by(S.sel),S7=['Menunggu Validasi Dosen','Divalidasi Dosen','Menunggu Persetujuan','Disetujui','Dipinjam','Dikembalikan','Selesai'],i={wait:0,ok:3,out:4,ret:6}[s.st];
const tl=i===undefined?`<li class="d"><i></i>Menunggu Validasi Dosen</li><li class="x c"><i></i>${ST[s.st][0]}</li>`:S7.map((n,j)=>`<li class="${j<i?'d':j===i?'c':''}"><i></i>${n}</li>`).join('');
return page('pengajuan',`<div><span class="cap">Mahasiswa / Detail Pengajuan</span><h1>Detail Pengajuan</h1></div>
${s.st==='ok'?'<div class="al in">Ambil alat hari kerja berikutnya. Hubungi Laboran bila ada kendala.</div>':''}
<div class="row a" style="align-items:flex-start"><div class="card"><h3 style="font-size:24px">${s.id}</h3>${bd(s.st)}<div class="card s" style="background:var(--page)"><b>Data pengaju</b><span>Ketua Kelas 25A (contoh) · Kelas 25A</span><span class="sub">${ACC.e}</span></div>
<span>Dosen pengampu: ${D}</span><span>${fp(s.f,s.t)}</span><span>${itx(s)}</span><span>Keperluan: ${s.need}</span>
${s.st==='wait'?`<button class="btn w" data-a="modal" data-v="cancel" data-x="${s.id}">Batalkan</button>`:''}</div>
<div class="card"><h3>Linimasa status</h3><ol class="tl">${tl}</ol></div></div>
<button class="btn w" data-a="go" data-v="${['ret','rej','can'].includes(s.st)?'riwayat':'pengajuan'}">${['ret','rej','can'].includes(s.st)?'Kembali ke daftar':'Kembali ke Pengajuan saya'}</button>
${S.okMsg?'<div class="al ok">✓ Pengajuan dibatalkan</div>':''}`)},
notif(){return page('',`<h1>Notifikasi</h1><button class="btn w" data-a="readall">Tandai semua dibaca</button>
${N.map(n=>`<div class="card" style="${n.u?'':'opacity:.75'}"><h3>${n.t}</h3><p class="sub">${n.d}</p><span class="cap">${n.u?n.w:n.w.replace('Baru · ','')}</span><button class="btn w ${n.b[1]==='wa'?'':'p'}" data-a="${n.b[1]==='wa'?'info':'go'}" data-v="${n.b[1]==='wa'?'Nomor WhatsApp Laboran belum diisi pada prototype ini.':'det'}" data-x="${n.b[2]||''}">${n.b[0]}</button></div>`).join('')}`)},
riwayat(){const h=S.hs,R_=SUB.filter(s=>['ret','rej','can'].includes(s.st)&&(!h.st||s.st===h.st)&&(!h.f||s.t>=h.f)&&(!h.t||s.f<=h.t));
return page('riwayat',`<h1>Riwayat</h1><p class="sub">Pengajuan selesai untuk kelas 25A · Ketua Kelas 25A (contoh)</p>
<div class="card s"><div class="row a" style="align-items:flex-start;flex-wrap:wrap">${fld('Status',`<div class="ctl"><select data-h="st"><option value="">Semua status riwayat</option>${['ret','rej','can'].map(k=>`<option value="${k}" ${h.st===k?'selected':''}>${ST[k][0]}</option>`).join('')}</select></div>`,'Dikembalikan / Ditolak / Dibatalkan')}
${fld('Dari tanggal',`<div class="ctl"><input type="date" data-h="f" value="${h.f}">${I.cal}</div>`)}${fld('Sampai tanggal',`<div class="ctl"><input type="date" data-h="t" value="${h.t}">${I.cal}</div>`)}
<button class="btn p" data-a="apply" style="margin-top:28px;flex:0 0 144px">Terapkan</button></div></div>
<span class="sub">Status riwayat: Dikembalikan, Ditolak, Dibatalkan.</span>
<div class="card tb"><div class="tr h"><span>Nomor</span><span>Alat</span><span>Periode</span><span>Status</span><span>Catatan</span></div>${R_.map(x=>`<div class="tr"><span>${x.id}</span><span>${itx(x)}</span><span>${fp(x.f,x.t)}</span>${bd(x.st)}<span>${x.note||''}</span></div>`).join('')||'<p class="sub" style="padding:24px">Tidak ada riwayat pada filter ini.</p>'}</div>
<span class="cap">Menampilkan ${R_.length} Pengajuan selesai · Data contoh</span>`)},
profil(){const P=S.prof;
return page('',`<h1>Profil</h1><p class="sub">Perbarui data akun ketua kelas. Riwayat Pengajuan tetap tersimpan.</p>
<div class="card"><h3 style="font-size:24px">Data akun</h3>${fld('Nama *',`<div class="ctl"><input data-p="n" value="${P.n}"></div>`)}${fld('Email kampus *',`<div class="ctl"><input data-p="e" type="email" value="${P.e}"></div>`)}<span class="sub">Kelas: 25A · Baca saja</span>
${fld('Kata sandi saat ini',`<div class="ctl"><input type="password" id="pw0"></div>`)}${fld('Kata sandi baru',`<div class="ctl"><input type="password" id="pw1"></div>`)}${fld('Konfirmasi kata sandi baru',`<div class="ctl"><input type="password" id="pw2"></div>`,'Ulangi kata sandi baru')}
<button class="btn p w" data-a="save">Simpan</button></div>`)}
};

function R(){$.innerHTML=V[S.r]()+modal()+(S.toast?`<div class="al in tst" role="status">${S.toast}</div>`:'')}

/* ---------- aksi ---------- */
const F_=()=>S.F;
const A={
go:(v,d)=>{if(v==='det')return go('det',d.x||S.sel);if(v==='beranda'||v==='katalog'||v==='pengajuan'||v==='riwayat'||v==='notif'||v==='profil'||v==='terkirim')return go(v)},
close:()=>{S.modal=null;R()},
bg:(v,d,e)=>{if(e.target===e.currentTarget)A.close()},
modal:(v,d)=>{S.modal={t:v,v:d.x};R()},
logout:()=>{S.lg={s:'def',e:'',p:'',show:0};go('login')},
info:v=>info(v),
eye:()=>{S.lg.show=!S.lg.show;R()},
fillacc:()=>{if(!S.lg.e){S.lg={s:'fill',e:ACC.e,p:ACC.p,show:0};R()}},
resetlg:()=>{S.lg={s:'def',e:'',p:'',show:0};R()},
login:()=>{const L=S.lg;if(L.e.trim().toLowerCase()===ACC.e&&L.p){S.lg={s:'def',e:'',p:'',show:0};go('beranda')}else{L.s='err';R()}},
cari:()=>{const q=document.getElementById('qq');S.q=q?q.value:S.q;R()},
tool:v=>{S.tool=v;go('detail')},
ajukan:v=>{const t=TOOLS.find(x=>x.k===v);S.F={...blank(),rows:[{n:t.n,q:1}],f:S.cf,t:S.ct};go('form')},
pick:(v,d)=>{S.F[d.k]=v;S.modal=null;R()},
qty:(v,d)=>{const r=S.F.rows[d.i];r.q=Math.max(0,r.q+Number(v));R()},
del:(v,d)=>{S.F.rows.splice(d.i,1);if(!S.F.rows.length)S.F.rows.push({n:'Arduino Uno R3',q:0});R()},
add:()=>{const n=TOOLS.find(t=>!S.F.rows.some(r=>r.n===t.n));if(n)S.F.rows.push({n:n.n,q:1});R()},
batalform:()=>{S.F=blank();go('katalog')},
kirim:()=>{const F=S.F;F.err=1;const bad=!F.dosen||!F.mk||F.rows.some(r=>r.q<1)||!F.f||!wk(F.f)||!F.t||!wk(F.t)||F.t<=F.f||!F.need.trim();if(bad)R();else{S.modal={t:'confirm'};R()}},
send:()=>{const F=S.F,id='P-2026-25A-'+String(SUB.length+1).padStart(3,'0');SUB.unshift({id,it:F.rows.map(r=>[r.n,r.q]),f:F.f,t:F.t,st:'wait',mk:F.mk,need:F.need});S.last=id;S.sel=id;S.F=blank();go('terkirim')},
sel:v=>{S.sel=v;R()},
docancel:v=>{const s=by(v);s.st='can';s.note='Dibatalkan oleh pengaju';S.okMsg=1;go('det',v)},
readall:()=>{N.forEach(n=>n.u=0);R()},
apply:()=>R(),
save:()=>{const a=document.getElementById('pw1').value,b=document.getElementById('pw2').value;if(a!==b)return info('Konfirmasi kata sandi baru belum sama.');info('Perubahan profil tersimpan (data contoh).')}
};
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;const f=A[a.dataset.a];if(f){if(a.dataset.a!=='bg'||e.target===a)f(a.dataset.v,a.dataset,e);if(a.dataset.a!=='go'||a.dataset.v!=='det')S.okMsg=a.dataset.a==='docancel'?1:(a.dataset.a==='go'?0:S.okMsg)}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.m){const k=t.dataset.m;k in S.lg?S.lg[k]=t.value:S[k]=t.value}
if(t.dataset.f)S.F[t.dataset.f]=t.value;if(t.dataset.p)S.prof[t.dataset.p]=t.value;if(t.id==='qq')S.q=t.value});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.h)S.hs[t.dataset.h]=t.value;if(t.dataset.f==='f'||t.dataset.f==='t'||t.dataset.m==='cf'||t.dataset.m==='ct')R()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.modal)A.close();if(e.key==='Enter'&&S.r==='login'&&e.target.tagName==='INPUT')A.login();if(e.key==='Enter'&&e.target.id==='qq')A.cari()});
R();
