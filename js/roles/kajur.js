/* ============ KAJUR & SEKJUR (kerangka sama, data & teks beda) ============ */
(function(){
'use strict';
var $ = PTI.$, $$ = PTI.$$, esc = PTI.esc, ic = PTI.ic, badge = PTI.badge;
var DEF_DARI = '2026-11-01', DEF_SAMPAI = '2026-12-31';

var TL = ['Menunggu Validasi Dosen','Menunggu Persetujuan','Disetujui','Dipinjam','Dikembalikan'];
var TLMAP = {
  menunggu: {icons:['check','check','clock','clock','clock'], cur:1},
  disetujui:{icons:['check','clock','check','clock','clock'], cur:2},
  dipinjam: {icons:['check','clock','check','check','clock'], cur:3},
  dikembalikan:{icons:['check','check','check','check','check'], cur:4},
  ditolak:  {icons:['check','clock','clock','clock','clock'], cur:-1}
};
var ALAT = [
  {id:'ALT-001',foto:'assets/alat.png',nama:'Arduino Uno R3',kat:'Mikrokontroler',spek:'ATmega328P · USB',lok:'Lab Teknologi Kota Cerdas',th:2024,stok:30,rusak:2,status:'Aktif'},
  {id:'ALT-002',foto:'assets/breadboard.png',nama:'Breadboard 830 titik',kat:'Aksesori',spek:'830 titik · Tanpa solder',lok:'Lab Teknologi Kota Cerdas',th:2025,stok:40,rusak:1,status:'Aktif'},
  {id:'ALT-003',foto:'assets/kabel-jumper.png',nama:'Kabel jumper',kat:'Aksesori',spek:'Male–male · 20 cm',lok:'Lab Teknologi Kota Cerdas',th:2025,stok:50,rusak:0,status:'Aktif'}
];

function baseSubs(over){
  var s = {
    '001': {id:'P-2026-25A-001', pengaju:'Ketua Kelas 25A (contoh)', kelas:'25A', dosen:'Dosen contoh (D-01)', matkul:'Mikrokontroler',
            pinjam:'Senin, 30 Nov 2026', kembali:'Rabu, 2 Des 2026', keperluan:'Praktikum Mikrokontroler sesuai jadwal kelas 25A',
            validasi:'Divalidasi oleh Dosen contoh (D-01), 27 Nov 2026, 08.15', ringkas:'Arduino Uno R3 x 2, +1 alat',
            alat:[{n:'Arduino Uno R3',q:2,a:'24 tersedia dari 30'},{n:'Breadboard 830 titik',q:1,a:'32 tersedia dari 40'}], status:'menunggu', alasan:''},
    '002': {id:'P-2026-25A-002', pengaju:'Ketua Kelas 25A (contoh)', kelas:'25A', dosen:'Dosen contoh (D-01)', matkul:'Mikrokontroler',
            pinjam:'Kamis, 3 Des 2026', kembali:'Jumat, 4 Des 2026', keperluan:'Praktikum Mikrokontroler sesuai jadwal kelas 25A',
            validasi:'Divalidasi oleh Dosen contoh (D-01), 27 Nov 2026, 09.30', ringkas:'Arduino Uno R3 x 1',
            alat:[{n:'Arduino Uno R3',q:1,a:'24 tersedia dari 30'}], status:'disetujui', alasan:''},
    '003': {id:'P-2026-25A-003', pengaju:'Ketua Kelas 25A (contoh)', kelas:'25A', dosen:'Dosen contoh (D-01)', matkul:'Mikrokontroler',
            pinjam:'Rabu, 25 Nov 2026', kembali:'Kamis, 26 Nov 2026', keperluan:'Praktikum Mikrokontroler sesuai jadwal kelas 25A',
            validasi:'Divalidasi oleh Dosen contoh (D-01), 24 Nov 2026, 10.00', ringkas:'Kabel jumper x 2',
            alat:[{n:'Kabel jumper',q:2,a:'Sedang dipinjam'}], status:'dipinjam', alasan:'', telat:'1 hari terlambat · Belum kembali', telatHari:1, jatuhTempo:'Kamis, 26 Nov 2026'}
  };
  Object.keys(over||{}).forEach(function(k){ Object.keys(over[k]).forEach(function(f){ s[k][f] = over[k][f]; }); });
  return s;
}

function make(K, cfg){
  var S = {subs: baseSubs(cfg.over), order:['001','002'], flash:null, inv:{q:'',kat:0,stat:0,page:1}, lap:{dari:DEF_DARI,sampai:DEF_SAMPAI,stat:0,kelas:0,page:1},
    notif:[
      {k:'001',t:'Pengajuan P-2026-25A-001 menunggu persetujuan Anda.',time:'20 Nov 2026 · 08.00',n:true},
      {k:'002',t:'Pengajuan P-2026-25A-002 telah disetujui.',time:'20 Nov 2026 · 08.30',n:true},
      {k:'003',t:'Pengajuan P-2026-25A-003 sedang dipinjam.',time:'18 Nov 2026 · 09.00',n:false}]};
  /* Catatan Pengajuan: baris dengan "sub" dibaca dari data Pengajuan, selebihnya riwayat tetap */
  var CAT = [
    {kelas:'25C',dosen:'Dosen contoh (D-01)',matkul:'Internet of Things',t1:'Rabu, 18 Nov 2026',t2:'Kamis, 19 Nov 2026',status:'ditolak',ajuan:'2026-11-16'},
    {kelas:'25B',dosen:'Dosen contoh (D-02)',matkul:'Internet of Things',t1:'Senin, 7 Des 2026',t2:'Rabu, 9 Des 2026',status:'disetujui',ajuan:'2026-11-20'},
    {kelas:'26A',dosen:'Dosen contoh (D-01)',matkul:'Internet of Things',t1:'Kamis, 26 Nov 2026',t2:'Jumat, 27 Nov 2026',status:'dipinjam',ajuan:'2026-11-23'},
    {sub:'001',ajuan:'2026-11-20'},{sub:'002',ajuan:'2026-11-24'},{sub:'003',ajuan:'2026-11-18'}
  ];
  function keyById(id){ return Object.keys(S.subs).filter(function(k){return S.subs[k].id===id})[0]; }
  function unread(){ return S.notif.filter(function(n){return n.n}).length; }
  function sync(){ PTI.setBell(unread()); }
  function markRead(k){ S.notif.forEach(function(n){ if(n.k===k) n.n=false; }); sync(); }
  function wrap(fn){ return function(){ sync(); return fn.apply(null,arguments); }; }
  function lateKeys(){ return Object.keys(S.subs).filter(function(k){ var x=S.subs[k]; return x.status==='dipinjam' && x.telat; }); }
  function todayIso(){ var d=new Date(), p=function(n){return ('0'+n).slice(-2)}, iso=d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate()); return iso>DEF_SAMPAI ? DEF_SAMPAI : iso; }
  PTI.on('validated',function(x){
    if (!x.start || keyById(x.id)) return;
    S.subs[x.id] = {id:x.id, pengaju:x.pengaju, kelas:x.kelas, dosen:x.dosen, matkul:x.matkul, pinjam:PTI.fmtDay(x.start), kembali:PTI.fmtDay(x.end), keperluan:x.keperluan,
      validasi:'Divalidasi oleh '+x.dosen+', '+x.time.replace(' · ',', '), ringkas:x.alat[0][0]+' x '+x.alat[0][1]+(x.alat.length>1 ? ', +'+(x.alat.length-1)+' alat' : ''),
      alat:x.alat.map(function(a){ return {n:a[0],q:a[1],a:'Tersedia'}; }), status:'menunggu', alasan:''};
    S.order.unshift(x.id); CAT.push({sub:x.id,ajuan:todayIso()});
    S.notif.unshift({k:x.id,t:'Pengajuan '+x.id+' menunggu persetujuan Anda.',time:x.time,n:true});
  });
  PTI.on('decided',function(x){
    if (x.by===K) return; var k=keyById(x.id); if (!k) return; var q=S.subs[k];
    q.status=x.status; q.alasan=x.alasan||''; q.oleh = x.status==='disetujui' ? x.oleh : '';
    S.notif.unshift({k:k,t:'Pengajuan '+x.id+(x.status==='disetujui'?' disetujui oleh ':' ditolak oleh ')+x.oleh+'.',time:PTI.nowStr(),n:true});
  });
  PTI.on('lab',function(x){ var k=keyById(x.id); if (k) S.subs[k].status = x.status; });
  var H = function(r){ return '#'+K+'/'+r; };

  /* ---------- Beranda ---------- */
  function beranda(){
    var subs = S.subs;
    var n = S.order.filter(function(k){return subs[k].status==='menunggu'}).length;
    var alertT = n ? n+' Pengajuan menunggu persetujuan' : 'Tidak ada Pengajuan yang menunggu persetujuan';
    var alertM = n ? 'Periksa pengaju, alat, tanggal, dan keperluan sebelum mengambil keputusan.' : 'Semua Pengajuan masuk sudah diputuskan.';
    function row(k){
      var s = subs[k];
      return '<div class="trow g-ber"><div class="strong"><p>'+esc(s.pengaju)+'</p><p>Kelas '+esc(s.kelas)+'</p><p>'+esc(s.id)+'</p></div>'+
        '<p>'+esc(s.dosen)+'</p><p>'+esc(s.matkul)+'</p><p>'+esc(s.ringkas)+'</p>'+
        '<div><p>'+esc(s.pinjam)+'</p><p>'+esc(s.kembali)+'</p></div><div>'+badge(s.status)+'</div>'+
        '<div><a class="btn btn-ghost" style="width:96px" href="'+H('detail/'+k)+'">Tinjau</a></div></div>';
    }
    var lates = lateKeys().map(function(k,i){ var late = subs[k];
      return '<a class="late" href="'+H('detail/'+k)+'">'+(i===0?'<span class="h2">Peminjaman terlambat</span>':'')+'<span class="card"><span>'+badge('dipinjam')+'</span>'+
      '<span class="strong">'+esc(late.pengaju)+' · Kelas '+esc(late.kelas)+'</span><span>'+esc(late.ringkas)+'</span>'+
      '<span class="sec">Jatuh tempo '+esc(late.jatuhTempo)+'</span><span class="red">◷ '+esc(late.telat)+'</span></span></a>'; }).join('');
    return {menu:'pengajuan', html:
      PTI.pageHead(cfg.label+' / Pengajuan masuk','Pengajuan masuk')+
      '<div class="alert">'+ic('info')+'<div><span class="t">'+alertT+'</span><span class="m">'+alertM+'</span></div></div>'+
      '<div class="stack"><h2 class="h2">Menunggu persetujuan</h2>'+
      '<div class="thead g-ber"><p>Pengaju</p><p>Dosen pengampu</p><p>Mata kuliah</p><p>Alat</p><p>Tanggal pinjam-kembali</p><p>Status</p><p>Aksi</p></div>'+S.order.map(row).join('')+'</div>'+
      lates+
      '<p class="sec">Persetujuan dicatat dengan nama dan peran Anda.</p>'};
  }

  /* ---------- Detail ---------- */
  function detail(id){
    var s = S.subs[id]; if (!s){ PTI.go(H('beranda')); return null; }
    markRead(id);
    var st = s.status, tl = TLMAP[st];
    var f = S.flash && S.flash.id===id ? S.flash.text : null; S.flash = null;
    var big = st==='menunggu' ? '<span class="badge b-menunggu-lg">'+ic('clock')+'Menunggu Persetujuan</span>' : badge(st);
    var steps = TL.map(function(t,i){ var cur=i===tl.cur; return '<div class="step'+(cur?' cur':'')+'">'+ic(tl.icons[i])+(cur?'Saat ini · ':'')+esc(t)+'</div>'; }).join('');
    var approver = (st==='disetujui'||st==='dipinjam'||st==='dikembalikan') ? 'Disetujui oleh '+esc(s.oleh || (cfg.user.name+', '+cfg.user.role)) : 'Belum ada persetujuan';
    var alatRows = s.alat.map(function(a){
      var chip = st==='dipinjam' ? badge('dipinjam',' tight') : '<span class="badge b-setuju tight">'+ic('check')+'Tersedia</span>';
      return '<div class="arow"><p>'+esc(a.n)+'</p><p>'+a.q+'</p><p>'+esc(a.a)+'</p><div>'+chip+'</div></div>';
    }).join('');
    var decision = st==='menunggu' ? '<div class="card" style="gap:16px"><h3 class="h3">Tinjau sebelum memutuskan</h3>'+
      '<p class="sec">Setujui jika alat, jumlah, dan tanggal sesuai kebutuhan praktikum. Alasan wajib dicantumkan jika Pengajuan ditolak.</p>'+
      '<div class="actions"><button class="btn btn-primary btn-lg" style="width:162px" data-a="setujui">Setujui</button><button class="btn btn-danger btn-lg" style="width:162px" data-a="tolak">Tolak</button></div></div>' : '';
    var alasan = st==='ditolak' ? '<div class="ditolak-card"><h3 class="h3">Alasan penolakan</h3><p>'+esc(s.alasan)+'</p></div>' : '';
    var telat = (s.telat && st==='dipinjam') ? '<div class="telat-card"><p class="strong">◷ '+esc(s.telat)+'</p><p>Jatuh tempo '+esc(s.jatuhTempo)+'</p></div>' : '';
    return {menu:'pengajuan', page:'detail', html:
      '<div class="title-block"><p class="sec">'+cfg.label+' / Pengajuan masuk / '+esc(s.id)+'</p><div class="judul"><h1 class="h1">Detail Pengajuan</h1></div>'+
      '<a class="btn btn-ghost back" href="'+H('beranda')+'">Kembali ke daftar</a></div>'+
      (f ? '<div class="toast">'+ic('check')+'<span>'+esc(f)+'</span></div>' : '')+
      '<div class="dgrid"><div class="col">'+
        '<div class="card"><h3 class="h3">Data Pengajuan</h3>'+
        '<div class="pair"><div><span class="l">Pengaju</span><span>'+esc(s.pengaju)+'</span></div><div><span class="l">Kelas</span><span>'+esc(s.kelas)+'</span></div></div>'+
        '<div class="pair"><div><span class="l">Dosen pengampu</span><span>'+esc(s.dosen)+'</span></div><div><span class="l">Mata kuliah</span><span>'+esc(s.matkul)+'</span></div></div>'+
        '<div class="pair"><div><span class="l">Tanggal pinjam</span><span>'+esc(s.pinjam)+'</span></div><div><span class="l">Tanggal kembali</span><span>'+esc(s.kembali)+'</span></div></div>'+
        '<div class="pair"><div><span class="l">Keperluan</span><span>'+esc(s.keperluan)+'</span></div></div></div>'+
        '<div class="card"><h3 class="h3">Hasil validasi dosen</h3><div class="ok-line">'+ic('check')+'<span>'+esc(s.validasi)+'</span></div></div>'+
        '<div class="card"><h3 class="h3">Alat dan ketersediaan</h3><div class="ahead"><p>Alat</p><p>Jumlah diminta</p><p>Ketersediaan pada tanggal pinjam</p><p>Status</p></div>'+alatRows+'</div>'+
      '</div><div class="col r"><div class="card tl"><h3 class="h3">Linimasa status</h3>'+steps+'<p class="cap sec">Cabang: Ditolak · Dibatalkan</p>'+(st==='ditolak'?'<div>'+badge('ditolak')+'</div>':'')+'</div>'+
        '<p>'+approver+'</p>'+telat+decision+alasan+'</div></div>',
      after:function(root){
        var ok = $('[data-a=setujui]',root), no = $('[data-a=tolak]',root);
        if (ok) ok.addEventListener('click',function(){ s.status='disetujui'; s.oleh=cfg.user.name+', '+cfg.user.role; PTI.emit('decided',{by:K,id:s.id,status:'disetujui',oleh:s.oleh,kelas:s.kelas}); S.flash={id:id,text:'Pengajuan disetujui'}; PTI.go(H('detail/'+id)); });
        if (no) no.addEventListener('click',function(){
          PTI.reasonModal({title:'Tolak Pengajuan?', sub:s.id+' · '+s.pengaju, label:'Alasan penolakan (wajib)', placeholder:'Tulis alasan penolakan',
            help:'Jelaskan alasan agar pengaju dapat memperbaiki Pengajuan.', errMsg:cfg.errMsg, sample:cfg.sample, okLabel:'Tolak', okClass:'btn-red',
            onSubmit:function(v){ s.status='ditolak'; s.alasan=v; s.oleh=''; PTI.emit('decided',{by:K,id:s.id,status:'ditolak',alasan:v,oleh:cfg.user.name+', '+cfg.user.role,kelas:s.kelas}); S.flash={id:id,text:'Pengajuan ditolak'}; PTI.go(H('detail/'+id)); }});
        });
      }};
  }

  /* ---------- Inventaris ---------- */
  function inventaris(){
    var sub = cfg.label==='Kajur' ? 'Daftar alat Lab Teknologi Kota Cerdas. Halaman ini hanya untuk dilihat; perubahan data alat dilakukan Laboran.' : 'Daftar alat Lab Teknologi Kota Cerdas. Halaman ini hanya untuk dilihat; perubahan data alat dilakukan Laboran.';
    return {menu:'inventaris', html:
      PTI.pageHead(cfg.label+' / Inventaris','Inventaris',sub)+
      '<form class="card" id="f-inv" novalidate><div class="filters f-inv">'+
      '<div class="field"><label for="inv-q">Cari alat</label><div class="ctl"><input id="inv-q" type="text" placeholder="Cari nama alat atau ID" autocomplete="off"></div><span class="help"></span></div>'+
      '<div class="field"><span class="lb">Kategori</span><div class="dd" id="dd-kat" data-options=\'["Semua kategori","Mikrokontroler","Aksesori"]\'></div><span class="help"></span></div>'+
      '<div class="field"><span class="lb">Status</span><div class="dd" id="dd-stat" data-options=\'["Semua","Aktif","Nonaktif"]\'></div><span class="help"></span></div></div>'+
      '<div class="actions"><button type="submit" class="btn btn-primary" style="width:168px">Terapkan filter</button><button type="button" class="btn btn-out" style="width:128px" id="inv-reset">Atur ulang</button></div></form>'+
      '<div class="stack"><h2 class="h2">Daftar alat</h2><div class="thead g-inv"><p>ID</p><p>Nama alat</p><p>Kategori</p><p>Spesifikasi</p><p>Lokasi</p><p>Tahun pengadaan</p><p>Stok</p><p>Rusak</p><p>Status</p></div>'+
      '<div class="rows" id="inv-rows"></div><div class="pager" id="inv-pager"></div></div>',
      after:function(root){
        PTI.initDD(root);
        $('#inv-q',root).value = S.inv.q; PTI.dds['dd-kat'].set(S.inv.kat); PTI.dds['dd-stat'].set(S.inv.stat);
        function render(){
          var q=S.inv.q.trim().toLowerCase(), kat=PTI.dds['dd-kat'].opts[S.inv.kat], st=PTI.dds['dd-stat'].opts[S.inv.stat];
          var rows = ALAT.filter(function(a){ return (!q||a.nama.toLowerCase().indexOf(q)>-1||a.id.toLowerCase().indexOf(q)>-1)&&(S.inv.kat===0||a.kat===kat)&&(S.inv.stat===0||a.status===st); });
          var p = PTI.pageSlice(rows,S.inv.page); S.inv.page = p.page;
          $('#inv-rows',root).innerHTML = p.view.length ? p.view.map(function(a){
            return '<div class="trow g-inv"><p>'+a.id+'</p><p class="strong nm"><img class="fthumb" src="'+a.foto+'" alt="Foto '+esc(a.nama)+'">'+esc(a.nama)+'</p><p>'+esc(a.kat)+'</p><p>'+esc(a.spek)+'</p><p>'+esc(a.lok)+'</p><p>'+a.th+'</p><p>'+a.stok+'</p><p>'+a.rusak+'</p>'+
              '<div><span class="badge '+(a.status==='Aktif'?'b-setuju':'b-tolak')+' tight">'+ic(a.status==='Aktif'?'check':'close')+a.status+'</span></div></div>';
          }).join('') : PTI.empty('Tidak ada alat yang cocok dengan filter.');
          PTI.pager($('#inv-pager',root), rows.length, S.inv.page, function(pg){S.inv.page=pg;render()});
        }
        $('#f-inv',root).addEventListener('submit',function(e){ e.preventDefault(); S.inv={q:$('#inv-q',root).value,kat:PTI.dds['dd-kat'].i,stat:PTI.dds['dd-stat'].i,page:1}; render(); });
        $('#inv-reset',root).addEventListener('click',function(){ $('#inv-q',root).value=''; PTI.dds['dd-kat'].set(0); PTI.dds['dd-stat'].set(0); S.inv={q:'',kat:0,stat:0,page:1}; render(); });
        render();
      }};
  }

  /* ---------- Laporan ---------- */
  var INFO = [
    ['Jumlah Pengajuan','Jumlah semua Pengajuan pada periode dan filter yang dipilih, apa pun statusnya.'],
    ['Dipinjam','Pengajuan berstatus Dipinjam: alat sudah diambil dan belum dikembalikan.'],
    ['Keterlambatan','Pengajuan Dipinjam yang sudah lewat tanggal kembali dan alatnya belum dikembalikan.']
  ];
  var ICO = ['info','box','clock'];
  function infoModal(i){
    PTI.modal('<h3 class="h3">'+esc(INFO[i][0])+'</h3><p>'+esc(INFO[i][1])+'</p><div class="mact"><button class="btn btn-primary" style="width:100%" data-close>Mengerti</button></div>','modal-sm');
  }
  function kelasOpts(){
    var set = {}; CAT.forEach(function(c){ var k = c.sub && S.subs[c.sub] ? S.subs[c.sub].kelas : c.kelas; if (k) set[k]=1; });
    return ['Semua kelas'].concat(Object.keys(set).sort());
  }
  function laporan(){
    return {menu:'laporan', html:
      PTI.pageHead(cfg.label+' / Laporan','Laporan')+
      '<form class="card" id="f-lap" novalidate><div class="filters f-lap">'+PTI.dateHtml('df-dari','Dari tanggal')+PTI.dateHtml('df-sampai','Sampai tanggal')+
      '<div class="field"><span class="lb">Status</span><div class="dd" id="dd-lstat" data-options=\''+JSON.stringify(["Semua status","Disetujui","Dipinjam","Menunggu Persetujuan","Dikembalikan","Ditolak"])+'\'></div><span class="help"></span></div>'+
      '<div class="field"><span class="lb">Kelas</span><div class="dd" id="dd-kelas" data-options=\''+JSON.stringify(kelasOpts())+'\'></div><span class="help"></span></div></div>'+
      '<div class="actions"><button type="submit" class="btn btn-primary" style="width:168px">Terapkan filter</button><button type="button" class="btn btn-out" style="width:128px" id="lap-reset">Atur ulang</button></div></form>'+
      '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px">'+
      INFO.map(function(c,i){
        return '<div class="card" style="gap:8px"><div style="display:flex;gap:8px"><span class="strong" style="flex:1">'+c[0]+'</span><button type="button" class="info-btn" data-info="'+i+'" aria-label="Keterangan '+c[0]+'">'+ic(ICO[i])+'</button></div><p class="h1" id="lap-n'+i+'">0</p><p class="cap sec lap-periode"></p></div>';
      }).join('')+'</div>'+
      '<div class="stack"><h2 class="h2">Catatan Pengajuan</h2><p class="sec">Periode berdasarkan tanggal Pengajuan.</p>'+
      '<div class="rows"><div class="thead g-cat"><p>Kelas</p><p>Dosen</p><p>Mata kuliah</p><p>Tanggal</p><p>Status</p><p>Disetujui oleh</p><p>Terlambat</p></div><div class="rows" id="cat-rows"></div></div><div class="pager" id="cat-pager"></div></div>'+
      '<div style="display:flex;gap:16px;align-items:flex-start"><h2 class="h2" style="width:960px">Daftar keterlambatan</h2><span class="badge b-late">'+ic('clock')+'Terlambat</span></div>'+
      '<div style="background:var(--card);border-radius:16px;overflow:hidden"><div class="thead g-lat"><p>ID Pengajuan</p><p>Kelas</p><p>Alat</p><p>Jatuh tempo</p><p>Keterlambatan</p></div><div id="lat-rows"></div></div>',
      after:function(root){
        PTI.initDD(root);
        $$('[data-info]',root).forEach(function(b){ b.addEventListener('click',function(){ infoModal(+b.dataset.info); }); });
        var L = S.lap, dfDari = PTI.dateField('df-dari',L.dari), dfSampai = PTI.dateField('df-sampai',L.sampai);
        PTI.dds['dd-lstat'].set(L.stat); PTI.dds['dd-kelas'].set(L.kelas);
        function render(){
          var stOpt = ['','disetujui','dipinjam','menunggu','dikembalikan','ditolak'][L.stat], kelas = PTI.dds['dd-kelas'].opts[L.kelas];
          $$('.lap-periode',root).forEach(function(p){p.textContent = PTI.periode(L.dari,L.sampai)});
          var inR = function(d){return d>=L.dari && d<=L.sampai};
          var rows = CAT.map(function(c){
            var q = c.sub ? S.subs[c.sub] : null;
            var status = q ? q.status : c.status;
            var info = q ? {kelas:q.kelas,dosen:q.dosen,matkul:q.matkul,t1:q.pinjam,t2:q.kembali} : c;
            var oleh = (status==='menunggu'||status==='ditolak') ? 'Belum ada persetujuan' : 'Disetujui oleh '+((q&&q.oleh) || (cfg.user.name+', '+cfg.user.role));
            var telat = q && q.status==='dipinjam' && q.telat ? '◷ '+q.telatHari+' hari' : '—';
            return {c:c,info:info,status:status,oleh:oleh,telat:telat};
          }).filter(function(r){ return inR(r.c.ajuan)&&(!stOpt||r.status===stOpt)&&(L.kelas===0||r.info.kelas===kelas); })
            .sort(function(a,b){ return a.c.ajuan<b.c.ajuan ? 1 : a.c.ajuan>b.c.ajuan ? -1 : 0; });
          var late = lateKeys().filter(function(k){ var c=CAT.filter(function(x){return x.sub===k})[0]; return (!c||inR(c.ajuan))&&(L.kelas===0||S.subs[k].kelas===kelas); });
          $('#lap-n0',root).textContent = rows.length;
          $('#lap-n1',root).textContent = rows.filter(function(r){return r.status==='dipinjam'}).length;
          $('#lap-n2',root).textContent = late.length;
          var p = PTI.pageSlice(rows,L.page); L.page = p.page;
          $('#cat-rows',root).innerHTML = p.view.length ? p.view.map(function(r){ var c=r.c, i=r.info;
            return '<div class="trow g-cat"'+(c.sub?' data-href="'+H('detail/'+c.sub)+'"':'')+'><p>'+esc(i.kelas)+'</p><p>'+esc(i.dosen)+'</p><p>'+esc(i.matkul)+'</p><div><p>'+esc(i.t1)+'</p><p>'+esc(i.t2)+'</p></div><div>'+badge(r.status)+'</div><p>'+esc(r.oleh)+'</p><p>'+esc(r.telat)+'</p></div>';
          }).join('') : PTI.empty('Tidak ada catatan Pengajuan pada filter ini.');
          PTI.pager($('#cat-pager',root), rows.length, L.page, function(pg){L.page=pg;render()});
          $('#lat-rows',root).innerHTML = late.length ? late.map(function(k){ var q=S.subs[k];
            return '<div class="thead g-lat" data-href="'+H('detail/'+k)+'" style="background:var(--card);font-weight:400;cursor:pointer"><p>'+esc(q.id)+'</p><div><p>'+esc(q.pengaju)+'</p><p>Kelas '+esc(q.kelas)+'</p></div><p>'+esc(q.ringkas)+'</p><p>'+esc(q.jatuhTempo)+'</p><p style="color:var(--error)">◷ '+q.telatHari+' hari · Belum kembali</p></div>';
          }).join('') : '<div class="empty" style="border:0">Tidak ada keterlambatan pada filter ini.</div>';
        }
        $('#f-lap',root).addEventListener('submit',function(e){
          e.preventDefault();
          var a=dfDari.inp.value, b=dfSampai.inp.value, ok=true;
          [dfDari,dfSampai].forEach(function(d){ d.box.classList.remove('err'); PTI.setHelp(d.box,''); });
          if(!a){ dfDari.box.classList.add('err'); PTI.setHelp(dfDari.box,'Tanggal wajib diisi'); ok=false; }
          if(!b){ dfSampai.box.classList.add('err'); PTI.setHelp(dfSampai.box,'Tanggal wajib diisi'); ok=false; }
          if(ok && a>b){ dfSampai.box.classList.add('err'); PTI.setHelp(dfSampai.box,'Tanggal akhir tidak boleh sebelum tanggal awal'); ok=false; }
          if(!ok) return;
          L.dari=a; L.sampai=b; L.stat=PTI.dds['dd-lstat'].i; L.kelas=PTI.dds['dd-kelas'].i; L.page=1; render();
        });
        $('#lap-reset',root).addEventListener('click',function(){
          dfDari.inp.value=DEF_DARI; dfSampai.inp.value=DEF_SAMPAI;
          [dfDari,dfSampai].forEach(function(d){ d.lbl.textContent=PTI.fmt(d.inp.value); d.box.classList.remove('err'); PTI.setHelp(d.box,''); });
          PTI.dds['dd-lstat'].set(0); PTI.dds['dd-kelas'].set(0);
          L.dari=DEF_DARI; L.sampai=DEF_SAMPAI; L.stat=0; L.kelas=0; L.page=1; render();
        });
        render();
      }};
  }

  /* ---------- Notifikasi ---------- */
  function notifikasi(){
    return {menu:'pengajuan', page:'notifikasi', html:
      '<h1 class="h1">Notifikasi</h1><p class="sec">Pengajuan yang menunggu persetujuan '+cfg.label+'.</p>'+
      S.notif.map(function(n,i){ return '<div class="card notif" style="gap:8px">'+(n.n?'<p class="new">Baru</p>':'')+'<p class="strong">'+esc(n.t)+'</p><p class="cap sec">'+esc(n.time)+(n.n?'':' · Sudah dibaca')+'</p><button class="btn btn-ghost btn-lg" data-n="'+i+'">Buka detail</button></div>'; }).join(''),
      after:function(root){ $$('[data-n]',root).forEach(function(b){ b.addEventListener('click',function(){ var n=S.notif[+b.dataset.n]; n.n=false; sync(); PTI.go(H('detail/'+n.k)); }); }); }};
  }

  PTI.register(K,{
    label:cfg.label, user:cfg.user, layout:'center', brandSplit:true, bell:unread(), bellRoute:'notifikasi', home:'beranda',
    menu:[{key:'pengajuan',label:'Pengajuan masuk',route:'beranda',w:140},{key:'inventaris',label:'Inventaris',route:'inventaris',w:88},{key:'laporan',label:'Laporan',route:'laporan',w:72}],
    routes:{beranda:wrap(beranda), detail:wrap(detail), inventaris:wrap(inventaris), laporan:wrap(laporan), notifikasi:wrap(notifikasi)}
  });
}

make('kajur',{
  label:'Kajur', user:{ini:'KC',name:'Kajur contoh',role:'Kajur'},
  sample:'Jadwal alat bentrok dengan praktikum lain.', errMsg:'Alasan penolakan wajib diisi'
});
make('sekjur',{
  label:'Sekjur', user:{ini:'SC',name:'Sekjur contoh',role:'Sekjur'},
  sample:'Tanggal penggunaan belum sesuai jadwal praktikum. Perbaiki tanggal Pengajuan.', errMsg:'Lengkapi isian ini sebelum melanjutkan.',
  over:{
    '001':{keperluan:'Praktikum mikrokontroler'},
    '002':{pinjam:'Senin, 30 Nov 2026', kembali:'Rabu, 2 Des 2026', ringkas:'Arduino Uno R3 x 2, +2 alat', keperluan:'Praktikum mikrokontroler'},
    '003':{pengaju:'Ketua Kelas 25C (contoh)', kelas:'25C', ringkas:'Arduino Uno R3 x 1 dan Kabel jumper x 2', keperluan:'Praktikum mikrokontroler',
           alat:[{n:'Arduino Uno R3',q:1,a:'Sedang dipinjam'},{n:'Kabel jumper',q:2,a:'Sedang dipinjam'}]}
  }
});
})();
