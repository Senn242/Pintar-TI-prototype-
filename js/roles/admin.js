/* ============ ADMIN ============ */
(function(){
'use strict';
var $ = PTI.$, $$ = PTI.$$, esc = PTI.esc, ic = PTI.ic;
var USER = {ini:'AT', name:'Admin Tim (contoh)', role:'Admin'};
var H = function(r){return '#admin/'+r};
var ROLES = ['Mahasiswa','Dosen','Kajur','Sekjur','Laboran','Admin'];
var KELAS = ['24A','24B','25A','25B','25C','26A','26B'];
var ACC = [
 {n:'Ketua Kelas 25A (contoh)',e:'kelas25a@mhs.uin-antasari.ac.id',r:'Mahasiswa',k:'25A',a:true},
 {n:'Ketua Kelas 25B (contoh)',e:'kelas25b@mhs.uin-antasari.ac.id',r:'Mahasiswa',k:'25B',a:true},
 {n:'Ketua Kelas 25C (contoh)',e:'kelas25c@mhs.uin-antasari.ac.id',r:'Mahasiswa',k:'25C',a:true},
 {n:'Ketua Kelas 24A (contoh)',e:'kelas24a@mhs.uin-antasari.ac.id',r:'Mahasiswa',k:'24A',a:true},
 {n:'Ketua Kelas 24B (contoh)',e:'kelas24b@mhs.uin-antasari.ac.id',r:'Mahasiswa',k:'24B',a:true},
 {n:'Ketua Kelas 26A (contoh)',e:'kelas26a@mhs.uin-antasari.ac.id',r:'Mahasiswa',k:'26A',a:true},
 {n:'Ketua Kelas 26B (contoh)',e:'kelas26b@mhs.uin-antasari.ac.id',r:'Mahasiswa',k:'26B',a:true},
 {n:'Dosen contoh (D-01)',e:'dosen.d01.contoh@uin-antasari.ac.id',r:'Dosen',k:'',a:true},
 {n:'Dosen contoh (D-02)',e:'dosen.d02.contoh@uin-antasari.ac.id',r:'Dosen',k:'',a:true},
 {n:'Kajur contoh',e:'kajur.contoh@uin-antasari.ac.id',r:'Kajur',k:'',a:true},
 {n:'Sekjur contoh',e:'sekjur.contoh@uin-antasari.ac.id',r:'Sekjur',k:'',a:true},
 {n:'Laboran contoh',e:'laboran.contoh@uin-antasari.ac.id',r:'Laboran',k:'',a:true},
 {n:'Admin Tim (contoh)',e:'admin.tim.contoh@uin-antasari.ac.id',r:'Admin',k:'',a:true}
];
PTI.accounts = ACC;
var LOG = [
 {d:'2026-11-20',t:'20 Nov 2026, 10.15',u:'Admin Tim (contoh)',r:'Admin',j:'Ubah akun',m:'Mengubah data akun Dosen contoh (D-01)'},
 {d:'2026-11-20',t:'20 Nov 2026, 09.30',u:'Dosen contoh (D-01)',r:'Dosen',j:'Validasi',m:'Memvalidasi Pengajuan P-2026-25A-001'},
 {d:'2026-11-19',t:'19 Nov 2026, 14.00',u:'Kajur contoh',r:'Kajur',j:'Persetujuan',m:'Menyetujui Pengajuan P-2026-25A-002'},
 {d:'2026-11-19',t:'19 Nov 2026, 10.00',u:'Laboran',r:'Laboran',j:'Pengambilan',m:'Mencatat pengambilan Pengajuan P-2026-25B-005'},
 {d:'2026-11-18',t:'18 Nov 2026, 16.45',u:'Ketua Kelas 25A (contoh)',r:'Mahasiswa',j:'Pengajuan',m:'Mengirim Pengajuan P-2026-25A-001'}
];
var JENIS = ['Semua jenis aksi','Pengajuan','Validasi','Persetujuan','Pengambilan','Pengembalian','Ubah akun','Reset kata sandi','Nonaktifkan akun'];
var AF = {q:'',peran:0,kelas:0,page:1}, LF = {q:'',peran:0,jenis:0,dari:'',sampai:'',page:1};
var TODAY_ISO='2026-11-20', TODAY_T='20 Nov 2026, 11.00';
function addLog(j,m){ LOG.unshift({d:TODAY_ISO,t:TODAY_T,u:USER.name,r:'Admin',j:j,m:m}); }
var opt = function(a){ return esc(JSON.stringify(a)); };

/* ---------- Daftar akun ---------- */
function akun(){
  return {menu:'akun', page:'akun', html:
    '<div class="title-block"><p class="sec">Admin / Akun</p><h1 class="h1">Kelola akun</h1><p class="sec">Akun dibuat tim lewat data awal. Anda dapat mengubah data, mengatur ulang kata sandi, dan menonaktifkan akun.</p></div>'+
    '<form class="card" id="f-akun" novalidate><div style="display:flex;gap:16px;align-items:flex-end">'+
    '<div class="field" style="width:368px"><label class="lb" for="ak-q">Cari akun</label><div class="ctl"><input id="ak-q" type="text" placeholder="Cari nama atau email" autocomplete="off"></div><span class="help"></span></div>'+
    '<div class="field" style="width:208px"><span class="lb">Peran</span><div class="dd" id="dd-peran" data-options="'+opt(['Semua peran'].concat(ROLES))+'"></div><span class="help"></span></div>'+
    '<div class="field" style="width:192px"><span class="lb">Kelas</span><div class="dd" id="dd-kelas" data-options="'+opt(['Semua kelas'].concat(KELAS))+'"></div><span class="help"></span></div>'+
    '<div class="field"><button class="btn btn-primary" style="width:168px" type="submit">Terapkan filter</button><span class="help"></span></div>'+
    '<div class="field"><button class="btn btn-out" style="width:136px" type="button" id="ak-reset">Atur ulang</button><span class="help"></span></div></div></form>'+
    '<div class="stack"><div class="thead g-adm"><p>Nama</p><p>Email</p><p>Peran</p><p>Kelas</p><p>Status</p><p>Aksi</p></div><div class="rows" id="ak-rows"></div><div class="pager" id="ak-pager"></div></div>',
    after:function(root){
      PTI.initDD(root); $('#ak-q',root).value=AF.q; PTI.dds['dd-peran'].set(AF.peran); PTI.dds['dd-kelas'].set(AF.kelas);
      function render(){
        var q=AF.q.trim().toLowerCase(), pr=ROLES[AF.peran-1], kl=KELAS[AF.kelas-1];
        var rows=ACC.map(function(a,i){return {a:a,i:i}}).filter(function(x){var a=x.a;
          return (!q||a.n.toLowerCase().indexOf(q)>-1||a.e.toLowerCase().indexOf(q)>-1)&&(!AF.peran||a.r===pr)&&(!AF.kelas||a.k===kl)});
        var p=PTI.pageSlice(rows,AF.page); AF.page=p.page;
        $('#ak-rows',root).innerHTML=p.view.length?p.view.map(function(x){var a=x.a;
          return '<div class="trow g-adm"><p class="strong">'+esc(a.n)+'</p><p>'+esc(a.e)+'</p><p>'+a.r+'</p><p>'+(a.k||'—')+'</p><div><span class="badge '+(a.a?'b-setuju':'b-tolak')+' tight">'+ic(a.a?'check':'close')+(a.a?'Aktif':'Nonaktif')+'</span></div><div><a class="btn btn-ghost" href="'+H('form/'+x.i)+'">Buka akun</a></div></div>';
        }).join(''):PTI.empty('Tidak ada akun yang cocok dengan filter.');
        PTI.pager($('#ak-pager',root),rows.length,AF.page,function(pg){AF.page=pg;render()},'akun');
      }
      $('#f-akun',root).addEventListener('submit',function(e){e.preventDefault();AF={q:$('#ak-q',root).value,peran:PTI.dds['dd-peran'].i,kelas:PTI.dds['dd-kelas'].i,page:1};render()});
      $('#ak-reset',root).addEventListener('click',function(){$('#ak-q',root).value='';PTI.dds['dd-peran'].set(0);PTI.dds['dd-kelas'].set(0);AF={q:'',peran:0,kelas:0,page:1};render()});
      render();
    }};
}

/* ---------- Form akun ---------- */
function fld(id,label,val){ return '<div class="field"><label class="lb" for="'+id+'">'+label+'</label><div class="ctl" id="c-'+id+'"><input id="'+id+'" type="text" value="'+esc(val)+'" autocomplete="off"></div><span class="help" id="h-'+id+'"></span></div>'; }
function form(i){
  var a=ACC[+i]; if(!a){ PTI.go(H('akun')); return null; }
  var info = a.r==='Mahasiswa' ? 'Akun kelas: Ketua Kelas mengajukan peminjaman atas nama kelas. Pastikan kelas pada akun ini sesuai.' : 'Akun '+a.r+': akun ini tidak terikat pada kelas tertentu.';
  return {menu:'akun', page:'form', html:
    '<div class="title-block"><p class="sec">Admin / Akun / Ubah akun</p><h1 class="h1">Ubah akun</h1></div>'+
    '<div class="alert" id="al-info">'+ic('info')+'<div><span class="t">Akun '+esc(a.r)+'</span><span class="m" id="al-m">'+esc(info)+'</span></div></div>'+
    '<div style="display:flex;gap:24px;align-items:flex-start"><form class="card" id="f-acc" novalidate style="width:776px;gap:20px;flex:none">'+
    fld('f-n','Nama',a.n)+fld('f-e','Email',a.e)+
    '<div class="field"><span class="lb">Peran</span><div class="dd" id="dd-r" data-options="'+opt(ROLES)+'"></div><span class="help"></span></div>'+
    '<div class="field" id="kls"><span class="lb">Kelas</span><div class="dd" id="dd-k" data-options="'+opt(KELAS)+'"></div><span class="help" id="h-k"></span></div>'+
    '<div class="field"><span class="lb">Status aktif</span><div style="display:flex;align-items:center;gap:12px">'+PTI.sw('f-aktif',a.a)+'<span id="f-aktif-t">'+(a.a?'Aktif':'Nonaktif')+'</span></div></div>'+
    '<div class="actions"><button class="btn btn-primary" style="width:160px" type="submit">Simpan</button><a class="btn btn-out" style="width:160px" href="'+H('akun')+'">Batal</a></div></form>'+
    '<div style="width:400px;display:flex;flex-direction:column;gap:16px"><div class="card" style="gap:12px"><h2 class="h3">Reset kata sandi</h2><p class="sec">Reset kata sandi ketika pemilik akun membutuhkan akses baru.</p><button class="btn btn-out" style="width:100%" id="b-reset">Reset kata sandi</button></div>'+
    '<div class="card" style="gap:12px"><h2 class="h3">Nonaktifkan akun</h2><p class="sec">Akun tidak dapat masuk setelah dinonaktifkan. Riwayat Pengajuan tetap tersimpan.</p><button class="btn btn-danger" style="width:100%" id="b-non">Nonaktifkan akun</button></div></div></div>',
    after:function(root){
      PTI.initDD(root); PTI.bindSw(root);
      var dr=PTI.dds['dd-r'], dk=PTI.dds['dd-k']; dr.set(ROLES.indexOf(a.r)); dk.set(Math.max(0,KELAS.indexOf(a.k)));
      var sw=$('#f-aktif',root); sw.onchange=function(){ $('#f-aktif-t',root).textContent=sw.getAttribute('aria-checked')==='true'?'Aktif':'Nonaktif'; };
      function sync(){ var m=dr.value()==='Mahasiswa'; $('#kls',root).style.display=m?'':'none';
        $('#al-m',root).textContent = m?'Akun kelas: Ketua Kelas mengajukan peminjaman atas nama kelas. Pastikan kelas pada akun ini sesuai.':'Akun '+dr.value()+': akun ini tidak terikat pada kelas tertentu.'; }
      dr.onchange=sync; sync();
      function err(id,m){ $('#c-'+id,root).classList.toggle('err',!!m); var h=$('#h-'+id,root); h.textContent=m||''; h.classList.toggle('err',!!m); }
      ['f-n','f-e'].forEach(function(id){ $('#'+id,root).addEventListener('input',function(){err(id,'')}); });
      $('#f-acc',root).addEventListener('submit',function(e){
        e.preventDefault(); var n=$('#f-n',root).value.trim(), em=$('#f-e',root).value.trim(), ok=true;
        err('f-n',''); err('f-e','');
        if(!n){ err('f-n','Nama wajib diisi'); ok=false; }
        if(!em){ err('f-e','Email wajib diisi'); ok=false; }
        else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){ err('f-e','Format email tidak valid'); ok=false; }
        else if(ACC.some(function(x,j){return j!==+i && x.e.toLowerCase()===em.toLowerCase()})){ err('f-e','Email sudah dipakai akun lain'); ok=false; }
        if(!ok) return;
        a.n=n; a.e=em; a.r=dr.value(); a.k=a.r==='Mahasiswa'?dk.value():''; a.a=sw.getAttribute('aria-checked')==='true';
        addLog('Ubah akun','Mengubah data akun '+a.n);
        PTI.go(H('akun')); PTI.notice('Data akun tersimpan','ok');
      });
      $('#b-reset',root).addEventListener('click',function(){
        var b=PTI.modal('<h3 class="h3">Reset kata sandi?</h3><p>Kata sandi sementara akan dibuat untuk '+esc(a.n)+'. Pemilik akun diminta menggantinya setelah masuk.</p><div class="mact"><button class="btn btn-out" data-close>Batal</button><button class="btn btn-primary" id="rs-ok">Reset kata sandi</button></div>','modal-sm');
        $('#rs-ok',b).addEventListener('click',function(){ addLog('Reset kata sandi','Mereset kata sandi akun '+a.n); PTI.closeAll(); PTI.notice('Kata sandi direset','ok'); });
      });
      $('#b-non',root).addEventListener('click',function(){
        if(!a.a){ PTI.notice('Akun ini sudah nonaktif','err'); return; }
        var b=PTI.modal('<h3 class="h3">Nonaktifkan akun?</h3><p>'+esc(a.n)+' tidak dapat masuk setelah dinonaktifkan. Riwayat Pengajuan tetap tersimpan.</p><div class="mact"><button class="btn btn-out" data-close>Batal</button><button class="btn btn-danger" id="nk-ok">Nonaktifkan akun</button></div>','modal-sm');
        $('#nk-ok',b).addEventListener('click',function(){ a.a=false; addLog('Nonaktifkan akun','Menonaktifkan akun '+a.n); PTI.closeAll(); PTI.go(H('akun')); PTI.notice('Akun dinonaktifkan','ok'); });
      });
    }};
}

/* ---------- Log aktivitas ---------- */
function log(){
  return {menu:'log', page:'log', html:
    '<div class="title-block"><p class="sec">Admin / Log aktivitas</p><h1 class="h1">Log aktivitas</h1></div>'+
    '<div class="alert">'+ic('info')+'<div><span class="t">Log dicatat otomatis</span><span class="m">Log tidak dapat diubah dan tidak pernah mencatat kata sandi.</span></div></div>'+
    '<form class="card" id="f-log" novalidate style="gap:16px"><div style="display:flex;gap:16px">'+
    '<div class="field" style="width:480px"><label class="lb" for="lg-q">Cari aktivitas</label><div class="ctl"><input id="lg-q" type="text" placeholder="Cari pengguna atau keterangan" autocomplete="off"></div><span class="help"></span></div>'+
    '<div class="field" style="width:256px"><span class="lb">Peran</span><div class="dd" id="dd-lr" data-options="'+opt(['Semua peran'].concat(ROLES))+'"></div><span class="help"></span></div>'+
    '<div class="field" style="flex:1"><span class="lb">Jenis aksi</span><div class="dd" id="dd-lj" data-options="'+opt(JENIS)+'"></div><span class="help"></span></div></div>'+
    '<div style="display:flex;gap:16px;align-items:flex-end"><div style="width:392px">'+PTI.dateHtml('lg-dari','Dari tanggal')+'</div><div style="width:392px">'+PTI.dateHtml('lg-sampai','Sampai tanggal')+'</div>'+
    '<div class="field"><div style="display:flex;gap:16px"><button class="btn btn-primary" style="width:184px" type="submit">Terapkan filter</button><button class="btn btn-out" style="width:152px" type="button" id="lg-reset">Atur ulang</button></div><span class="help"></span></div></div></form>'+
    '<div class="stack"><div class="thead g-log"><p>Waktu</p><p>Pengguna</p><p>Peran</p><p>Jenis aksi</p><p>Keterangan</p></div><div class="rows" id="lg-rows"></div><div class="pager" id="lg-pager"></div></div>',
    after:function(root){
      PTI.initDD(root); $('#lg-q',root).value=LF.q; PTI.dds['dd-lr'].set(LF.peran); PTI.dds['dd-lj'].set(LF.jenis);
      var a=PTI.dateField('lg-dari',LF.dari), b=PTI.dateField('lg-sampai',LF.sampai);
      function render(){
        var q=LF.q.trim().toLowerCase(), pr=ROLES[LF.peran-1], jn=JENIS[LF.jenis];
        var rows=LOG.filter(function(l){return (!q||(l.u+' '+l.m).toLowerCase().indexOf(q)>-1)&&(!LF.peran||l.r===pr)&&(!LF.jenis||l.j===jn)&&(!LF.dari||l.d>=LF.dari)&&(!LF.sampai||l.d<=LF.sampai)});
        var p=PTI.pageSlice(rows,LF.page); LF.page=p.page;
        $('#lg-rows',root).innerHTML=p.view.length?p.view.map(function(l){return '<div class="trow g-log"><p>'+l.t+'</p><p class="strong">'+esc(l.u)+'</p><p>'+l.r+'</p><p>'+l.j+'</p><p>'+esc(l.m)+'</p></div>'}).join(''):PTI.empty('Tidak ada aktivitas pada filter ini.');
        PTI.pager($('#lg-pager',root),rows.length,LF.page,function(pg){LF.page=pg;render()},'aktivitas');
      }
      function reset(d){ d.lbl.textContent='Pilih tanggal'; d.inp.value=''; d.box.classList.remove('err'); PTI.setHelp(d.box,''); }
      $('#f-log',root).addEventListener('submit',function(e){
        e.preventDefault(); var x=a.inp.value, y=b.inp.value; b.box.classList.remove('err'); PTI.setHelp(b.box,'');
        if(x&&y&&x>y){ b.box.classList.add('err'); PTI.setHelp(b.box,'Tanggal akhir tidak boleh sebelum tanggal awal'); return; }
        LF={q:$('#lg-q',root).value,peran:PTI.dds['dd-lr'].i,jenis:PTI.dds['dd-lj'].i,dari:x,sampai:y,page:1}; render();
      });
      $('#lg-reset',root).addEventListener('click',function(){ $('#lg-q',root).value=''; PTI.dds['dd-lr'].set(0); PTI.dds['dd-lj'].set(0); reset(a); reset(b); LF={q:'',peran:0,jenis:0,dari:'',sampai:'',page:1}; render(); });
      render();
    }};
}

PTI.register('admin',{
  label:'Admin', user:USER, layout:'left', brandSplit:true, home:'akun',
  menu:[{key:'akun',label:'Akun',route:'akun',w:68},{key:'log',label:'Log aktivitas',route:'log',w:120}],
  routes:{akun:akun, form:form, log:log}
});
})();
