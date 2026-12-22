/* ============ DOSEN ============ */
(function(){
'use strict';
var $ = PTI.$, $$ = PTI.$$, esc = PTI.esc, ic = PTI.ic, badge = PTI.badge;
var USER = {ini:'DC', name:'Dosen contoh (D-01)', role:'Dosen'};
var SUB = 'Dosen contoh (D-01) · Lab Teknologi Kota Cerdas';
var H = function(r){return '#dosen/'+r};

// validasi: menunggu | valid | tidak | belum
var R = {
  v1:{id:'P-2026-25A-001',pengaju:'Ketua Kelas 25B (contoh)',kelas:'25B',email:'kelas25b@mhs.uin-antasari.ac.id',matkul:'Internet of Things',periode:'23–25 Nov 2026',
      alat:[['Kabel jumper',10]],ringkas:'Kabel jumper × 10',kirim:'20 Nov 2026, 08.00',validasi:'menunggu',status:'menunggu_validasi',alasan:'',waktu:'',
      keperluan:'Praktikum Internet of Things sesuai jadwal kelas 25B.'},
  v2:{id:'P-2026-25A-002',pengaju:'Ketua Kelas 24A (contoh)',kelas:'24A',email:'kelas24a@mhs.uin-antasari.ac.id',matkul:'Mikrokontroler',periode:'24–26 Nov 2026',
      alat:[['Arduino Uno R3',4],['Breadboard 830 titik',4]],ringkas:'Arduino Uno R3 × 4 / Breadboard 830 titik × 4',kirim:'20 Nov 2026, 08.30',validasi:'menunggu',status:'menunggu_validasi',alasan:'',waktu:'',
      keperluan:'Praktikum Mikrokontroler sesuai jadwal kelas 24A.'},
  c1:{id:'P-2026-25A-001',pengaju:'Ketua Kelas 25A (contoh)',kelas:'25A',email:'kelas25a@mhs.uin-antasari.ac.id',matkul:'Mikrokontroler',periode:'19–20 Nov 2026',
      alat:[['Arduino Uno R3',2]],ringkas:'Arduino Uno R3 × 2',kirim:'18 Nov 2026, 08.00',validasi:'valid',status:'menunggu',alasan:'',waktu:'18 Nov 2026, 09.00',
      keperluan:'Praktikum Mikrokontroler sesuai jadwal kelas 25A.'},
  c2:{id:'P-2026-25A-002',pengaju:'Ketua Kelas 25A (contoh)',kelas:'25A',email:'kelas25a@mhs.uin-antasari.ac.id',matkul:'Mikrokontroler',periode:'17–19 Nov 2026',
      alat:[['Arduino Uno R3',1]],ringkas:'Arduino Uno R3 × 1',kirim:'16 Nov 2026, 08.00',validasi:'valid',status:'disetujui',alasan:'',waktu:'16 Nov 2026, 09.00',
      keperluan:'Praktikum Mikrokontroler sesuai jadwal kelas 25A.'},
  c3:{id:'P-2026-25A-003',pengaju:'Ketua Kelas 25C (contoh)',kelas:'25C',email:'kelas25c@mhs.uin-antasari.ac.id',matkul:'Internet of Things',periode:'18–19 Nov 2026',
      alat:[['Kabel jumper',5]],ringkas:'Kabel jumper × 5',kirim:'17 Nov 2026, 08.00',validasi:'tidak',status:'ditolak',alasan:'Praktikum IoT diganti kuliah daring pada tanggal tersebut.',waktu:'17 Nov 2026, 10.00',
      keperluan:'Praktikum Internet of Things sesuai jadwal kelas 25C.'},
  c4:{id:'P-2026-26A-010',pengaju:'Ketua Kelas 26A (contoh)',kelas:'26A',email:'kelas26a@mhs.uin-antasari.ac.id',matkul:'Mikrokontroler',periode:'20–23 Nov 2026',
      alat:[['Breadboard 830 titik',3]],ringkas:'Breadboard 830 titik × 3',kirim:'19 Nov 2026, 08.00',validasi:'belum',status:'dibatalkan',alasan:'',waktu:'—',
      keperluan:'Praktikum Mikrokontroler sesuai jadwal kelas 26A.'}
};
var CAT_ORDER = ['c1','c2','c3','c4'];
var DECIDED = [];                       // kunci v* yang sudah diputuskan, terbaru di depan
var NOTIF = [{k:'v1',t:'Pengajuan baru P-2026-25A-001 menunggu validasi Anda.',time:'20 Nov 2026 · 08.00',n:true},
             {k:'v2',t:'Pengajuan baru P-2026-25A-002 menunggu validasi Anda.',time:'20 Nov 2026 · 08.30',n:true},
             {k:'c1',t:'Pengajuan baru P-2026-25A-001 menunggu validasi Anda.',time:'18 Nov 2026 · 09.00 · Sudah dibaca',n:false}];
var FLASH = null;

var KEP = {valid:'✓ Valid',tidak:'× Tidak valid',belum:'− Belum divalidasi'};
function pending(){ return Object.keys(R).filter(function(k){return k[0]==='v' && R[k].validasi==='menunggu'}); }
function unreadN(){ return NOTIF.filter(function(n){return n.n}).length; }
function syncBell(){ PTI.setBell(unreadN()); }
function wrapB(fn){ return function(){ syncBell(); return fn.apply(null,arguments); }; }
function readK(k){ NOTIF.forEach(function(n){ if(n.k===k) n.n=false; }); syncBell(); }
PTI.on('submitted',function(x){
  var k='v'+x.id; if (R[k]) return;
  R[k]={id:x.id,pengaju:x.pengaju,kelas:x.kelas,email:x.email,matkul:x.matkul,periode:PTI.perText(x.start,x.end),start:x.start,end:x.end,dosenName:x.dosen,
    alat:x.alat,ringkas:x.alat.map(function(a){return a[0]+' × '+a[1]}).join(' / '),kirim:x.time.replace(' · ',', '),validasi:'menunggu',status:'menunggu_validasi',alasan:'',waktu:'',keperluan:x.keperluan};
  NOTIF.unshift({k:k,t:'Pengajuan baru '+x.id+' menunggu validasi Anda.',time:x.time,n:true});
});

/* ---------- Daftar validasi ---------- */
function daftar(){
  var p = pending();
  var rows = p.length ? p.map(function(k){ var r=R[k];
    return '<div class="trow g-dsn"><p class="strong">'+esc(r.id)+'</p><p>'+esc(r.pengaju)+'</p><p>'+esc(r.matkul)+'</p><p>'+esc(r.ringkas)+'</p><p>'+esc(r.periode)+'</p><p>'+esc(r.kirim)+'</p><div>'+badge('menunggu_validasi')+'</div>'+
      '<div><a class="btn btn-ghost" href="'+H('detail/'+k)+'">Buka detail</a></div></div>';
  }).join('') : PTI.empty('Tidak ada Pengajuan yang menunggu validasi.');
  return {menu:'validasi', page:'daftar', html:
    PTI.pageHead('','Daftar validasi',SUB)+
    '<div class="card" style="gap:8px;width:384px"><p class="strong">Menunggu validasi</p><p class="h1">'+p.length+'</p><p class="sec cap">Pengajuan yang mencantumkan Anda sebagai dosen pengampu.</p></div>'+
    '<div class="stack"><div class="thead g-dsn"><p>Nomor</p><p>Pengaju (kelas)</p><p>Mata kuliah</p><p>Alat</p><p>Periode</p><p>Dikirim</p><p>Status</p><p>Aksi</p></div><div class="rows">'+rows+'</div></div>'};
}

/* ---------- Detail ---------- */
function detail(k){
  var r = R[k]; if (!r){ PTI.go(H('daftar')); return null; }
  readK(k);
  var flash = FLASH && FLASH.k===k ? FLASH.t : null; FLASH = null;
  var menunggu = r.validasi==='menunggu';
  var steps = ['Menunggu Validasi Dosen','Menunggu Persetujuan','Disetujui','Dipinjam','Dikembalikan'];
  var cur = {menunggu_validasi:0,menunggu:1,disetujui:2,dipinjam:3,dikembalikan:4}[r.status];
  var tl = steps.map(function(t,i){
    var done = cur>=0 && i<cur, now = i===cur;
    return '<div class="step'+(now?' cur':'')+'">'+ic(done||(now&&r.status!=='menunggu_validasi')?'check':'clock')+(now?'Saat ini · ':'')+esc(t)+'</div>';
  }).join('');
  if (r.status==='ditolak') tl = steps.map(function(t,i){ return '<div class="step">'+ic(i===0?'check':'clock')+esc(t)+'</div>'; }).join('')+'<div style="margin-top:8px">'+badge('ditolak')+'</div>';
  if (r.status==='dibatalkan') tl = steps.map(function(t){ return '<div class="step">'+ic('clock')+esc(t)+'</div>'; }).join('')+'<div style="margin-top:8px">'+badge('dibatalkan')+'</div>';
  var alat = r.alat.map(function(a){ return '<div class="row-between" style="padding:8px 0;border-top:1px solid var(--border)"><p>'+esc(a[0])+'</p><p class="strong">× '+a[1]+'</p></div>'; }).join('');
  var top = flash ? '<div class="toast">'+ic('check')+'<span>'+esc(flash)+'</span></div>' : '';
  var box = '';
  if (menunggu) box = '<div class="alert">'+ic('info')+'<div><span class="m">Validasi berarti praktikum berlangsung pada tanggal ini. Persetujuan peminjaman dilakukan oleh Kajur atau Sekjur.</span></div></div>'+
    '<div class="actions"><button class="btn btn-primary btn-lg" style="width:180px" data-a="valid">Validasi</button><button class="btn btn-danger btn-lg" style="width:180px" data-a="tidak">Tidak valid</button></div>';
  else if (r.validasi==='valid') box = '<div class="ok-line">'+ic('check')+'<span>Pengajuan divalidasi. Menunggu persetujuan Kajur atau Sekjur.</span></div>';
  var after = '';
  if (r.validasi==='valid') after = '<div class="ok-line">'+ic('check')+'<span>Hasil validasi: Valid. Praktikum berlangsung pada tanggal Pengajuan.</span></div>';
  if (r.validasi==='tidak') after = '<div class="ditolak-card"><h3 class="h3">! Hasil validasi: Tidak valid.</h3><p>! '+esc(r.alasan)+'</p><p>Alasan telah disampaikan kepada Mahasiswa.</p></div>';
  if (r.validasi==='belum') after = '<div class="alert">'+ic('info')+'<div><span class="m">Pengajuan ini dibatalkan sebelum divalidasi.</span></div></div>';
  var big = badge(r.status);
  return {menu:r.validasi==='menunggu'?'validasi':'catatan', page:'detail', html:
    '<div class="title-block"><p class="sec">Dosen contoh (D-01) · '+(menunggu?'Validasi':'Catatan')+' / '+esc(r.id)+'</p><h1 class="h1">Detail validasi</h1>'+
    '<a class="btn btn-ghost back" style="width:200px" href="'+H(menunggu||k[0]==='v'&&r.validasi!=='menunggu'&&DECIDED.indexOf(k)>-1&&false?'daftar':(k[0]==='v'?'daftar':'catatan'))+'">Kembali ke daftar</a></div>'+top+
    '<div class="card"><div class="row-between"><h3 class="h3">'+esc(r.id)+'</h3>'+big+'</div>'+(box&&!menunggu?box:'')+'</div>'+(menunggu?box:'')+
    '<div class="card"><h3 class="h3">Informasi praktikum</h3>'+
      '<div class="pair"><div><span class="l">Pengaju</span><span>'+esc(r.pengaju)+'</span></div><div><span class="l">Kelas</span><span>'+esc(r.kelas)+'</span></div></div>'+
      '<div class="pair"><div><span class="l">Email kampus</span><span>'+esc(r.email)+'</span></div><div><span class="l">Dosen pengampu</span><span>Dosen contoh (D-01)</span></div></div>'+
      '<div class="pair"><div><span class="l">Mata kuliah</span><span>'+esc(r.matkul)+'</span></div><div><span class="l">Periode</span><span>'+esc(r.periode)+'</span></div></div>'+
      '<div class="pair"><div><span class="l">Keperluan</span><span>'+esc(r.keperluan)+'</span></div></div></div>'+
    '<div class="card"><h3 class="h3">Alat dan jumlah</h3>'+alat+'</div>'+
    '<div class="card tl"><h3 class="h3">Linimasa status</h3>'+tl+'<p class="cap sec">'+(r.status==='disetujui'?'Disetujui oleh Kajur contoh':'Belum ada persetujuan')+'</p></div>'+after,
    after:function(root){
      var v = $('[data-a=valid]',root), t = $('[data-a=tidak]',root);
      if (v) v.addEventListener('click',function(){ decide(k,'valid',''); });
      if (t) t.addEventListener('click',function(){
        PTI.reasonModal({title:'Tandai tidak valid?', sub:r.id+' · '+r.pengaju, desc:'Alasan wajib diisi dan akan disampaikan kepada Mahasiswa.', label:'Alasan',
          placeholder:'Tulis alasan', help:'Wajib diisi.', errMsg:'Alasan wajib diisi', sample:'Praktikum '+r.matkul+' diganti kuliah daring pada tanggal tersebut.',
          okLabel:'Tandai tidak valid', okClass:'btn-red', onSubmit:function(v){ decide(k,'tidak',v); }});
      });
    }};
}
function decide(k,hasil,alasan){
  var r = R[k]; r.validasi = hasil; r.waktu = '20 Nov 2026, 10.00';
  if (hasil==='valid') r.status='menunggu'; else { r.status='ditolak'; r.alasan=alasan; }
  if (DECIDED.indexOf(k)<0) DECIDED.unshift(k);
  NOTIF.forEach(function(n){ if(n.k===k) n.n=false; });
  syncBell(); FLASH = {k:k,t:hasil==='valid'?'Pengajuan divalidasi':'Pengajuan ditandai tidak valid'};
  if (hasil==='valid') PTI.emit('validated',{id:r.id,pengaju:r.pengaju,kelas:r.kelas,dosen:r.dosenName||USER.name,matkul:r.matkul,start:r.start,end:r.end,alat:r.alat,keperluan:r.keperluan,time:PTI.nowStr()});
  else PTI.emit('rejected-dosen',{id:r.id,kelas:r.kelas,dosen:r.dosenName||USER.name,alasan:alasan});
  PTI.go(H('detail/'+k));
}

/* ---------- Catatan ---------- */
var CF = {i:0};
function catatan(){
  return {menu:'catatan', page:'catatan', html:
    PTI.pageHead('','Catatan validasi',SUB)+
    '<div class="card"><div class="field" style="width:100%"><span class="lb">Keputusan</span><div class="dd" id="dd-kep" data-options=\'["Semua keputusan","Valid","Tidak valid","Belum divalidasi"]\'></div><span class="help">Valid, Tidak valid, atau Belum divalidasi</span></div></div>'+
    '<div class="stack"><div class="thead g-dcat"><p>Nomor</p><p>Pengaju (kelas)</p><p>Mata kuliah</p><p>Periode</p><p>Keputusan</p><p>Waktu validasi</p><p>Status Pengajuan saat ini</p></div><div class="rows" id="cat-rows"></div></div>'+
    '<p class="sec cap">Hanya catatan Pengajuan yang menyebut Dosen contoh (D-01). Keputusan tidak dapat diubah setelah disimpan.</p>',
    after:function(root){
      PTI.initDD(root); var dd = PTI.dds['dd-kep']; dd.set(CF.i);
      function render(){
        var f = [null,'valid','tidak','belum'][dd.i];
        var keys = DECIDED.concat(CAT_ORDER).filter(function(k){return !f || R[k].validasi===f});
        $('#cat-rows',root).innerHTML = keys.length ? keys.map(function(k){ var r=R[k];
          return '<div class="trow g-dcat" data-href="'+H('detail/'+k)+'" style="cursor:pointer"><p class="strong">'+esc(r.id)+'</p><p>'+esc(r.pengaju)+'</p><p>'+esc(r.matkul)+'</p><p>'+esc(r.periode)+'</p><p>'+KEP[r.validasi]+'</p><p>'+esc(r.waktu||'—')+'</p><div>'+badge(r.status)+'</div></div>';
        }).join('') : PTI.empty('Tidak ada catatan pada filter ini.');
      }
      dd.onchange = function(){ CF.i = dd.i; render(); };
      render();
    }};
}

/* ---------- Profil ---------- */
var PROF = {nama:'Dosen contoh (D-01)'};
function pw(id,label,help){
  return '<div class="field" style="width:260px"><label class="lb" for="'+id+'">'+label+'</label><div class="ctl" id="c-'+id+'"><input id="'+id+'" type="password" autocomplete="new-password"'+(id==='pw0'?' value="'+PTI.auth.sandi+'"':'')+'><button type="button" class="eye" data-eye="'+id+'" aria-label="Lihat atau sembunyikan sandi">'+ic('eye')+'</button></div><span class="help" id="h-'+id+'">'+(help||'')+'</span></div>';
}
function profil(){
  return {menu:'', page:'profil', html:
    PTI.pageHead('','Profil','Kelola nama dan kata sandi akun Dosen. Email kampus dan peran tidak dapat diubah.')+
    '<form class="card" id="f-prof" novalidate style="gap:24px"><h2 class="h2">Informasi akun</h2>'+
    '<div style="display:flex;gap:24px"><div class="field" style="flex:1"><label class="lb" for="p-nama">Nama</label><div class="ctl" id="c-p-nama"><input id="p-nama" type="text"></div><span class="help" id="h-p-nama">Nama yang tampil di aplikasi.</span></div>'+
    '<div class="field" style="flex:1"><label class="lb">Email kampus</label><div class="ctl dis"><input type="text" disabled value="dosen.d01.contoh@uin-antasari.ac.id"></div><span class="help">Email kampus tidak dapat diubah.</span></div></div>'+
    '<div style="display:flex;gap:24px"><div class="field" style="width:276px"><label class="lb">Peran</label><div class="ctl dis"><input type="text" disabled value="Dosen"></div><span class="help">Peran akun tidak dapat diubah.</span></div>'+
    '<div style="flex:1;display:flex;flex-direction:column;gap:16px"><h3 class="h3">Ubah kata sandi</h3><div style="display:flex;gap:16px">'+pw('pw0','Kata sandi lama')+pw('pw1','Kata sandi baru')+pw('pw2','Konfirmasi kata sandi')+'</div></div></div>'+
    '<div class="actions" style="justify-content:flex-end"><button class="btn btn-primary" style="width:180px" type="submit">Simpan</button></div></form>',
    after:function(root){
      $('#p-nama',root).value = PROF.nama;
      function err(id,m,dflt){ $('#c-'+id,root).classList.toggle('err',!!m); var h=$('#h-'+id,root); h.textContent = m||dflt||''; h.classList.toggle('err',!!m); }
      ['p-nama','pw0','pw1','pw2'].forEach(function(id){ $('#'+id,root).addEventListener('input',function(){ err(id,'',id==='p-nama'?'Nama yang tampil di aplikasi.':''); }); });
      $('#f-prof',root).addEventListener('submit',function(e){
        e.preventDefault(); var ok=true, nama=$('#p-nama',root).value.trim(), a=$('#pw0',root).value, b=$('#pw1',root).value, c=$('#pw2',root).value;
        err('p-nama','','Nama yang tampil di aplikasi.'); err('pw0',''); err('pw1',''); err('pw2','');
        if(!nama){ err('p-nama','Nama wajib diisi'); ok=false; }
        if(b||c){
          if(!a){ err('pw0','Wajib diisi'); ok=false; }
          if(b.length<8){ err('pw1','Minimal 8 karakter'); ok=false; }
          if(c!==b){ err('pw2','Konfirmasi tidak sama'); ok=false; }
        }
        if(!ok) return;
        PROF.nama = nama; USER.name = nama; PTI.roles.dosen.user.name = nama;
        $('.chip .who span:first-child').textContent = nama;
        $('#pw0',root).value=PTI.auth.sandi; $('#pw1',root).value=$('#pw2',root).value='';
        PTI.notice('Profil disimpan','ok');
      });
    }};
}

/* ---------- Notifikasi ---------- */
function notifikasi(){
  return {menu:'', page:'notifikasi', html:
    '<h1 class="h1">Notifikasi</h1><p class="sec">Hanya Pengajuan baru yang menyebut nama Anda.</p>'+
    NOTIF.map(function(n,i){
      return '<div class="card notif" style="gap:8px">'+(n.n?'<p class="new">Baru</p>':'')+'<p class="strong">'+esc(n.t)+'</p><p class="cap sec">'+esc(n.time)+(n.n?'':' · Sudah dibaca')+'</p><button class="btn btn-ghost btn-lg" style="width:140px" data-n="'+i+'">Buka detail</button></div>';
    }).join(''),
    after:function(root){ $$('[data-n]',root).forEach(function(b){ b.addEventListener('click',function(){ var n=NOTIF[+b.dataset.n]; n.n=false; syncBell(); PTI.go(H('detail/'+n.k)); }); }); }};
}

PTI.register('dosen',{
  label:'Dosen', user:USER, layout:'left', bell:unreadN(), bellRoute:'notifikasi', home:'daftar', chipRoute:'profil',
  menu:[{key:'validasi',label:'Validasi',route:'daftar'},{key:'catatan',label:'Catatan',route:'catatan'}],
  routes:{daftar:wrapB(daftar), detail:wrapB(detail), catatan:wrapB(catatan), profil:wrapB(profil), notifikasi:wrapB(notifikasi)}
});
})();
