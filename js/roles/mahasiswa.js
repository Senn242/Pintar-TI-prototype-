/* ============ MAHASISWA (Ketua Kelas) ============ */
(function(){
'use strict';
var $ = PTI.$, $$ = PTI.$$, esc = PTI.esc, ic = PTI.ic, badge = PTI.badge;
var H = function(r){return '#mahasiswa/'+r};
var TODAY = '2026-11-30';
var LOK = 'Lab Teknologi Kota Cerdas';
var KAT = [
  {id:'ARD-001',nama:'Arduino Uno R3',kat:'Mikrokontroler',total:30,ada:24,foto:'assets/alat.png'},
  {id:'BRD-001',nama:'Breadboard 830 titik',kat:'Aksesori',total:10,ada:1,foto:'assets/breadboard.png'},
  {id:'JMP-001',nama:'Kabel jumper',kat:'Aksesori',total:50,ada:40,foto:'assets/kabel-jumper.png'}
];
var DOSEN = ['Dosen contoh (D-01)','Dosen contoh (D-02)'];
var MK = ['Mikrokontroler','Internet of Things'];
var DB = {};
var MON = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];

function per(a,b){ var x=a.split('-'), y=b.split('-');
  return x[1]===y[1] ? (+x[2]===+y[2] ? +x[2] : +x[2]+'–'+(+y[2]))+' '+MON[+x[1]-1]+' '+x[0] : (+x[2])+' '+MON[+x[1]-1]+'–'+(+y[2])+' '+MON[+y[1]-1]+' '+y[0]; }
function weekday(iso){ var d=new Date(iso+'T00:00:00').getDay(); return d>=1 && d<=5; }
function alatText(s){ return s.alat.map(function(a){return a[0]+' × '+a[1]}).join(' · '); }
function seed(k){
  if (k!=='25A') return {subs:{},order:[],next:1,notif:[]};
  var m = function(id,alat,st,s,e,extra){ var o={id:'P-2026-25A-'+id,alat:alat,start:s,end:e,dosen:'Dosen contoh (D-01)',matkul:'Mikrokontroler',keperluan:'Praktikum Mikrokontroler sesuai jadwal kelas 25A',status:st,alasan:'',catatan:''}; for (var f in extra) o[f]=extra[f]; return o; };
  var subs = {
    '001':m('001',[['Arduino Uno R3',2]],'menunggu_validasi','2026-11-30','2026-12-02'),
    '002':m('002',[['Arduino Uno R3',1]],'disetujui','2026-11-30','2026-12-02'),
    '003':m('003',[['Kabel jumper',2]],'dipinjam','2026-11-30','2026-12-02'),
    '007':m('007',[['Arduino Uno R3',1]],'dikembalikan','2026-11-23','2026-11-25',{catatan:'Kondisi baik'}),
    '008':m('008',[['Breadboard 830 titik',1]],'ditolak','2026-11-23','2026-11-25',{alasan:'Praktikum tidak terjadwal. Pilih jadwal lain.',catatan:'Praktikum tidak terjadwal. Pilih jadwal lain.'}),
    '009':m('009',[['Kabel jumper',2]],'dibatalkan','2026-11-23','2026-11-25',{catatan:'Dibatalkan oleh pengaju'})
  };
  return {subs:subs,order:['001','002','003','007','008','009'],next:10,notif:[
    {k:'002',t:'Pengajuan disetujui',m:'P-2026-25A-002 · Disetujui oleh Kajur contoh.',time:'Baru · 30 November 2026',n:true},
    {k:'001',t:'Pengajuan belum disetujui, hubungi Laboran',m:'P-2026-25A-001 · Pengajuan Anda belum disetujui. Hubungi Laboran untuk persetujuan cadangan.',time:'Baru · 30 November 2026',n:true},
    {k:'003',t:'Jatuh tempo pengembalian besok',m:'P-2026-25A-003 · Kembalikan alat pada 2 Desember 2026.',time:'Baru · 1 Desember 2026',n:true}]};
}
function me(){ return PTI.user || {kelas:'25A',name:'Ketua Kelas 25A (contoh)',email:'kelas25a@mhs.uin-antasari.ac.id'}; }
function db(){ var k=me().kelas||'25A'; return DB[k] || (DB[k]=seed(k)); }
function active(){ var d=db(); return d.order.filter(function(k){return ['menunggu_validasi','menunggu','disetujui','dipinjam'].indexOf(d.subs[k].status)>-1}); }
function done(){ var d=db(); return d.order.filter(function(k){return ['dikembalikan','ditolak','dibatalkan'].indexOf(d.subs[k].status)>-1}); }
function findSub(id){ for (var k in DB){ var d=DB[k]; for (var s in d.subs){ if (d.subs[s].id===id) return {d:d,key:s,s:d.subs[s]}; } } return null; }
function pushN(f,t,m){ f.d.notif.unshift({k:f.key,t:t,m:m,time:'Baru · '+PTI.nowStr(),n:true}); }
PTI.on('validated',function(x){ var f=findSub(x.id); if(!f||f.s.status!=='menunggu_validasi') return; f.s.status='menunggu'; pushN(f,'Pengajuan divalidasi dosen',x.id+' · Divalidasi oleh '+x.dosen+'. Menunggu persetujuan Kajur atau Sekjur.'); });
PTI.on('rejected-dosen',function(x){ var f=findSub(x.id); if(!f||f.s.status!=='menunggu_validasi') return; f.s.status='ditolak'; f.s.alasan=x.alasan||''; f.s.catatan=x.alasan||''; pushN(f,'Pengajuan ditolak dosen',x.id+' · '+(x.alasan||'Pengajuan ditandai tidak valid.')); });
PTI.on('decided',function(x){ var f=findSub(x.id); if(!f) return; f.s.status=x.status; f.s.alasan=x.alasan||''; if(x.status==='ditolak') f.s.catatan=x.alasan||'';
  pushN(f,x.status==='disetujui'?'Pengajuan disetujui':'Pengajuan ditolak',x.id+' · '+(x.status==='disetujui'?'Disetujui oleh '+x.oleh+'.':'Ditolak oleh '+x.oleh+'. '+(x.alasan||''))); });
PTI.on('lab',function(x){ var f=findSub(x.id); if(!f) return; f.s.status=x.status; pushN(f,x.status==='dipinjam'?'Alat sudah diambil':'Alat sudah dikembalikan',x.id+' · '+(x.status==='dipinjam'?'Alat tercatat dipinjam.':'Pengembalian alat tercatat oleh Laboran.')); });
function unread(){ return db().notif.filter(function(n){return n.n}).length; }
function wrap(fn){ return function(){ PTI.setBell(unread()); return fn.apply(null,arguments); }; }
function kelasLabel(){ return 'Kelas '+me().kelas; }
function head(h1,sub){ return '<div class="title-block"><h1 class="h1">'+esc(h1)+'</h1>'+(sub?'<p class="sec">'+esc(sub)+'</p>':'')+'</div>'; }
var HEAD_LIST = '<div class="thead g-mhs"><p>Nomor</p><p>Alat</p><p>Periode</p><p>Status</p><p>Aksi</p></div>';

/* ---------- Beranda ---------- */
function beranda(){
  var d=db(), cnt=function(s){return d.order.filter(function(k){return d.subs[k].status===s}).length};
  var act=active(), last=act.length?d.subs[act[act.length>1?0:0]]:null, lastKey=act[0];
  var kartu = [['menunggu_validasi'],['disetujui'],['dipinjam']].map(function(s){
    return '<a class="card" href="'+H('pengajuan')+'" style="flex:1;gap:16px;padding:24px;text-decoration:none;color:inherit"><p class="h2">'+cnt(s[0])+'</p><div>'+badge(s[0])+'</div></a>'; }).join('');
  return {menu:'', page:'beranda', html:
    head('Beranda Mahasiswa')+'<p style="font-size:16px;line-height:24px">Selamat datang, '+esc(me().name.replace(/ \(contoh\)$/,''))+'</p><p class="sec">Kelola Pengajuan alat praktikum kelas Anda di satu tempat.</p>'+
    '<div style="display:flex;gap:24px">'+kartu+'</div>'+
    '<div class="card" style="gap:16px;padding:24px"><h2 class="h2">Siapkan praktikum berikutnya</h2><p class="sec">Cari Arduino Uno R3, Breadboard 830 titik, dan Kabel jumper.</p><a class="btn btn-primary" style="width:100%" href="'+H('katalog')+'">Buka katalog</a></div>'+
    '<div class="card" style="gap:16px;padding:24px">'+(last?'<h3 class="h3">'+esc(last.id)+'</h3><div>'+badge(last.status)+'</div><div><p>'+per(last.start,last.end)+'</p><p>'+esc(alatText(last))+'</p></div><a class="btn btn-out" style="width:100%" href="'+H('pengajuan')+'">Lihat Pengajuan saya</a>':'<h3 class="h3">Belum ada Pengajuan aktif</h3><p class="sec">Pengajuan yang Anda kirim akan tampil di sini.</p><a class="btn btn-out" style="width:100%" href="'+H('pengajuan')+'">Lihat Pengajuan saya</a>')+'</div>'};
}

/* ---------- Katalog ---------- */
function byName(n){ return KAT.filter(function(a){return a.nama===n})[0]; }
function thumb(a){ return a ? '<span class="thumb"><img src="'+a.foto+'" alt="Foto '+esc(a.nama)+'"></span>' : ''; }
function foto(a,cls){ return '<div class="foto '+(cls||'')+'"><span>Foto '+esc(a.nama)+'</span><img src="'+a.foto+'" alt="Foto '+esc(a.nama)+'"></div>'; }
function stokBadge(a){
  if (a.ada===0) return '<span class="badge b-tolak tight">'+ic('close')+'Habis</span>';
  if (a.ada/a.total<=0.2) return '<span class="badge b-menunggu tight">! Terbatas</span>';
  return '<span class="badge b-setuju tight">'+ic('check')+'Tersedia</span>';
}
function katalog(){
  return {menu:'katalog', page:'katalog', html:
    head('Katalog alat','Pilih alat praktikum untuk kelas Anda.')+
    '<div class="card"><div class="field"><label class="lb" for="kat-q">Cari alat</label><div class="ctl"><input id="kat-q" type="text" placeholder="Nama atau kode alat" autocomplete="off"></div><span class="help">Ketik untuk menyaring katalog.</span></div></div>'+
    '<div class="cat-grid" id="kat-grid"></div>',
    after:function(root){
      function render(){
        var q=$('#kat-q',root).value.trim().toLowerCase();
        var rows=KAT.filter(function(a){return !q||a.nama.toLowerCase().indexOf(q)>-1||a.id.toLowerCase().indexOf(q)>-1});
        $('#kat-grid',root).innerHTML = rows.length ? rows.map(function(a){
          return '<div class="card" style="gap:12px"><a href="'+H('alat/'+a.id)+'" aria-label="Detail '+esc(a.nama)+'">'+foto(a,'sm')+'</a><div>'+stokBadge(a)+'</div><a class="h3" href="'+H('alat/'+a.id)+'" style="text-decoration:none;color:inherit">'+esc(a.nama)+'</a><p class="sec">'+a.id+'</p><p>'+a.ada+' tersedia dari '+a.total+'</p>'+
            '<a class="btn btn-primary'+(a.ada?'':' off')+'" href="'+(a.ada?H('form/'+a.id):'#mahasiswa/katalog')+'"'+(a.ada?'':' aria-disabled="true"')+'>Ajukan peminjaman</a></div>'; }).join('') : '<div style="grid-column:1/-1">'+PTI.empty('Tidak ada alat yang cocok dengan pencarian.')+'</div>';
      }
      $('#kat-q',root).addEventListener('input',render); render();
    }};
}
function detailAlat(id){
  var a=KAT.filter(function(x){return x.id===id})[0]; if(!a){ PTI.go(H('katalog')); return null; }
  return {menu:'katalog', page:'alat', html:
    '<div class="title-block"><p class="sec">Mahasiswa / Katalog / Detail alat</p><h1 class="h1">Detail alat</h1><a class="btn btn-ghost back" style="width:200px" href="'+H('katalog')+'">Kembali ke katalog</a></div>'+
    '<div style="display:flex;gap:24px;align-items:flex-start"><div class="card foto-alat" style="width:480px;padding:0;overflow:hidden">'+foto(a,'lg')+'</div>'+
    '<div class="card" style="flex:1;gap:12px"><h2 class="h2">'+esc(a.nama)+'</h2><p class="sec">'+a.id+' · '+esc(a.kat)+'</p><div class="ok-line">'+ic('check')+'<span>Kondisi baik</span></div><p>'+a.ada+' tersedia dari '+a.total+'</p><p>Lokasi: '+LOK+'</p><p class="sec">Pengambilan hanya Senin sampai Jumat</p>'+
    (a.ada?'<div class="ok-line">'+ic('check')+'<span>'+a.ada+' unit tersedia pada tanggal pilihan</span></div><a class="btn btn-primary" href="'+H('form/'+a.id)+'">Ajukan peminjaman</a>':'<div class="alert" style="background:var(--st-tolak-bg);color:var(--st-tolak-tx)">'+ic('info')+'<div><span class="m">Stok alat ini sedang habis.</span></div></div>')+'</div></div>'};
}

/* ---------- Form Pengajuan ---------- */
function form(pre){
  var idx = KAT.map(function(a){return a.id}).indexOf(pre);
  var st = {rows:[{ai: idx>-1?idx+1:0, q:1}]};
  var ALAT_OPT = ['Pilih alat'].concat(KAT.map(function(a){return a.nama}));
  var late = db().order.some(function(k){var s=db().subs[k]; return s.status==='dipinjam' && s.end<TODAY;});
  return {menu:'katalog', page:'form', html:
    '<h1 class="h1">Form Pengajuan</h1>'+
    (late?'<div class="alert" style="background:var(--st-tolak-bg);color:var(--st-tolak-tx)">'+ic('info')+'<div><span class="t">Ada peminjaman terlambat</span><span class="m">Kembalikan alat yang terlambat sebelum mengajukan peminjaman baru.</span></div></div>':'')+
    '<div class="card" style="gap:12px;padding:16px"><h3 class="h3">Pengaju dan kelas</h3><p class="cap sec">Otomatis dari akun · Baca saja</p><div style="display:flex;gap:16px">'+
      [['Nama',me().name],['Email kampus',me().email],['Kelas',me().kelas]].map(function(r){return '<div style="flex:1"><p class="cap sec">'+r[0]+'</p><p>'+esc(r[1])+'</p></div>'}).join('')+'</div></div>'+
    '<div style="display:flex;gap:24px;align-items:flex-start"><form class="card" id="f-pg" novalidate style="flex:1;gap:16px;padding:24px"><h3 class="h3">Rincian Pengajuan</h3>'+
    '<div class="field"><span class="lb">Dosen pengampu *</span><div class="dd" id="dd-dosen" data-options="'+esc(JSON.stringify(['Pilih dosen'].concat(DOSEN)))+'"></div><span class="help" id="h-dosen">Wajib dipilih</span></div>'+
    '<div class="field"><span class="lb">Mata kuliah *</span><div class="dd" id="dd-mk" data-options="'+esc(JSON.stringify(['Pilih mata kuliah'].concat(MK)))+'"></div><span class="help" id="h-mk">Pilihan: Mikrokontroler / Internet of Things</span></div>'+
    '<div class="card" style="gap:12px;padding:16px"><p class="strong">Alat dan jumlah *</p><div id="rows"></div><button type="button" class="btn btn-out" id="add-row" style="width:100%">Tambah alat</button><span class="help" id="h-rows"></span></div>'+
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">'+PTI.dateHtml('df-dari','Tanggal pinjam *')+PTI.dateHtml('df-sampai','Tanggal kembali *')+'</div>'+
    '<div class="field"><label class="lb" for="perlu">Keperluan *</label><div class="ctl tarea" id="c-perlu"><textarea id="perlu" placeholder="Contoh: Praktikum Mikrokontroler sesuai jadwal kelas"></textarea></div><span class="help" id="h-perlu">Jelaskan penggunaan alat</span></div></form>'+
    '<aside class="card" style="width:352px;gap:16px;padding:24px"><h3 class="h3">Sebelum melanjutkan</h3><div class="sec"><p>1. Lengkapi data wajib</p><p>2. Pilih hari kerja</p><p>3. Pastikan tidak ada pinjaman terlambat</p><p>4. Periksa ketersediaan alat</p></div><p class="sec">Dosen memvalidasi praktikum. Kajur atau Sekjur memberikan persetujuan.</p><p>Pengajuan baru berstatus Menunggu Validasi Dosen.</p></aside></div>'+
    '<div class="actions"><button class="btn btn-primary" style="width:240px" type="submit" form="f-pg">Kirim Pengajuan</button><a class="btn btn-out" style="width:144px" href="'+H('beranda')+'">Batal</a></div>',
    after:function(root){
      PTI.initDD(root);
      var dosen=PTI.dds['dd-dosen'], mk=PTI.dds['dd-mk'];
      var dDari=PTI.dateField('df-dari',''), dSampai=PTI.dateField('df-sampai','');
      var HELP = {dari:'Pengambilan hanya Senin sampai Jumat', sampai:'Setelah tanggal pinjam · Senin sampai Jumat'};
      [['dari',dDari],['sampai',dSampai]].forEach(function(p){ var h=p[1].box.parentNode.querySelector('.help'); h.textContent=HELP[p[0]];
        p[1].inp.addEventListener('input',function(){ h.textContent=HELP[p[0]]; h.classList.remove('err'); }); });
      function setHelp(el,msg,dflt){ el.textContent = msg||dflt||''; el.classList.toggle('err',!!msg); }
      function ddErr(dd,hid,msg,dflt){ $('.ctl',dd.el).classList.toggle('err',!!msg); setHelp($('#'+hid,root),msg,dflt); }
      dosen.onchange=function(){ ddErr(dosen,'h-dosen','','Wajib dipilih'); };
      mk.onchange=function(){ ddErr(mk,'h-mk','','Pilihan: Mikrokontroler / Internet of Things'); };
      $('#perlu',root).addEventListener('input',function(){ $('#c-perlu',root).classList.remove('err'); setHelp($('#h-perlu',root),'','Jelaskan penggunaan alat'); });
      function drawRows(){
        $('#rows',root).innerHTML = st.rows.map(function(r,i){
          return '<div style="display:flex;gap:8px;align-items:flex-start;margin-bottom:12px"><div class="thumb-slot" id="th'+i+'">'+(r.ai?thumb(KAT[r.ai-1]):'<span class="thumb empty"></span>')+'</div><div class="field" style="flex:1"><span class="lb">Alat</span><div class="dd" id="dd-al'+i+'" data-index="'+r.ai+'" data-options="'+esc(JSON.stringify(ALAT_OPT))+'"></div><span class="help" id="h-al'+i+'">'+(r.err?esc(r.err):'Pilih alat dari katalog')+'</span></div>'+
            '<div class="field" style="width:176px"><span class="lb">Jumlah</span><div class="ctl" style="padding:0 8px;justify-content:space-between"><button type="button" class="btn btn-ghost" style="width:44px;min-height:44px" data-r="'+i+'" data-d="-1" aria-label="Kurangi jumlah">−</button><span class="tabnum" style="flex:0 0 auto">'+r.q+'</span><button type="button" class="btn btn-ghost" style="width:44px;min-height:44px" data-r="'+i+'" data-d="1" aria-label="Tambah jumlah">+</button></div><span class="help">&nbsp;</span></div>'+
            '<button type="button" class="btn btn-ghost" style="width:80px;margin-top:28px" data-del="'+i+'">Hapus</button></div>'; }).join('');
        PTI.initDD($('#rows',root));
        st.rows.forEach(function(r,i){ var dd=PTI.dds['dd-al'+i]; if(r.err){ $('.ctl',dd.el).classList.add('err'); $('#h-al'+i,root).classList.add('err'); }
          dd.onchange=function(k){ r.ai=k; r.err=''; $('#th'+i,root).innerHTML = k ? thumb(KAT[k-1]) : '<span class="thumb empty"></span>'; $('.ctl',dd.el).classList.remove('err'); setHelp($('#h-al'+i,root),'','Pilih alat dari katalog'); }; });
      }
      $('#rows',root).addEventListener('click',function(e){
        var b=e.target.closest('[data-r],[data-del]'); if(!b) return;
        if(b.dataset.del!==undefined){ if(st.rows.length>1){ st.rows.splice(+b.dataset.del,1); drawRows(); } else PTI.notice('Pengajuan minimal memuat satu alat','err'); return; }
        var r=st.rows[+b.dataset.r]; r.q=Math.max(1,r.q+(+b.dataset.d)); r.err=''; drawRows();
      });
      $('#add-row',root).addEventListener('click',function(){ st.rows.push({ai:0,q:1}); drawRows(); });
      drawRows();
      $('#f-pg',root).addEventListener('submit',function(e){
        e.preventDefault(); var ok=true;
        if(!dosen.i){ ddErr(dosen,'h-dosen','Dosen pengampu wajib dipilih'); ok=false; }
        if(!mk.i){ ddErr(mk,'h-mk','Mata kuliah wajib dipilih'); ok=false; }
        var seen={}; st.rows.forEach(function(r){ r.err='';
          if(!r.ai) r.err='Alat wajib dipilih';
          else { var a=KAT[r.ai-1]; if(seen[a.id]) r.err='Alat sudah dipilih di baris lain'; else if(!a.ada) r.err='Stok '+a.nama+' habis'; else if(r.q>a.ada) r.err='Maksimal '+a.ada+' unit tersedia'; seen[a.id]=1; }
          if(r.err) ok=false; });
        drawRows();
        var a=dDari.inp.value, b=dSampai.inp.value, hd=dDari.box.parentNode.querySelector('.help'), hs=dSampai.box.parentNode.querySelector('.help');
        function dErr(d,h,msg){ d.box.classList.add('err'); setHelp(h,msg); ok=false; }
        if(!a) dErr(dDari,hd,'Tanggal pinjam wajib diisi'); else if(a<TODAY) dErr(dDari,hd,'Tanggal pinjam tidak boleh sebelum hari ini'); else if(!weekday(a)) dErr(dDari,hd,'Pengambilan hanya Senin sampai Jumat');
        if(!b) dErr(dSampai,hs,'Tanggal kembali wajib diisi'); else if(a && b<=a) dErr(dSampai,hs,'Tanggal kembali harus setelah tanggal pinjam'); else if(!weekday(b)) dErr(dSampai,hs,'Pengembalian hanya Senin sampai Jumat');
        var perlu=$('#perlu',root).value.trim();
        if(!perlu){ $('#c-perlu',root).classList.add('err'); setHelp($('#h-perlu',root),'Keperluan wajib diisi'); ok=false; }
        if(late){ PTI.notice('Tidak dapat mengirim: ada peminjaman terlambat','err'); ok=false; }
        if(!ok) return;
        var alat=st.rows.map(function(r){return [KAT[r.ai-1].nama,r.q]});
        confirmKirim({dosen:DOSEN[dosen.i-1],matkul:MK[mk.i-1],alat:alat,start:a,end:b,keperluan:perlu});
      });
    }};
}
function alatList(alat){ return '<div class="alat-list">'+alat.map(function(a){return '<div class="alat-item">'+thumb(byName(a[0]))+'<span>'+esc(a[0])+' × '+a[1]+'</span></div>'}).join('')+'</div>'; }
function confirmKirim(p){
  var box=PTI.modal('<div class="hd"><h3 class="h3">Konfirmasi sebelum kirim</h3><button class="x" data-close aria-label="Tutup">×</button></div>'+
    '<p class="strong">'+esc(me().name)+' · '+kelasLabel()+'</p><p class="sec">'+esc(me().email)+'</p><p>Dosen pengampu: '+esc(p.dosen)+'</p>'+alatList(p.alat)+'<p>'+esc(per(p.start,p.end))+'</p><p>Keperluan: '+esc(p.keperluan)+'</p>'+
    '<p class="sec">Pengajuan diteruskan ke dosen pengampu untuk divalidasi.</p><div class="mact"><button class="btn btn-out" data-close>Periksa lagi</button><button class="btn btn-primary" id="kirim-ok">Kirim Pengajuan</button></div>','modal-sm');
  $('#kirim-ok',box).addEventListener('click',function(){
    var d=db(), key=('00'+d.next).slice(-3); d.next++;
    d.subs[key]={id:'P-2026-'+me().kelas+'-'+key,alat:p.alat,start:p.start,end:p.end,dosen:p.dosen,matkul:p.matkul,keperluan:p.keperluan,status:'menunggu_validasi',alasan:'',catatan:''};
    d.order.unshift(key);
    PTI.emit('submitted',{id:d.subs[key].id,key:key,pengaju:me().name,kelas:me().kelas,email:me().email,dosen:p.dosen,matkul:p.matkul,start:p.start,end:p.end,alat:p.alat,keperluan:p.keperluan,time:PTI.nowStr()});
    PTI.closeAll(); PTI.go(H('terkirim/'+key));
  });
}
function terkirim(key){
  var s=db().subs[key]; if(!s){ PTI.go(H('pengajuan')); return null; }
  return {menu:'pengajuan', page:'terkirim', html:
    head('Pengajuan terkirim')+'<div class="card" style="gap:12px"><div class="ok-line">'+ic('check')+'<span>Pengajuan terkirim</span></div><p class="h3">Nomor Pengajuan: '+esc(s.id)+'</p><div>'+badge(s.status)+'</div>'+
    '<p>Pengajuan Anda diteruskan ke dosen pengampu untuk divalidasi. Pantau prosesnya di halaman Pengajuan saya.</p>'+alatList(s.alat)+
    '<div class="actions"><a class="btn btn-primary" style="width:240px" href="'+H('detail/'+key)+'">Lihat Pengajuan saya</a><a class="btn btn-out" style="width:200px" href="'+H('beranda')+'">Kembali ke beranda</a></div></div>'};
}

/* ---------- Pengajuan saya, detail, riwayat ---------- */
function pengajuan(){
  var d=db(), rows=active();
  return {menu:'pengajuan', page:'pengajuan', html:
    head('Pengajuan saya','Pengajuan aktif untuk kelas '+me().kelas+' · '+me().name)+
    '<div class="stack">'+HEAD_LIST+'<div class="rows">'+(rows.length?rows.map(function(k){var s=d.subs[k];
      return '<div class="trow g-mhs" data-href="'+H('detail/'+k)+'"><p class="strong">'+esc(s.id)+'</p><p>'+esc(alatText(s))+'</p><p>'+per(s.start,s.end)+'</p><div>'+badge(s.status)+'</div><div><a class="btn btn-ghost" href="'+H('detail/'+k)+'">Lihat detail</a></div></div>'; }).join(''):PTI.empty('Belum ada Pengajuan aktif.'))+'</div></div>'+
    '<div class="actions"><a class="btn btn-primary" style="width:240px" href="'+H('form')+'">Ajukan peminjaman</a><a class="btn btn-out" style="width:200px" href="'+H('riwayat')+'">Lihat riwayat</a></div>'};
}
var FLASH=null;
function detail(key){
  var d=db(), s=d.subs[key]; if(!s){ PTI.go(H('pengajuan')); return null; }
  var fl=FLASH&&FLASH===key; FLASH=null;
  var steps=['Menunggu Validasi Dosen','Menunggu Persetujuan','Disetujui','Dipinjam','Dikembalikan'];
  var cur={menunggu_validasi:0,menunggu:1,disetujui:2,dipinjam:3,dikembalikan:4}[s.status];
  var tl;
  if (cur!==undefined) tl = steps.map(function(t,i){ var now=i===cur, ok=i<cur||(now&&i>0&&s.status!=='menunggu_validasi'&&i<4)||(now&&i===4); return '<div class="step'+(now?' cur':'')+'">'+ic(ok?'check':'clock')+(now?'Saat ini · ':'')+esc(t)+'</div>'; }).join('');
  else tl = steps.map(function(t,i){ return '<div class="step">'+ic(i===0&&s.status==='ditolak'?'check':'clock')+esc(t)+'</div>'; }).join('')+'<div style="margin-top:8px">'+badge(s.status)+'</div>';
  var bisaBatal = s.status==='menunggu_validasi'||s.status==='menunggu';
  var note='';
  if (s.status==='disetujui') note='<div class="alert">'+ic('info')+'<div><span class="m">Ambil alat di '+LOK+' pada '+per(s.start,s.start)+'. Pengambilan hanya Senin sampai Jumat.</span></div></div>';
  if (s.status==='dipinjam') note='<div class="alert">'+ic('info')+'<div><span class="m">Kembalikan alat pada '+per(s.end,s.end)+'.</span></div></div>';
  if (s.status==='ditolak') note='<div class="ditolak-card"><h3 class="h3">Alasan penolakan</h3><p>'+esc(s.alasan||'—')+'</p></div>';
  return {menu:'pengajuan', page:'detail', html:
    '<div class="title-block"><p class="sec">Mahasiswa / Detail Pengajuan</p><h1 class="h1">Detail Pengajuan</h1><a class="btn btn-ghost back" style="width:200px" href="'+H(done().indexOf(key)>-1?'riwayat':'pengajuan')+'">Kembali ke daftar</a></div>'+
    (fl?'<div class="toast">'+ic('check')+'<span>Pengajuan dibatalkan</span></div>':'')+
    '<div style="display:flex;gap:24px;align-items:flex-start"><div class="card" style="flex:1;gap:12px"><div class="row-between"><h2 class="h2">'+esc(s.id)+'</h2>'+badge(s.status)+'</div>'+
    '<p>Dosen pengampu: '+esc(s.dosen)+' · '+esc(s.matkul)+'</p><p>'+per(s.start,s.end)+'</p>'+alatList(s.alat)+'<p>Keperluan: '+esc(s.keperluan)+'</p>'+note+
    (bisaBatal?'<div class="actions"><button class="btn btn-danger" style="width:240px" id="batal">Batalkan Pengajuan</button></div>':'')+'</div>'+
    '<div class="card tl" style="width:384px"><h3 class="h3">Linimasa status</h3>'+tl+'<p class="cap sec">Cabang: Ditolak · Dibatalkan</p></div></div>',
    after:function(root){
      var b=$('#batal',root); if(!b) return;
      b.addEventListener('click',function(){
        var box=PTI.modal('<h3 class="h3">Batalkan Pengajuan?</h3><p>'+esc(s.id)+' akan berstatus Dibatalkan. Tindakan ini tidak dapat dibatalkan.</p><div class="mact"><button class="btn btn-out" data-close>Tidak</button><button class="btn btn-danger" id="bt-ok">Batalkan Pengajuan</button></div>','modal-sm');
        $('#bt-ok',box).addEventListener('click',function(){ s.status='dibatalkan'; s.catatan='Dibatalkan oleh pengaju'; FLASH=key; PTI.closeAll(); PTI.go(H('detail/'+key)); });
      });
    }};
}
function riwayat(){
  var d=db(), rows=done();
  return {menu:'riwayat', page:'riwayat', html:
    head('Riwayat','Pengajuan selesai untuk kelas '+me().kelas+' · '+me().name)+'<p class="sec">Status riwayat: Dikembalikan, Ditolak, Dibatalkan.</p>'+
    '<div class="stack"><div class="thead g-mhs"><p>Nomor</p><p>Alat</p><p>Periode</p><p>Status</p><p>Catatan</p></div><div class="rows">'+(rows.length?rows.map(function(k){var s=d.subs[k];
      return '<div class="trow g-mhs" data-href="'+H('detail/'+k)+'"><p class="strong">'+esc(s.id)+'</p><p>'+esc(alatText(s))+'</p><p>'+per(s.start,s.end)+'</p><div>'+badge(s.status)+'</div><p>'+esc(s.catatan||'—')+'</p></div>'; }).join(''):PTI.empty('Belum ada riwayat Pengajuan.'))+'</div></div>'+
    '<p class="sec cap">Menampilkan '+rows.length+' Pengajuan selesai · Data contoh</p>'};
}

/* ---------- Notifikasi ---------- */
function notifikasi(){
  var d=db();
  return {menu:'', page:'notifikasi', html:
    '<h1 class="h1">Notifikasi</h1>'+(d.notif.length?d.notif.map(function(n,i){
      return '<div class="card notif" style="gap:8px">'+(n.n?'<p class="new">Baru</p>':'')+'<p class="strong">'+esc(n.t)+'</p><p>'+esc(n.m)+'</p><p class="cap sec">'+esc(n.time.replace(/^Baru · /,n.n?'Baru · ':''))+(n.n?'':' · Sudah dibaca')+'</p><button class="btn btn-ghost btn-lg" style="width:140px" data-n="'+i+'">Buka detail</button></div>'; }).join(''):PTI.empty('Belum ada notifikasi.')),
    after:function(root){ $$('[data-n]',root).forEach(function(b){ b.addEventListener('click',function(){ var n=d.notif[+b.dataset.n]; n.n=false; PTI.setBell(unread()); PTI.go(H('detail/'+n.k)); }); }); }};
}

/* ---------- Profil ---------- */
function pw(id,label){ return '<div class="field" style="flex:1"><label class="lb" for="'+id+'">'+label+'</label><div class="ctl" id="c-'+id+'"><input id="'+id+'" type="password" autocomplete="new-password"'+(id==='pw0'?' value="'+PTI.auth.sandi+'"':'')+'><button type="button" class="eye" data-eye="'+id+'" aria-label="Lihat atau sembunyikan sandi">'+ic('eye')+'</button></div><span class="help" id="h-'+id+'"></span></div>'; }
function profil(){
  return {menu:'', page:'profil', html:
    head('Profil','Perbarui data akun ketua kelas. Riwayat Pengajuan tetap tersimpan.')+
    '<form class="card" id="f-prof" novalidate style="gap:20px"><h2 class="h2">Data akun</h2>'+
    '<div class="field"><label class="lb" for="p-nama">Nama</label><div class="ctl" id="c-p-nama"><input id="p-nama" type="text"></div><span class="help" id="h-p-nama">Nama yang tampil di aplikasi.</span></div>'+
    '<div class="field"><label class="lb">Email kampus</label><div class="ctl dis"><input type="text" disabled value="'+esc(me().email)+'"></div><span class="help">Email kampus tidak dapat diubah.</span></div>'+
    '<div class="field"><label class="lb">Kelas</label><div class="ctl dis"><input type="text" disabled value="'+esc(me().kelas)+'"></div><span class="help">Kelas: '+esc(me().kelas)+' · Baca saja</span></div>'+
    '<h3 class="h3">Ubah kata sandi</h3><div style="display:flex;gap:16px">'+pw('pw0','Kata sandi lama')+pw('pw1','Kata sandi baru')+pw('pw2','Konfirmasi kata sandi')+'</div>'+
    '<div class="actions" style="justify-content:flex-end"><button class="btn btn-primary" style="width:180px" type="submit">Simpan</button></div></form>',
    after:function(root){
      $('#p-nama',root).value=me().name;
      function err(id,m,dflt){ $('#c-'+id,root).classList.toggle('err',!!m); var h=$('#h-'+id,root); h.textContent=m||dflt||''; h.classList.toggle('err',!!m); }
      ['p-nama','pw0','pw1','pw2'].forEach(function(id){ $('#'+id,root).addEventListener('input',function(){ err(id,'',id==='p-nama'?'Nama yang tampil di aplikasi.':''); }); });
      $('#f-prof',root).addEventListener('submit',function(e){
        e.preventDefault(); var ok=true, nama=$('#p-nama',root).value.trim(), a=$('#pw0',root).value, b=$('#pw1',root).value, c=$('#pw2',root).value;
        err('p-nama','','Nama yang tampil di aplikasi.'); err('pw0',''); err('pw1',''); err('pw2','');
        if(!nama){ err('p-nama','Nama wajib diisi'); ok=false; }
        if(b||c){ if(!a){ err('pw0','Wajib diisi'); ok=false; } if(b.length<8){ err('pw1','Minimal 8 karakter'); ok=false; } if(c!==b){ err('pw2','Konfirmasi tidak sama'); ok=false; } }
        if(!ok) return;
        me().name=nama; PTI.auth.save && PTI.auth.save();
        var acc=(PTI.accounts||[]).filter(function(x){return x.e===me().email})[0]; if(acc) acc.n=nama;
        $('.chip .who span:first-child').textContent=nama.replace(/ \(contoh\)$/,'');
        $('#pw0',root).value=PTI.auth.sandi; $('#pw1',root).value=$('#pw2',root).value='';
        PTI.notice('Profil disimpan','ok');
      });
    }};
}

PTI.register('mahasiswa',{
  label:'Mahasiswa', layout:'left', bell:0, bellRoute:'notifikasi', home:'beranda', chipRoute:'profil',
  userFn:function(){ var u=me(); return {ini:'KK', name:u.name.replace(/ \(contoh\)$/,''), role:'Mahasiswa'}; },
  menu:[{key:'katalog',label:'Katalog',route:'katalog',w:68},{key:'pengajuan',label:'Pengajuan saya',route:'pengajuan',w:120},{key:'riwayat',label:'Riwayat',route:'riwayat',w:68}],
  routes:{beranda:wrap(beranda),katalog:wrap(katalog),alat:wrap(detailAlat),form:wrap(form),terkirim:wrap(terkirim),pengajuan:wrap(pengajuan),detail:wrap(detail),riwayat:wrap(riwayat),notifikasi:wrap(notifikasi),profil:wrap(profil)}
});
})();
