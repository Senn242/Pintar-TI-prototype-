/* ============ LABORAN ============ */
(function(){
'use strict';
var $ = PTI.$, $$ = PTI.$$, esc = PTI.esc, ic = PTI.ic, badge = PTI.badge;
var USER = {ini:'La', name:'Laboran', role:'Laboran'};
var H = function(r){return '#laboran/'+r};
var LOKASI = 'Lab Teknologi Kota Cerdas';
var NOW = '27 November 2026 · 08.30';

var ALAT = [
  {id:'ALT-001',foto:'assets/alat.png',nama:'Arduino Uno R3',kat:'Mikrokontroler',spek:'ATmega328P · USB',lok:LOKASI,th:2024,total:30,rusak:0,aktif:true},
  {id:'ALT-002',foto:'assets/breadboard.png',nama:'Breadboard 830 titik',kat:'Aksesori',spek:'830 titik · Tanpa solder',lok:LOKASI,th:2025,total:40,rusak:0,aktif:true},
  {id:'ALT-003',foto:'assets/kabel-jumper.png',nama:'Kabel jumper',kat:'Aksesori',spek:'Male–male · 20 cm',lok:LOKASI,th:2025,total:50,rusak:0,aktif:true}
];
var KATS = ['Mikrokontroler','Aksesori','Sensor','Lainnya'];
var S = {
 '001':{id:'P-2026-25A-001',pengaju:'Ketua Kelas 25A (contoh)',kelas:'25A',dosen:'Dosen contoh (D-01)',matkul:'Mikrokontroler',per:'30 Nov–2 Des 2026',start:'2026-11-30',end:'2026-12-02',
        alat:[['Arduino Uno R3',2],['Breadboard 830 titik',1]],status:'menunggu',oleh:'',validasi:'Divalidasi oleh Dosen contoh (D-01)',keperluan:'Praktikum Mikrokontroler sesuai jadwal kelas 25A',alasan:''},
 '002':{id:'P-2026-25A-002',pengaju:'Ketua Kelas 25A (contoh)',kelas:'25A',dosen:'Dosen contoh (D-01)',matkul:'Mikrokontroler',per:'3–4 Des 2026',start:'2026-12-03',end:'2026-12-04',
        alat:[['Arduino Uno R3',1]],status:'disetujui',oleh:'Kajur contoh, Kajur',validasi:'Divalidasi oleh Dosen contoh (D-01)',keperluan:'Praktikum Mikrokontroler sesuai jadwal kelas 25A',alasan:''},
 '003':{id:'P-2026-25A-003',pengaju:'Ketua Kelas 25A (contoh)',kelas:'25A',dosen:'Dosen contoh (D-01)',matkul:'Mikrokontroler',per:'25–26 Nov 2026',start:'2026-11-25',end:'2026-11-26',
        alat:[['Kabel jumper',2]],status:'dipinjam',oleh:'Kajur contoh, Kajur',telat:1,validasi:'Divalidasi oleh Dosen contoh (D-01)',keperluan:'Praktikum Mikrokontroler sesuai jadwal kelas 25A',alasan:''},
 '004':{id:'P-2026-25C-004',pengaju:'Ketua Kelas 25C (contoh)',kelas:'25C',dosen:'Dosen contoh (D-01)',matkul:'Internet of Things',per:'18–19 Nov 2026',start:'2026-11-18',end:'2026-11-19',
        alat:[['Kabel jumper',5]],status:'ditolak',oleh:'',validasi:'Divalidasi oleh Dosen contoh (D-01)',keperluan:'Praktikum Internet of Things sesuai jadwal kelas 25C',alasan:'Tanggal penggunaan belum sesuai jadwal praktikum.'},
 '005':{id:'P-2026-25B-005',pengaju:'Ketua Kelas 25B (contoh)',kelas:'25B',dosen:'Dosen contoh (D-02)',matkul:'Internet of Things',per:'7–9 Des 2026',start:'2026-12-07',end:'2026-12-09',
        alat:[['Breadboard 830 titik',2]],status:'disetujui',oleh:'Kajur contoh, Kajur',validasi:'Divalidasi oleh Dosen contoh (D-02)',keperluan:'Praktikum Internet of Things sesuai jadwal kelas 25B',alasan:''},
 '006':{id:'P-2026-26A-006',pengaju:'Ketua Kelas 26A (contoh)',kelas:'26A',dosen:'Dosen contoh (D-01)',matkul:'Internet of Things',per:'26–27 Nov 2026',start:'2026-11-26',end:'2026-11-27',
        alat:[['Kabel jumper',2]],status:'dipinjam',oleh:'Laboran contoh, Laboran',catatan:'Catatan khusus',validasi:'Divalidasi oleh Dosen contoh (D-01)',keperluan:'Praktikum Internet of Things sesuai jadwal kelas 26A',alasan:''},
 '010':{id:'P-2026-26A-010',pengaju:'Ketua Kelas 26A (contoh)',kelas:'26A',dosen:'—',matkul:'Mikrokontroler',per:'20–23 Nov 2026',start:'2026-11-20',end:'2026-11-23',
        alat:[['Breadboard 830 titik',3]],status:'dibatalkan',oleh:'',validasi:'Belum divalidasi',keperluan:'Praktikum Mikrokontroler sesuai jadwal kelas 26A',alasan:''}
};
var ORDER = ['001','002','003','004','005','006','010'];
var NOTIF = [
  {k:'001',t:'Pengajuan P-2026-25A-001 menunggu persetujuan. Jendela 12 jam terbuka.',time:'27 Nov 2026 · 08.00',n:true},
  {k:'002',t:'Pengajuan P-2026-25A-002 disetujui dan siap diambil.',time:'26 Nov 2026 · 15.00',n:true},
  {k:'003',t:'Pengajuan P-2026-25A-003 terlambat 1 hari dan belum kembali.',time:'27 Nov 2026 · 07.00',n:true},
  {k:'005',t:'Pengajuan P-2026-25B-005 disetujui dan siap diambil.',time:'26 Nov 2026 · 11.00',n:true},
  {k:'006',t:'Pengajuan P-2026-26A-006 sedang dipinjam.',time:'26 Nov 2026 · 09.00',n:true}
];
var DEF_DARI='2026-11-01', DEF_SAMPAI='2026-12-31';
var INV={q:'',kat:0,stat:0}, LAP={dari:DEF_DARI,sampai:DEF_SAMPAI,stat:0}, RNG={dari:DEF_DARI,sampai:DEF_SAMPAI};
var FLASH=null;

function by(st){ return ORDER.filter(function(k){return S[k].status===st}); }
function alatText(s){ return s.alat.map(function(a){return a[0]+' × '+a[1]}).join(', '); }
function dipinjamUnits(nama){ var n=0; by('dipinjam').forEach(function(k){ S[k].alat.forEach(function(a){ if(a[0]===nama) n+=a[1]; }); }); return n; }
function invStat(a){ var d=dipinjamUnits(a.nama); return {dipinjam:d, tersedia:Math.max(0,a.total-d-a.rusak)}; }

/* ---------- Pembantu ---------- */
function stBadge(k){
  var s=S[k], h=badge(s.status);
  if (s.telat) h += '<span class="badge b-tolak" style="margin-top:8px">! Terlambat '+s.telat+' hari</span>';
  if (s.catatan) h += '<span class="badge b-menunggu" style="margin-top:8px">'+esc(s.catatan)+'</span>';
  return h;
}
function rowHtml(k,aksi){
  var s=S[k];
  return '<div class="trow g-lab"><a class="link-btn" href="'+H('detail/'+k)+'">'+esc(s.id)+'</a><p>'+esc(s.pengaju)+'</p><div><p>'+esc(s.dosen)+'</p><p>'+esc(s.matkul)+'</p></div><p>'+esc(alatText(s))+'</p><p>'+esc(s.per)+'</p><p>'+esc(s.oleh||'Belum disetujui')+'</p><div class="stk">'+stBadge(k)+'</div><div>'+aksi+'</div></div>';
}
var HEAD = '<div class="thead g-lab"><p>Nomor</p><p>Pengaju (kelas)</p><p>Dosen dan mata kuliah</p><p>Alat</p><p>Periode</p><p>Disetujui oleh</p><p>Status</p><p>Aksi</p></div>';
function tabs(cur){
  return '<div class="tabs">'+[['peminjaman','Peminjaman'],['pengembalian','Pengembalian'],['rentang','Rentang waktu']].map(function(t){
    return '<a class="tab'+(t[0]===cur?' on':'')+'" href="'+H('dashboard/'+t[0])+'">'+t[1]+'</a>'; }).join('')+'</div>';
}
function bellSync(){ PTI.setBell(NOTIF.filter(function(n){return n.n}).length); }
function wrapB(fn){ return function(){ bellSync(); return fn.apply(null,arguments); }; }
function keyById(id){ return ORDER.filter(function(k){return S[k].id===id})[0]; }
PTI.on('validated',function(x){
  if (!x.start || keyById(x.id)) return;
  S[x.id] = {id:x.id,pengaju:x.pengaju,kelas:x.kelas,dosen:x.dosen,matkul:x.matkul,per:PTI.perText(x.start,x.end),start:x.start,end:x.end,
    alat:x.alat,status:'menunggu',oleh:'',validasi:'Divalidasi oleh '+x.dosen,keperluan:x.keperluan,alasan:''};
  ORDER.push(x.id);
  NOTIF.unshift({k:x.id,t:'Pengajuan '+x.id+' menunggu persetujuan. Jendela 12 jam terbuka.',time:x.time,n:true});
});
PTI.on('decided',function(x){
  if (x.by==='laboran') return; var k=keyById(x.id); if (!k) return; var q=S[k];
  q.status=x.status; q.oleh = x.status==='disetujui' ? x.oleh : ''; q.alasan=x.alasan||'';
  NOTIF.unshift({k:k,t:'Pengajuan '+x.id+(x.status==='disetujui'?' disetujui dan siap diambil.':' ditolak.'),time:PTI.nowStr(),n:true});
});

/* ---------- Dashboard ---------- */
function dashboard(tab){
  tab = tab||'peminjaman';
  var siap=by('disetujui'), pinj=by('dipinjam'), tel=pinj.filter(function(k){return S[k].telat});
  var metrik = '<div style="display:flex;gap:16px">'+[['Siap diambil',siap.length,''],['Dipinjam',pinj.length,''],['Terlambat',tel.length,'color:#7f1d1d']].map(function(m){
    return '<div class="card" style="flex:1;padding:16px;gap:8px"><p class="h1" style="'+m[2]+'">'+m[1]+'</p><p class="cap">'+m[0]+'</p></div>'; }).join('')+'</div>';
  var body='';
  if (tab==='peminjaman'){
    body = '<h2 class="h2">Menunggu pengambilan</h2><div class="stack">'+HEAD+'<div class="rows">'+
      (siap.length ? siap.map(function(k){return rowHtml(k,'<a class="btn btn-out" style="width:209px" href="'+H('ambil/'+k)+'">Catat pengambilan</a>')}).join('') : PTI.empty('Tidak ada Pengajuan yang siap diambil.'))+
      '</div></div><p class="sec cap">Menampilkan '+siap.length+' dari '+siap.length+' Pengajuan Disetujui</p>';
  } else if (tab==='pengembalian'){
    body = '<h2 class="h2">Menunggu pengembalian</h2><div class="stack">'+HEAD+'<div class="rows">'+
      (pinj.length ? pinj.map(function(k){return rowHtml(k,'<a class="btn btn-out" style="width:209px" href="'+H('kembali/'+k)+'">Catat pengembalian</a>')}).join('') : PTI.empty('Tidak ada Pengajuan yang sedang dipinjam.'))+
      '</div></div><p class="sec cap">Menampilkan '+pinj.length+' dari '+pinj.length+' Pengajuan Dipinjam</p>';
  } else {
    body = '<h2 class="h2">Rentang waktu</h2><form class="card" id="f-rng" novalidate><div class="filters" style="display:grid;grid-template-columns:1fr 1fr;gap:16px">'+PTI.dateHtml('rg-dari','Dari tanggal')+PTI.dateHtml('rg-sampai','Sampai tanggal')+'</div>'+
      '<div class="actions"><button class="btn btn-primary" type="submit" style="width:168px">Terapkan filter</button><button class="btn btn-out" type="button" id="rg-reset" style="width:128px">Atur ulang</button></div></form>'+
      '<div class="stack">'+HEAD+'<div class="rows" id="rg-rows"></div></div><p class="sec cap" id="rg-info"></p><div><a class="btn btn-out" style="width:200px" href="'+H('laporan')+'">Lihat semua</a></div>';
  }
  return {menu:'dashboard', page:'dashboard', html:
    '<p class="cap sec">Dashboard</p><h1 class="h1">Dashboard Laboran</h1><p class="cap sec">'+NOW+'</p>'+metrik+tabs(tab)+body,
    after:function(root){
      if (tab!=='rentang') return;
      var a=PTI.dateField('rg-dari',RNG.dari), b=PTI.dateField('rg-sampai',RNG.sampai);
      function render(){
        var rows = ORDER.filter(function(k){return S[k].start>=RNG.dari && S[k].start<=RNG.sampai});
        $('#rg-rows',root).innerHTML = rows.length ? rows.map(function(k){return rowHtml(k,'<a class="btn btn-out" style="width:209px" href="'+H('detail/'+k)+'">Lihat detail</a>')}).join('') : PTI.empty('Tidak ada Pengajuan pada rentang ini.');
        $('#rg-info',root).textContent = 'Menampilkan '+rows.length+' dari '+ORDER.length+' Pengajuan';
      }
      $('#f-rng',root).addEventListener('submit',function(e){
        e.preventDefault(); [a,b].forEach(function(d){d.box.classList.remove('err');PTI.setHelp(d.box,'')});
        var x=a.inp.value,y=b.inp.value,ok=true;
        if(!x){a.box.classList.add('err');PTI.setHelp(a.box,'Tanggal wajib diisi');ok=false}
        if(!y){b.box.classList.add('err');PTI.setHelp(b.box,'Tanggal wajib diisi');ok=false}
        if(ok&&x>y){b.box.classList.add('err');PTI.setHelp(b.box,'Tanggal akhir tidak boleh sebelum tanggal awal');ok=false}
        if(!ok) return; RNG.dari=x; RNG.sampai=y; render();
      });
      $('#rg-reset',root).addEventListener('click',function(){
        RNG={dari:DEF_DARI,sampai:DEF_SAMPAI}; a.inp.value=DEF_DARI; b.inp.value=DEF_SAMPAI;
        [a,b].forEach(function(d){d.lbl.textContent=PTI.fmt(d.inp.value);d.box.classList.remove('err');PTI.setHelp(d.box,'')}); render();
      });
      render();
    }};
}

/* ---------- Catat pengambilan / pengembalian ---------- */
function summary(k,mode){
  var s=S[k];
  return '<div class="card" style="gap:12px;width:480px;flex:none"><h2 class="h3">Ringkasan Pengajuan</h2>'+
    '<div class="card" style="padding:16px"><p class="strong">'+esc(s.id)+'</p><p class="sec cap">'+esc(s.pengaju)+'</p></div>'+
    '<p class="cap sec">'+(mode==='ambil'?'Hanya Disetujui: '+by('disetujui').map(function(x){return S[x].id}).join(', ')+'. Pengambilan hanya Senin sampai Jumat.':'Hanya Dipinjam: '+by('dipinjam').map(function(x){return S[x].id}).join(', ')+'.')+'</p>'+
    '<div>'+badge(s.status)+'</div><p>'+esc(s.pengaju)+' · Kelas '+esc(s.kelas)+'</p><p>'+esc(s.dosen)+'<br>'+esc(s.matkul)+'</p>'+
    '<p>Periode · '+esc(s.per)+(mode==='kembali'?'<br>Kembali seharusnya '+PTI.fmt(s.end):'')+'</p>'+
    (mode==='kembali'&&s.telat?'<div class="alert err-box" style="background:var(--st-tolak-bg);color:var(--st-tolak-tx)"><div><span class="t">! Terlambat '+s.telat+' hari</span></div></div>':'')+
    '<p>Disetujui oleh '+esc(s.oleh||'—')+'</p><p class="cap sec">Lokasi · '+LOKASI+'</p></div>';
}
function fotoBox(){
  return '<div class="field"><span class="lb">Unggah foto bukti</span><div class="ctl foto" id="foto-c" style="min-height:120px;flex-direction:column;justify-content:center;gap:8px"><div id="foto-body"></div>'+
    '<input type="file" id="foto-in" accept="image/*" hidden></div><span class="help" id="foto-h">Foto wajib diunggah sebagai bukti.</span></div>';
}
function bindFoto(root,state){
  var inp=$('#foto-in',root), body=$('#foto-body',root), c=$('#foto-c',root), h=$('#foto-h',root);
  function paint(){
    if (state.foto){
      body.innerHTML = '<div style="display:flex;align-items:center;gap:12px"><img src="'+state.url+'" alt="Foto bukti" style="width:72px;height:72px;object-fit:cover;border-radius:8px;border:1px solid var(--border)"><div><p class="strong">'+esc(state.foto)+'</p><button type="button" class="link-btn" id="foto-del">Hapus foto</button></div></div>';
      $('#foto-del',root).addEventListener('click',function(){ state.foto=null; state.url=''; paint(); });
    } else body.innerHTML = '<button type="button" class="btn btn-out" id="foto-add" style="width:200px">＋ Tambah foto</button>';
    var add=$('#foto-add',root); if(add) add.addEventListener('click',function(){ inp.click(); });
  }
  inp.addEventListener('change',function(){
    var f=inp.files&&inp.files[0]; if(!f) return;
    state.foto=f.name; state.url=URL.createObjectURL(f); c.classList.remove('err'); h.classList.remove('err'); h.textContent='Foto wajib diunggah sebagai bukti.'; paint();
  });
  state.error=function(){ c.classList.add('err'); h.classList.add('err'); h.textContent='Foto bukti wajib diunggah.'; };
  paint();
}
function ambil(id){
  var list=by('disetujui'); var k = (id && S[id] && S[id].status==='disetujui') ? id : list[0];
  var head = '<p class="cap sec">Dashboard / Catat pengambilan</p><h1 class="h1">Catat pengambilan</h1>';
  if(!k){ return {menu:'dashboard',page:'form',html:head+PTI.empty('Tidak ada Pengajuan Disetujui yang menunggu pengambilan.')+'<a class="btn btn-out" style="width:240px" href="'+H('dashboard/peminjaman')+'">Kembali ke Dashboard</a>'}; }
  return {menu:'dashboard', page:'form', html: head+
    '<div style="display:flex;gap:16px;align-items:flex-start"><div id="sum">'+summary(k,'ambil')+'</div>'+
    '<div class="card" style="flex:1;gap:16px" id="frm"><div class="field"><span class="lb">Pengajuan dipilih</span><div class="dd" id="dd-pg" data-options="'+esc(JSON.stringify(list.map(function(x){return S[x].id+' · '+S[x].pengaju})))+'"></div><span class="help"></span></div>'+
    '<div id="body"></div></div></div>',
    after:function(root){
      PTI.initDD(root); var dd=PTI.dds['dd-pg']; dd.i=Math.max(0,list.indexOf(k)); dd.act=dd.i; dd.set(dd.i);
      var cur=k, st={};
      function draw(){
        cur=list[dd.i]; $('#sum',root).innerHTML=summary(cur,'ambil'); st={};
        $('#body',root).innerHTML = '<h2 class="h3">Periksa alat sebelum diserahkan</h2><div id="chk">'+S[cur].alat.map(function(a,i){
          return '<label class="row" style="display:flex;gap:12px;align-items:center;padding:6px 0"><input type="checkbox" class="ck" checked> '+esc(a[0])+' · '+a[1]+' unit</label>'; }).join('')+'</div><p class="cap sec" id="cnt"></p>'+fotoBox()+
          '<div class="field"><label class="lb" for="cat">Catatan kondisi awal</label><div class="ctl tarea"><textarea id="cat" placeholder="Tulis kondisi alat saat diserahkan (opsional)"></textarea></div></div>'+
          '<p class="cap sec">Setelah dicatat, status Pengajuan menjadi Dipinjam dan stok berkurang.</p>'+
          '<button class="btn btn-primary" id="save" style="width:100%">Catat pengambilan</button><a class="btn btn-out" style="width:100%" href="'+H('dashboard/peminjaman')+'">Kembali ke Dashboard</a>';
        function cnt(){ var c=$$('.ck',root); $('#cnt',root).textContent = c.filter(function(x){return x.checked}).length+' dari '+c.length+' alat diperiksa'; }
        $$('.ck',root).forEach(function(c){c.addEventListener('change',cnt)}); cnt(); bindFoto(root,st);
        $('#save',root).addEventListener('click',function(){
          if(!st.foto){ st.error(); return; }
          var s=S[cur]; s.status='dipinjam'; s.oleh=s.oleh||'Laboran contoh, Laboran'; PTI.emit('lab',{id:s.id,status:'dipinjam'}); s.catatanAwal=$('#cat',root).value.trim();
          $('#frm',root).innerHTML='<div class="alert" style="background:var(--st-setuju-bg);color:var(--st-setuju-tx)">'+ic('check')+'<div><span class="t">Pengambilan tercatat</span><span class="m">'+esc(s.id)+' kini berstatus Dipinjam dan stok alat berkurang.</span></div></div>'+
            '<a class="btn btn-primary" style="width:100%" href="'+H('dashboard/peminjaman')+'">Kembali ke Dashboard</a>';
          $('#sum',root).innerHTML=summary(cur,'kembali').replace('Hanya Dipinjam','Pengajuan');
        });
      }
      dd.onchange=draw; draw();
    }};
}
function stepper(label,val){
  return '<div class="card" style="flex:1;padding:16px;gap:8px"><p class="strong">'+label+'</p><div style="display:flex;align-items:center;gap:12px"><button type="button" class="btn btn-out" style="width:44px" data-st="-1" aria-label="Kurangi '+label+'">−</button><span class="h3 stv tabnum" style="min-width:32px;text-align:center">'+val+'</span><button type="button" class="btn btn-out" style="width:44px" data-st="1" aria-label="Tambah '+label+'">＋</button></div></div>';
}
function kembali(id){
  var list=by('dipinjam'); var k=(id&&S[id]&&S[id].status==='dipinjam')?id:list[0];
  var head='<p class="cap sec">Dashboard / Catat pengembalian</p><h1 class="h1">Catat pengembalian</h1>';
  if(!k){ return {menu:'dashboard',page:'form',html:head+PTI.empty('Tidak ada Pengajuan yang sedang dipinjam.')+'<a class="btn btn-out" style="width:240px" href="'+H('dashboard/pengembalian')+'">Kembali ke Dashboard</a>'}; }
  return {menu:'dashboard', page:'form', html: head+
    '<div style="display:flex;gap:16px;align-items:flex-start"><div id="sum"></div><div class="card" style="flex:1;gap:16px" id="frm"><div class="field"><span class="lb">Pengajuan dipilih</span><div class="dd" id="dd-pg" data-options="'+esc(JSON.stringify(list.map(function(x){return S[x].id+' · '+S[x].pengaju})))+'"></div><span class="help"></span></div><div id="body"></div></div></div>',
    after:function(root){
      PTI.initDD(root); var dd=PTI.dds['dd-pg']; dd.i=Math.max(0,list.indexOf(k)); dd.act=dd.i; dd.set(dd.i);
      var cur=k, st={}, kond=[];
      function draw(){
        cur=list[dd.i]; $('#sum',root).innerHTML=summary(cur,'kembali'); st={}; kond=S[cur].alat.map(function(a){return {baik:a[1],rusak:0,q:a[1]}});
        $('#body',root).innerHTML='<h2 class="h3">Kondisi tiap alat</h2><p class="sec">Jumlah baik + rusak harus sama dengan jumlah dipinjam.</p><p class="err-text" id="kerr" style="display:none">Jumlah baik + rusak harus sama dengan jumlah dipinjam.</p>'+
          S[cur].alat.map(function(a,i){ return '<div data-i="'+i+'"><p class="strong" style="margin-bottom:8px">'+esc(a[0])+' · dipinjam '+a[1]+' unit</p><div style="display:flex;gap:16px">'+stepper('Baik',a[1])+stepper('Rusak',0)+'</div></div>'; }).join('')+
          fotoBox()+'<div class="field"><label class="lb" for="cat">Catatan pengembalian</label><div class="ctl tarea"><textarea id="cat" placeholder="Tulis catatan pengembalian (opsional)"></textarea></div></div>'+
          '<p class="cap sec">Tindak lanjut barang rusak belum tersedia di aplikasi ini.</p><p class="cap sec">Hanya unit baik ditambahkan ke stok tersedia.</p>'+
          '<button class="btn btn-primary" id="save" style="width:100%">Catat pengembalian</button><a class="btn btn-out" style="width:100%" href="'+H('dashboard/pengembalian')+'">Kembali ke Dashboard</a>';
        $$('[data-i]',root).forEach(function(g){
          var i=+g.dataset.i, vals=$$('.stv',g), btns=$$('[data-st]',g);
          btns.forEach(function(b,bi){ b.addEventListener('click',function(){
            var f = bi<2?'baik':'rusak', d=+b.dataset.st; kond[i][f]=Math.max(0,kond[i][f]+d); vals[bi<2?0:1].textContent=kond[i][f]; $('#kerr',root).style.display='none';
          }); });
        });
        bindFoto(root,st);
        $('#save',root).addEventListener('click',function(){
          var okSum = kond.every(function(x){return x.baik+x.rusak===x.q});
          $('#kerr',root).style.display = okSum?'none':'block';
          if(!st.foto) st.error();
          if(!okSum || !st.foto) return;
          var s=S[cur]; s.status='dikembalikan'; PTI.emit('lab',{id:s.id,status:'dikembalikan'}); var rusak=0;
          kond.forEach(function(x,i){ rusak+=x.rusak; var a=ALAT.filter(function(z){return z.nama===s.alat[i][0]})[0]; if(a) a.rusak+=x.rusak; });
          $('#frm',root).innerHTML='<div class="alert" style="background:var(--st-setuju-bg);color:var(--st-setuju-tx)">'+ic('check')+'<div><span class="t">Pengembalian tercatat</span><span class="m">'+esc(s.id)+' berstatus Dikembalikan'+(rusak?' · '+rusak+' unit rusak dicatat':'')+'.</span></div></div>'+
            '<a class="btn btn-primary" style="width:100%" href="'+H('dashboard/pengembalian')+'">Kembali ke Dashboard</a>';
        });
      }
      dd.onchange=draw; draw();
    }};
}

/* ---------- Inventaris ---------- */
function inventaris(){
  return {menu:'inventaris', page:'inventaris', html:
    '<p class="cap sec">Dashboard / Inventaris</p><div class="row-between"><h1 class="h1">Inventaris</h1><a class="btn btn-primary" style="width:224px" href="'+H('alat/baru')+'">＋ Tambah alat</a></div>'+
    '<form class="card" id="f-inv" novalidate><div style="display:flex;gap:16px;align-items:flex-end"><div class="field" style="width:352px"><label class="lb" for="inv-q">Cari alat</label><div class="ctl"><input id="inv-q" type="text" placeholder="Cari nama alat atau ID" autocomplete="off"></div><span class="help"></span></div>'+
    '<div class="field" style="width:240px"><span class="lb">Kategori</span><div class="dd" id="dd-kat" data-options="'+esc(JSON.stringify(['Semua kategori'].concat(KATS)))+'"></div><span class="help"></span></div>'+
    '<div class="field" style="width:240px"><span class="lb">Status</span><div class="dd" id="dd-stat" data-options=\'["Semua","Aktif","Nonaktif"]\'></div><span class="help"></span></div>'+
    '<div class="field"><button class="btn btn-primary" style="width:168px" type="submit">Cari</button><span class="help"></span></div></div></form>'+
    '<div class="stack"><div class="thead g-linv"><p>ID</p><p>Nama alat</p><p>Kategori</p><p>Lokasi</p><p>Total</p><p>Dipinjam</p><p>Tersedia</p><p>Rusak</p><p>Status</p><p>Aksi</p></div><div class="rows" id="inv-rows"></div></div>'+
    '<p class="cap sec" id="inv-info"></p><div id="inv-sum"></div>',
    after:function(root){
      PTI.initDD(root); $('#inv-q',root).value=INV.q; PTI.dds['dd-kat'].set(INV.kat); PTI.dds['dd-stat'].set(INV.stat);
      function render(){
        var q=INV.q.trim().toLowerCase(), kat=PTI.dds['dd-kat'].opts[INV.kat], st=PTI.dds['dd-stat'].opts[INV.stat];
        var rows=ALAT.filter(function(a){return (!q||a.nama.toLowerCase().indexOf(q)>-1||a.id.toLowerCase().indexOf(q)>-1)&&(INV.kat===0||a.kat===kat)&&(INV.stat===0||(st==='Aktif')===a.aktif)});
        $('#inv-rows',root).innerHTML=rows.length?rows.map(function(a){ var v=invStat(a);
          return '<div class="trow g-linv"><p>'+a.id+'</p><p class="strong nm">'+(a.foto?'<img class="fthumb" src="'+a.foto+'" alt="Foto '+esc(a.nama)+'">':'')+esc(a.nama)+'</p><p>'+esc(a.kat)+'</p><p>'+esc(a.lok)+'</p><p>'+a.total+'</p><p>'+v.dipinjam+'</p><p>'+v.tersedia+'</p><p>'+a.rusak+'</p>'+
            '<div><span class="badge '+(a.aktif?'b-setuju':'b-tolak')+' tight">'+ic(a.aktif?'check':'close')+(a.aktif?'Aktif':'Nonaktif')+'</span></div><div><a class="btn btn-ghost" href="'+H('alat/'+a.id)+'">Ubah</a></div></div>';
        }).join(''):PTI.empty('Tidak ada alat yang cocok dengan filter.');
        var tot=rows.reduce(function(n,a){return n+a.total},0);
        $('#inv-info',root).textContent='Menampilkan '+rows.length+' dari '+ALAT.length+' alat · '+tot+' unit total.';
        $('#inv-sum',root).innerHTML=rows.map(function(a){var v=invStat(a);return '<p>'+esc(a.nama)+': '+a.total+' total · '+v.dipinjam+' Dipinjam · '+v.tersedia+' tersedia · '+a.rusak+' rusak.</p>'}).join('');
      }
      $('#f-inv',root).addEventListener('submit',function(e){e.preventDefault();INV={q:$('#inv-q',root).value,kat:PTI.dds['dd-kat'].i,stat:PTI.dds['dd-stat'].i};render()});
      render();
    }};
}
function fld(id,label,val,type,dis){
  return '<div class="field"><label class="lb" for="'+id+'">'+label+'</label><div class="ctl'+(dis?' dis':'')+'" id="c-'+id+'"><input id="'+id+'" type="'+(type||'text')+'" value="'+esc(val)+'"'+(dis?' disabled':'')+'></div><span class="help" id="h-'+id+'"></span></div>';
}
function formAlat(id){
  var baru = id==='baru', a = baru ? {id:'ALT-'+('00'+(ALAT.length+1)).slice(-3),nama:'',kat:KATS[0],spek:'',lok:LOKASI,th:2026,total:1,rusak:0,aktif:true} : ALAT.filter(function(x){return x.id===id})[0];
  if(!a) { PTI.go(H('inventaris')); return null; }
  var v = baru ? {dipinjam:0,tersedia:0} : invStat(a);
  return {menu:'inventaris', page:'form', html:
    '<p class="cap sec">Inventaris / Form alat</p><h1 class="h1">'+(baru?'Tambah alat':'Ubah alat')+'</h1>'+
    '<div style="display:flex;gap:24px;align-items:flex-start"><form class="card" id="f-alat" novalidate style="flex:1;gap:18px">'+
    '<div class="two">'+fld('a-id','Kode (ID)',a.id,'text',true)+fld('a-nama','Nama',a.nama)+'</div>'+
    '<div class="two"><div class="field"><span class="lb">Kategori</span><div class="dd" id="dd-akat" data-options="'+esc(JSON.stringify(KATS))+'"></div><span class="help"></span></div>'+fld('a-spek','Spesifikasi',a.spek)+'</div>'+
    '<div class="two">'+fld('a-lok','Lokasi',a.lok)+fld('a-th','Tahun pengadaan',a.th,'number')+'</div>'+
    '<div class="two">'+fld('a-total','Jumlah total',a.total,'number')+fld('a-rusak','Jumlah rusak',a.rusak,'number')+'</div>'+
    '<div class="field"><span class="lb">Status aktif</span><div style="display:flex;align-items:center;gap:12px">'+PTI.sw('a-aktif',a.aktif)+'<span id="a-aktif-t">'+(a.aktif?'Aktif':'Nonaktif')+'</span></div></div>'+
    '<div class="actions"><button class="btn btn-primary" style="width:216px" type="submit">Simpan</button><a class="btn btn-out" style="width:160px" href="'+H('inventaris')+'">Batal</a>'+
    (baru?'':'<button class="btn btn-danger" style="width:176px" type="button" id="a-non">Nonaktifkan</button>')+'</div></form>'+
    '<div class="card" style="width:304px;gap:12px"><div class="ctl" id="foto-box" style="height:192px;justify-content:center;background:var(--st-kembali-bg);padding:8px">'+(a.foto?'<img id="foto-img" src="'+a.foto+'" alt="Foto '+esc(a.nama||'alat')+'" style="max-width:100%;max-height:100%;object-fit:contain">':'<span class="sec" id="foto-ph" style="text-align:center">Belum ada foto</span>')+'</div><button type="button" class="btn btn-out" id="foto-up">'+(a.foto?'Ganti foto':'Unggah foto')+'</button><input type="file" id="foto-file" accept="image/*" hidden><h2 class="h3">'+esc(a.nama||'Alat baru')+'</h2>'+
    '<p>Total: '+a.total+' unit</p><p>Tersedia: '+v.tersedia+' unit</p><p>Dipinjam: '+v.dipinjam+' unit</p><p>Rusak: '+a.rusak+' unit</p><p class="cap sec">Alat hanya dapat dinonaktifkan jika tidak ada unit yang sedang Dipinjam.</p></div></div>',
    after:function(root){
      PTI.initDD(root); PTI.dds['dd-akat'].set(Math.max(0,KATS.indexOf(a.kat))); PTI.bindSw(root);
      var newFoto = null;
      $('#foto-up',root).addEventListener('click',function(){ $('#foto-file',root).click(); });
      $('#foto-file',root).addEventListener('change',function(){
        var f=this.files&&this.files[0]; if(!f) return; newFoto=URL.createObjectURL(f);
        $('#foto-box',root).innerHTML='<img id="foto-img" src="'+newFoto+'" alt="Foto alat" style="max-width:100%;max-height:100%;object-fit:contain">';
        $('#foto-up',root).textContent='Ganti foto';
      });
      var sw=$('#a-aktif',root); sw.onchange=function(){ $('#a-aktif-t',root).textContent = sw.getAttribute('aria-checked')==='true'?'Aktif':'Nonaktif'; };
      function err(i,m){ $('#c-'+i,root).classList.toggle('err',!!m); var h=$('#h-'+i,root); h.textContent=m||''; h.classList.toggle('err',!!m); }
      $$('input',root).forEach(function(i){ i.addEventListener('input',function(){ err(i.id,''); }); });
      $('#f-alat',root).addEventListener('submit',function(e){
        e.preventDefault(); var ok=true, val=function(i){return $('#'+i,root).value.trim()};
        ['a-nama','a-spek','a-lok','a-th','a-total','a-rusak'].forEach(function(i){ err(i,''); if(!val(i)){ err(i,'Wajib diisi'); ok=false; } });
        var total=parseInt(val('a-total'),10), rusak=parseInt(val('a-rusak'),10), th=parseInt(val('a-th'),10);
        if(ok){
          if(!(total>=0)){ err('a-total','Isi dengan angka 0 atau lebih'); ok=false; }
          if(!(rusak>=0)){ err('a-rusak','Isi dengan angka 0 atau lebih'); ok=false; }
          if(!(th>=2000&&th<=2026)){ err('a-th','Tahun tidak valid'); ok=false; }
          if(ok && rusak>total){ err('a-rusak','Jumlah rusak tidak boleh melebihi jumlah total'); ok=false; }
          if(ok && total < v.dipinjam+rusak){ err('a-total','Jumlah total tidak boleh kurang dari unit dipinjam + rusak ('+(v.dipinjam+rusak)+')'); ok=false; }
          if(ok && sw.getAttribute('aria-checked')!=='true' && v.dipinjam>0){ ok=false; PTI.modal(nonaktifTolak(a),'modal-sm'); }
        }
        if(!ok) return;
        a.nama=val('a-nama'); a.kat=KATS[PTI.dds['dd-akat'].i]; a.spek=val('a-spek'); a.lok=val('a-lok'); a.th=th; a.total=total; a.rusak=rusak; a.aktif=sw.getAttribute('aria-checked')==='true'; if(newFoto) a.foto=newFoto;
        if(baru) ALAT.push(a);
        PTI.go(H('inventaris')); PTI.notice('Data alat tersimpan','ok');
      });
      var non=$('#a-non',root);
      if(non) non.addEventListener('click',function(){
        if(v.dipinjam>0){ PTI.modal(nonaktifTolak(a),'modal-sm'); return; }
        var b=PTI.modal('<h3 class="h3">Nonaktifkan alat?</h3><p>'+esc(a.nama)+' tidak akan tampil sebagai alat aktif.</p><div class="mact"><button class="btn btn-out" data-close>Batal</button><button class="btn btn-danger" id="non-ok">Nonaktifkan</button></div>','modal-sm');
        $('#non-ok',b).addEventListener('click',function(){ a.aktif=false; PTI.closeAll(); PTI.go(H('inventaris')); PTI.notice('Alat dinonaktifkan','ok'); });
      });
    }};
}
function nonaktifTolak(a){
  return '<h3 class="h3">Alat tidak dapat dinonaktifkan</h3><p>'+esc(a.nama)+' masih memiliki unit yang sedang Dipinjam. Alat hanya dapat dinonaktifkan jika tidak ada unit yang sedang Dipinjam.</p><div class="mact"><button class="btn btn-primary" style="width:100%" data-close>Mengerti</button></div>';
}

/* ---------- Laporan ---------- */
function laporan(){
  return {menu:'laporan', page:'laporan', html:
    '<p class="cap sec">Dashboard / Laporan</p><h1 class="h1">Laporan Laboran</h1>'+
    '<div class="row-between"><p class="cap sec">Snapshot · '+NOW.replace(' · ',', ')+'</p><button class="btn btn-out" style="width:200px" id="ekspor">Ekspor</button></div>'+
    '<form class="card" id="f-lap" novalidate><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px">'+PTI.dateHtml('lp-dari','Dari')+PTI.dateHtml('lp-sampai','Sampai')+
    '<div class="field"><span class="lb">Status</span><div class="dd" id="dd-lps" data-options="'+esc(JSON.stringify(['Semua status','Menunggu Persetujuan','Disetujui','Dipinjam','Dikembalikan','Ditolak','Dibatalkan']))+'"></div><span class="help"></span></div></div>'+
    '<div class="actions"><button class="btn btn-primary" style="width:100%" type="submit">Terapkan filter</button></div></form>'+
    '<div id="lp-sum" style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px"></div>'+
    '<h2 class="h2">Riwayat Pengajuan</h2><div class="stack"><div class="thead g-lrp"><p>Kelas</p><p>Dosen</p><p>Mata kuliah</p><p>Tanggal</p><p>Status</p><p>Disetujui oleh</p><p>Terlambat</p></div><div class="rows" id="lp-rows"></div></div>'+
    '<p class="cap sec" id="lp-info"></p><h2 class="h2">Daftar keterlambatan</h2><div id="lp-late"></div>',
    after:function(root){
      PTI.initDD(root); var dd=PTI.dds['dd-lps']; dd.set(LAP.stat);
      var a=PTI.dateField('lp-dari',LAP.dari), b=PTI.dateField('lp-sampai',LAP.sampai), cur=[];
      var MAP=[null,'menunggu','disetujui','dipinjam','dikembalikan','ditolak','dibatalkan'];
      function render(){
        var f=MAP[LAP.stat];
        cur=ORDER.filter(function(k){return S[k].start>=LAP.dari&&S[k].start<=LAP.sampai&&(!f||S[k].status===f)});
        var pinj=cur.filter(function(k){return S[k].status==='dipinjam'}), tel=cur.filter(function(k){return S[k].telat});
        $('#lp-sum',root).innerHTML=[['Jumlah Pengajuan',cur.length,'Seluruh data contoh'],['Dipinjam',pinj.length,'Pengajuan aktif, bukan jumlah unit'],['Keterlambatan',tel.length,'Pengajuan melewati jatuh tempo']].map(function(c){
          return '<div class="card" style="gap:8px"><p class="strong">'+c[0]+'</p><p class="h1">'+c[1]+'</p><p class="cap sec">'+c[2]+'</p></div>'; }).join('');
        $('#lp-rows',root).innerHTML=cur.length?cur.map(function(k){var s=S[k];
          return '<div class="trow g-lrp" data-href="'+H('detail/'+k)+'"><p>'+s.kelas+'</p><p>'+esc(s.dosen)+'</p><p>'+esc(s.matkul)+'</p><p>'+esc(s.per)+'</p><div>'+badge(s.status)+'</div><p>'+esc(s.oleh||'Belum disetujui')+'</p><p>'+(s.telat?s.telat+' hari':'—')+'</p></div>'; }).join(''):PTI.empty('Tidak ada Pengajuan pada filter ini.');
        $('#lp-info',root).textContent='Menampilkan '+cur.length+' dari '+ORDER.length+' Pengajuan.';
        $('#lp-late',root).innerHTML=tel.length?tel.map(function(k){var s=S[k];
          return '<a class="card" href="'+H('detail/'+k)+'" style="gap:12px"><p class="h3">'+esc(s.id)+' · '+esc(s.pengaju)+'</p><div>'+badge(s.status)+'</div><div class="alert" style="background:var(--st-tolak-bg);color:var(--st-tolak-tx)"><div><span class="t">! Terlambat '+s.telat+' hari</span></div></div><p>'+esc(alatText(s))+'<br>Kembali seharusnya '+PTI.fmt(s.end)+'.</p></a>'; }).join(''):PTI.empty('Tidak ada keterlambatan.');
      }
      $('#f-lap',root).addEventListener('submit',function(e){
        e.preventDefault(); [a,b].forEach(function(d){d.box.classList.remove('err');PTI.setHelp(d.box,'')});
        var x=a.inp.value,y=b.inp.value,ok=true;
        if(!x){a.box.classList.add('err');PTI.setHelp(a.box,'Tanggal wajib diisi');ok=false}
        if(!y){b.box.classList.add('err');PTI.setHelp(b.box,'Tanggal wajib diisi');ok=false}
        if(ok&&x>y){b.box.classList.add('err');PTI.setHelp(b.box,'Tanggal akhir tidak boleh sebelum tanggal awal');ok=false}
        if(!ok) return; LAP={dari:x,sampai:y,stat:dd.i}; render();
      });
      $('#ekspor',root).addEventListener('click',function(){
        var csv='Nomor,Kelas,Dosen,Mata kuliah,Periode,Status,Disetujui oleh,Terlambat\n'+cur.map(function(k){var s=S[k];return [s.id,s.kelas,s.dosen,s.matkul,s.per,PTI.ST[s.status].label,s.oleh||'Belum disetujui',s.telat?s.telat+' hari':'—'].map(function(c){return '"'+String(c).replace(/"/g,'""')+'"'}).join(',')}).join('\n');
        var url=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv'})), l=document.createElement('a'); l.href=url; l.download='laporan-laboran.csv'; document.body.appendChild(l); l.click(); l.remove();
        PTI.notice('Laporan diekspor ke laporan-laboran.csv','ok');
      });
      render();
    }};
}

/* ---------- Detail (persetujuan cadangan) ---------- */
function longDate(iso){ var p=iso.split('-'); return (+p[2])+' '+PTI.MONF[+p[1]-1]+' '+p[0]; }
function winOpen(iso){ var d=new Date(iso+'T00:00:00'); d.setDate(d.getDate()-1); var p=function(n){return ('0'+n).slice(-2)}; return longDate(d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())); }
function detail(id){
  var s=S[id]; if(!s){ PTI.go(H('dashboard')); return null; }
  NOTIF.forEach(function(n){ if(n.k===id) n.n=false; }); bellSync();
  var fl=FLASH&&FLASH.k===id?FLASH.t:null; FLASH=null;
  var info='';
  if(s.status==='menunggu') info='<div class="alert">'+ic('info')+'<div><span class="m">Jendela 12 jam terbuka. Kajur dan Sekjur belum memutuskan.</span></div></div>';
  var aksi='';
  if(s.status==='menunggu') aksi='<div class="actions"><button class="btn btn-primary btn-lg" style="flex:1" data-a="setuju">Setujui</button><button class="btn btn-danger btn-lg" style="flex:1" data-a="tolak">Tolak</button></div>';
  else if(s.status==='disetujui') aksi='<a class="btn btn-primary btn-lg" href="'+H('ambil/'+id)+'">Catat pengambilan</a>';
  else if(s.status==='dipinjam') aksi='<a class="btn btn-primary btn-lg" href="'+H('kembali/'+id)+'">Catat pengembalian</a>';
  return {menu:'dashboard', page:'detail', html:
    '<p class="cap sec">Dashboard / Persetujuan cadangan</p><h1 class="h1">Persetujuan cadangan Laboran</h1><h2 class="h2">'+esc(s.id)+'</h2><p class="cap sec">Snapshot · '+NOW.replace(' · ',', ')+'</p>'+
    (fl?'<div class="toast">'+ic('check')+'<span>'+esc(fl)+'</span></div>':'')+info+
    '<div style="display:flex;gap:24px;align-items:flex-start"><div class="card" style="flex:1;gap:12px"><h3 class="h3">Ringkasan Pengajuan</h3><div>'+stBadge(id)+'</div>'+
    [['Pengaju dan kelas',s.pengaju+' · Kelas '+s.kelas],['Dosen dan mata kuliah',s.dosen+' · '+s.matkul],['Periode',s.per],['Lokasi',LOKASI]].map(function(r){return '<div><p class="cap sec">'+r[0]+'</p><p>'+esc(r[1])+'</p></div>'}).join('')+
    '<p class="cap sec">'+(s.oleh?'Disetujui oleh '+esc(s.oleh):'Belum disetujui')+'</p>'+(s.alasan?'<p style="color:var(--st-tolak-tx)">Alasan penolakan: '+esc(s.alasan)+'</p>':'')+'</div>'+
    '<div class="card" style="flex:1;gap:12px"><h3 class="h3">Validasi dosen</h3><p>✓ '+esc(s.validasi)+'</p><p>'+esc(s.keperluan)+'</p><h3 class="h3">Ketersediaan alat</h3><p>'+esc(alatText(s))+'</p>'+
    s.alat.map(function(a){var al=ALAT.filter(function(x){return x.nama===a[0]})[0]; var v=al?invStat(al):{tersedia:0}; return '<p>'+esc(a[0])+': '+v.tersedia+' unit tersedia dari '+(al?al.total:0)+' unit</p>'}).join('')+
    '<p>Lokasi · '+LOKASI+'</p><p class="cap sec">Jendela dibuka '+winOpen(s.start)+' pukul 12.00, dihitung 12 jam sebelum '+longDate(s.start)+'.</p></div></div>'+aksi+
    '<a class="btn btn-ghost" style="width:240px" href="'+H('dashboard')+'">Kembali ke Dashboard</a>',
    after:function(root){
      var ok=$('[data-a=setuju]',root), no=$('[data-a=tolak]',root);
      if(ok) ok.addEventListener('click',function(){ s.status='disetujui'; s.oleh='Laboran contoh, Laboran'; s.catatan='Catatan khusus'; PTI.emit('decided',{by:'laboran',id:s.id,status:'disetujui',oleh:s.oleh,kelas:s.kelas}); FLASH={k:id,t:'Pengajuan disetujui oleh Laboran'}; PTI.go(H('detail/'+id)); });
      if(no) no.addEventListener('click',function(){
        PTI.reasonModal({title:'Tolak Pengajuan?',sub:s.id+' · '+s.pengaju,label:'Alasan penolakan (wajib)',placeholder:'Tulis alasan penolakan',help:'Jelaskan alasan agar pengaju dapat memperbaiki Pengajuan.',errMsg:'Lengkapi isian ini sebelum melanjutkan.',
          sample:'Jadwal alat bentrok dengan praktikum lain.',okLabel:'Tolak',okClass:'btn-red',onSubmit:function(v){ s.status='ditolak'; s.alasan=v; s.oleh=''; PTI.emit('decided',{by:'laboran',id:s.id,status:'ditolak',alasan:v,oleh:'Laboran contoh, Laboran',kelas:s.kelas}); FLASH={k:id,t:'Pengajuan ditolak'}; PTI.go(H('detail/'+id)); }});
      });
    }};
}

/* ---------- Notifikasi ---------- */
function notifikasi(){
  return {menu:'', page:'notifikasi', html:
    '<h1 class="h1">Notifikasi</h1><p class="sec">Pengajuan yang perlu perhatian Laboran.</p>'+
    NOTIF.map(function(n,i){ return '<div class="card notif" style="gap:8px">'+(n.n?'<p class="new">Baru</p>':'')+'<p class="strong">'+esc(n.t)+'</p><p class="cap sec">'+esc(n.time)+(n.n?'':' · Sudah dibaca')+'</p><button class="btn btn-ghost btn-lg" style="width:140px" data-n="'+i+'">Buka detail</button></div>'; }).join(''),
    after:function(root){ $$('[data-n]',root).forEach(function(b){ b.addEventListener('click',function(){ var n=NOTIF[+b.dataset.n]; n.n=false; bellSync(); PTI.go(H('detail/'+n.k)); }); }); }};
}

PTI.register('laboran',{
  label:'Laboran', user:USER, layout:'left', bell:NOTIF.filter(function(n){return n.n}).length, bellRoute:'notifikasi', home:'dashboard',
  menu:[{key:'dashboard',label:'Dashboard',route:'dashboard',w:100},{key:'inventaris',label:'Inventaris',route:'inventaris',w:100},{key:'laporan',label:'Laporan',route:'laporan',w:100}],
  routes:{dashboard:wrapB(dashboard), ambil:wrapB(ambil), kembali:wrapB(kembali), inventaris:wrapB(inventaris), alat:wrapB(formAlat), laporan:wrapB(laporan), detail:wrapB(detail), notifikasi:wrapB(notifikasi)}
});
})();
