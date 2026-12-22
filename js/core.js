/* ============ INTI BERSAMA: router, header per peran, overlay, komponen umum ============ */
(function(){
'use strict';
var PTI = window.PTI = {roles:{}, dds:{}, session:null, PAGE:10};
var $ = function(s,r){return (r||document).querySelector(s)};
var $$ = function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
PTI.$ = $; PTI.$$ = $$;

var MON  = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
var MONF = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
PTI.MON = MON; PTI.MONF = MONF;
PTI.esc = function(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
PTI.ic  = function(n){return '<svg class="ico"><use href="#i-'+n+'"/></svg>'};
PTI.fmt = function(iso){var p=iso.split('-');return (+p[2])+' '+MON[+p[1]-1]+' '+p[0]};
var esc = PTI.esc, ic = PTI.ic;

/* Bus antar-peran: satu Pengajuan mengalir Mahasiswa -> Dosen -> Kajur/Sekjur/Laboran */
PTI._bus = {};
PTI.on = function(e,f){ (PTI._bus[e]=PTI._bus[e]||[]).push(f); };
PTI.emit = function(e,d){ (PTI._bus[e]||[]).forEach(function(f){ try{ f(d); }catch(x){ if(window.console) console.error(x); } }); };
PTI.nowStr = function(){ var d=new Date(), p=function(n){return ('0'+n).slice(-2)}; return d.getDate()+' '+MON[d.getMonth()]+' '+d.getFullYear()+' · '+p(d.getHours())+'.'+p(d.getMinutes()); };
PTI.dayName = function(iso){ return ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'][new Date(iso+'T00:00:00').getDay()]; };
PTI.fmtDay = function(iso){ return PTI.dayName(iso)+', '+PTI.fmt(iso); };
PTI.perText = function(a,b){ var x=a.split('-'), y=b.split('-');
  return x[1]===y[1] ? (+x[2]===+y[2] ? +x[2] : (+x[2])+'–'+(+y[2]))+' '+MON[+x[1]-1]+' '+x[0] : (+x[2])+' '+MON[+x[1]-1]+'–'+(+y[2])+' '+MON[+y[1]-1]+' '+y[0]; };

PTI.ST = {
  menunggu_validasi:{label:'Menunggu Validasi Dosen',cls:'b-menunggu',ico:'clock'},
  menunggu:   {label:'Menunggu Persetujuan',cls:'b-menunggu',ico:'clock'},
  disetujui:  {label:'Disetujui',cls:'b-setuju',ico:'check'},
  dipinjam:   {label:'Dipinjam',cls:'b-pinjam',ico:'box'},
  dikembalikan:{label:'Dikembalikan',cls:'b-kembali',ico:'check'},
  ditolak:    {label:'Ditolak',cls:'b-tolak',ico:'close'},
  dibatalkan: {label:'Dibatalkan',cls:'b-kembali',ico:'close'}
};
PTI.badge = function(st,extra){var s=PTI.ST[st];return '<span class="badge '+s.cls+(extra||'')+'">'+ic(s.ico)+s.label+'</span>'};

/* ---------- Peran ---------- */
// def: {label,user:{ini,name,role},layout:'center'|'left',brandSplit,menu:[{key,label,route,w}],bell,bellRoute,home,chipRoute,routes:{nama:fn(...params)->{menu,html,after,page}}}
PTI.register = function(key,def){ PTI.roles[key]=def; };
PTI.userOf = function(d){ return d.userFn ? d.userFn() : d.user; };

var LOGO = '<span class="logo"><span class="crop"><img src="assets/maskot.png" alt=""></span></span>';
function buildHeader(rk){
  var d = PTI.roles[rk], hdr = $('#hdr'), U = PTI.userOf(d);
  hdr.className = 'top ' + (d.layout || 'left');
  var menu = d.menu.map(function(m){
    return '<a href="#'+rk+'/'+m.route+'" data-menu="'+m.key+'"'+(m.w?' style="width:'+m.w+'px"':'')+'>'+esc(m.label)+'</a>';
  }).join('');
  var brand = d.brandSplit ? 'PINTAR-<b>TI</b>' : 'PINTAR-TI';
  var bell = d.bell != null ? '<a class="bell" href="#'+rk+'/'+d.bellRoute+'" aria-label="Notifikasi">'+ic('bell')+'<span id="bell-n">'+d.bell+'</span></a>' : '';
  hdr.innerHTML = '<div class="wrap"><a class="brand" href="#'+rk+'/'+d.home+'" aria-label="Beranda">'+LOGO+'<span>'+brand+'</span></a>'+
    '<nav class="menu">'+menu+'</nav>'+
    '<div class="acct">'+bell+
      '<button class="chip" data-chip aria-label="Akun saya"><span class="av">'+esc(U.ini)+'</span><span class="who"><span>'+esc(U.name)+'</span><span>'+esc(U.role)+'</span></span></button>'+
      '<button class="logout" data-open="logout">'+ic('arrow')+'Logout</button></div></div>';
  if (d.layout === 'left') $('.logo',hdr).style.cssText = 'width:40px;height:40px';
}
PTI.setBell = function(n){ var b=$('#bell-n'); if(b) b.textContent = n; if(PTI.session) PTI.roles[PTI.session].bell = n; };

/* ---------- Router ---------- */
PTI.go = function(h){ if (location.hash === h) PTI.route(); else location.hash = h; };
PTI.route = function(){
  var raw = location.hash.replace(/^#\/?/,'');
  var parts = raw.split('/').map(function(x){try{return decodeURIComponent(x)}catch(e){return x}});
  var rk = parts[0];
  PTI.closeAll();
  if (PTI.roles[rk] && !(PTI.user && PTI.user.key === rk)){ location.replace('#login'); return; }
  if (!PTI.roles[rk]){
    PTI.session = null; $('#hdr').innerHTML = '';
    document.body.dataset.page = 'login'; window.scrollTo(0,0); return;
  }
  var d = PTI.roles[rk];
  if (PTI.session !== rk || !$('#hdr').firstChild || PTI._hdrUser !== PTI.user){ PTI._hdrUser = PTI.user; PTI.session = rk; buildHeader(rk); }
  var name = parts[1] || d.home, params = parts.slice(2);
  if (!d.routes[name]){ name = d.home; params = []; }
  var r = d.routes[name].apply(null, params);
  if (!r) return;
  document.body.dataset.page = r.page || name;
  PTI.dds = {};
  $('#view').innerHTML = r.html;
  $$('.menu a').forEach(function(a){ a.classList.toggle('on', a.dataset.menu === r.menu); });
  if (r.after) r.after($('#view'));
  window.scrollTo(0,0);
};

/* ---------- Overlay ---------- */
PTI.closeAll = function(){ $$('.ov').forEach(function(o){o.classList.remove('open')}); };
PTI.pesan = function(t,m){ PTI.closeAll(); $('#ps-t').textContent = t; $('#ps-m').textContent = m; $('#ov-pesan').classList.add('open'); };
PTI.open = function(name){
  PTI.closeAll();
  if (name === 'profil'){
    var d = PTI.roles[PTI.session]; if (!d) return; var U = PTI.userOf(d);
    $('#profil-box').innerHTML =
      '<div style="display:flex;align-items:center;gap:8px"><h3 class="h3" id="pf-t" style="flex:1">Akun saya</h3><button class="x" data-close aria-label="Tutup">×</button></div>'+
      '<div class="who"><span class="av">'+esc(U.ini)+'</span><div><p class="strong" style="font-size:16px;line-height:24px">'+esc(U.name)+'</p><p class="sec">'+esc(U.role)+'</p></div></div>'+
      '<dl><dt>Peran</dt><dd>'+esc(U.role)+'</dd><dt>Jurusan</dt><dd>Teknologi Informasi, UIN Antasari Banjarmasin</dd></dl>'+
      '<div class="mact" style="gap:8px"><button class="btn btn-out" style="width:50%" data-close>Tutup</button><button class="btn btn-primary" style="width:50%" data-open="logout">Logout</button></div>';
  }
  if (name === 'logout'){ var dd = PTI.roles[PTI.session]; if (dd) $('#lg-m').textContent = 'Anda akan keluar dari akun '+PTI.userOf(dd).role+'.'; }
  $('#ov-'+name).classList.add('open');
};
PTI.modal = function(html,cls){
  PTI.closeAll(); var b = $('#dyn-box'); b.className = 'modal ov-dyn-host '+(cls||''); b.innerHTML = html;
  $('#ov-dyn').classList.add('open'); return b;
};
PTI.notice = function(text,kind){
  var n = $('#notice'); n.className = 'notice open '+(kind||'ok');
  n.innerHTML = ic(kind==='err'?'info':'check')+'<span>'+esc(text)+'</span>';
  clearTimeout(PTI._nt); PTI._nt = setTimeout(function(){n.classList.remove('open')}, 3500);
};

/* Modal alasan: Default -> (klik kolom) Terisi / (kirim kosong) Error -> kirim */
PTI.reasonModal = function(o){
  var box = PTI.modal(
    '<div class="hd"><h3 class="h3">'+esc(o.title)+'</h3><button class="x" data-close aria-label="Tutup">×</button></div>'+
    '<p>'+esc(o.sub)+'</p>'+(o.desc?'<p class="sec">'+esc(o.desc)+'</p>':'')+
    '<div class="field"><label class="lb" for="rm-t">'+esc(o.label)+'</label><div class="ctl tarea" id="rm-c"><textarea id="rm-t" placeholder="'+esc(o.placeholder||'')+'"></textarea></div>'+
    '<span class="help" id="rm-h">'+esc(o.help||'')+'</span></div>'+
    '<div class="mact"><button class="btn btn-out" data-close>Batal</button><button class="btn '+(o.okClass||'btn-red')+'" id="rm-ok">'+esc(o.okLabel)+'</button></div>','modal-tolak');
  var ta = $('#rm-t',box);
  function err(on){ $('#rm-c',box).classList.toggle('err',on); var h=$('#rm-h',box); h.classList.toggle('err',on); h.textContent = on ? o.errMsg : (o.help||''); }
  ta.addEventListener('focus', function(){ if (!ta.value.trim()) ta.value = o.sample; err(false); });
  $('#rm-c',box).addEventListener('mousedown', function(e){ if (e.target!==ta){ e.preventDefault(); ta.focus(); } });
  $('#rm-ok',box).addEventListener('click', function(){
    if (!ta.value.trim()){ err(true); return; }
    var v = ta.value.trim(); PTI.closeAll(); o.onSubmit(v);
  });
  setTimeout(function(){ $('#rm-ok',box).focus(); },0);
  return box;
};

document.addEventListener('click', function(e){
  var t = e.target;
  var eye = t.closest && t.closest('.eye');
  if (eye){
    e.preventDefault();
    var inp = eye.parentNode.querySelector('input'), u = eye.querySelector('use');
    if (inp){
      var show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      eye.setAttribute('aria-pressed', show ? 'true' : 'false');
      if (u) u.setAttribute('href', show ? '#i-eye-off' : '#i-eye');
    }
    return;
  }
  var br = t.closest('.brand');
  if (br){ e.preventDefault(); var dh = PTI.roles[PTI.session]; if (dh){ PTI.go('#'+PTI.session+'/'+dh.home); window.scrollTo(0,0); } return; }
  var o = t.closest('[data-open]');
  if (o){ e.preventDefault(); PTI.open(o.dataset.open); return; }
  if (t.closest('[data-chip]')){
    var d = PTI.roles[PTI.session]; if (d && d.chipRoute) PTI.go('#'+PTI.session+'/'+d.chipRoute); else PTI.open('profil'); return;
  }
  var p = t.closest('[data-pesan]');
  if (p){
    e.preventDefault();
    if (p.dataset.pesan==='lupa') PTI.pesan('Lupa sandi?','Sandi akun dikelola oleh Admin jurusan. Hubungi Admin jurusan untuk mengatur ulang sandi Anda.');
    else PTI.pesan('Belum memiliki akses?','Akun PINTAR-TI dibuat oleh Admin jurusan. Hubungi Admin jurusan untuk meminta akses.');
    return;
  }
  if (t.closest('[data-close]')){ PTI.closeAll(); return; }
  if (t.classList && t.classList.contains('ov')) PTI.closeAll();
  var r = t.closest('[data-href]'); if (r && !t.closest('a,button')) PTI.go(r.dataset.href);
  if (!t.closest('.dd')) Object.keys(PTI.dds).forEach(function(n){PTI.dds[n].el.classList.remove('open')});
});
document.addEventListener('keydown', function(e){ if (e.key==='Escape') PTI.closeAll(); });
$('#do-logout').addEventListener('click', function(){ PTI.closeAll(); PTI.auth.logout(); });

/* ---------- Dropdown ---------- */
PTI.initDD = function(root){
  $$('.dd[data-options]',root).forEach(function(el){
    var opts = JSON.parse(el.dataset.options);
    var o = {el:el, opts:opts, i:+(el.dataset.index||0), act:0};
    el.innerHTML = '<button type="button" class="ctl" aria-haspopup="listbox" aria-expanded="false"><span></span>'+ic('chevron')+'</button><ul class="dd-list" role="listbox"></ul>';
    var btn = $('button',el), ul = $('ul',el);
    function paint(){
      $('span',btn).textContent = opts[o.i];
      ul.innerHTML = opts.map(function(t,k){return '<li role="option" data-k="'+k+'" aria-selected="'+(k===o.i)+'"'+(k===o.act?' class="act"':'')+'>'+esc(t)+'</li>'}).join('');
    }
    o.value = function(){return opts[o.i]};
    o.set = function(k){o.i=k;o.act=k;paint(); if(o.onchange) o.onchange(k)};
    o.open = function(on){
      Object.keys(PTI.dds).forEach(function(n){ if(PTI.dds[n]!==o) PTI.dds[n].el.classList.remove('open'); });
      el.classList.toggle('open',on); btn.setAttribute('aria-expanded',on); if(on){o.act=o.i;paint()}
    };
    btn.addEventListener('click',function(e){e.stopPropagation();o.open(!el.classList.contains('open'))});
    ul.addEventListener('click',function(e){var li=e.target.closest('li');if(!li)return;e.stopPropagation();o.set(+li.dataset.k);o.open(false)});
    btn.addEventListener('keydown',function(e){
      var on = el.classList.contains('open');
      if (e.key==='ArrowDown'||e.key==='ArrowUp'){ e.preventDefault(); if(!on){o.open(true);return} o.act=(o.act+(e.key==='ArrowDown'?1:-1)+opts.length)%opts.length; paint(); }
      else if ((e.key==='Enter'||e.key===' ') && on){ e.preventDefault(); o.set(o.act); o.open(false); }
      else if (e.key==='Escape' && on){ e.stopPropagation(); o.open(false); }
    });
    paint(); PTI.dds[el.id] = o;
  });
};

/* ---------- Tanggal ---------- */
PTI.setHelp = function(ctl,msg){ var h = ctl.parentNode.querySelector('.help'); if(!h) return; h.textContent = msg; h.classList.toggle('err',!!msg); };
PTI.dateField = function(id,value){
  var box = $('#'+id), inp = $('input',box), lbl = $('span',box);
  inp.value = value; lbl.textContent = inp.value ? PTI.fmt(inp.value) : 'Pilih tanggal';
  inp.addEventListener('input',function(){ lbl.textContent = inp.value ? PTI.fmt(inp.value) : 'Pilih tanggal'; box.classList.remove('err'); PTI.setHelp(box,''); });
  box.addEventListener('click',function(){ try{ inp.showPicker && inp.showPicker(); }catch(_){} });
  return {box:box,inp:inp,lbl:lbl};
};
PTI.periode = function(a,b){
  var x=a.split('-'), y=b.split('-');
  if (x[0]===y[0] && x[1]===y[1]) return (+x[2]===+y[2] ? (+x[2]) : (+x[2])+'-'+(+y[2]))+' '+MONF[+x[1]-1]+' '+x[0];
  return PTI.fmt(a)+' – '+PTI.fmt(b);
};
PTI.dateHtml = function(id,label){
  return '<div class="field"><span class="lb">'+esc(label)+'</span><div class="ctl dateF" id="'+id+'"><span></span>'+ic('calendar')+'<input type="date" aria-label="'+esc(label)+'"></div><span class="help"></span></div>';
};

/* ---------- Pagination ---------- */
PTI.pager = function(el,total,page,cb,noun){
  var N = PTI.PAGE, pages = Math.max(1,Math.ceil(total/N));
  var from = total ? (page-1)*N+1 : 0, to = Math.min(total,page*N);
  var h = '<p class="info">'+(total ? 'Menampilkan '+from+'–'+to+' dari '+total+' '+(noun||'data') : 'Menampilkan 0 dari 0 '+(noun||'data'))+'</p>';
  h += '<button class="btn nav '+(page>1?'btn-out':'')+'" '+(page>1?'':'disabled')+' data-pg="'+(page-1)+'">Sebelumnya</button>';
  for (var i=1;i<=pages;i++) h += '<button class="btn pg '+(i===page?'btn-primary':'btn-out')+'" data-pg="'+i+'" aria-label="Halaman '+i+'"'+(i===page?' aria-current="page"':'')+'>'+i+'</button>';
  h += '<button class="btn nav '+(page<pages?'btn-out':'')+'" '+(page<pages?'':'disabled')+' data-pg="'+(page+1)+'">Berikutnya</button>';
  el.innerHTML = h;
  el.onclick = function(e){ var b=e.target.closest('[data-pg]'); if(!b||b.disabled) return; cb(+b.dataset.pg); };
};
PTI.pageSlice = function(rows,page){ var pages=Math.max(1,Math.ceil(rows.length/PTI.PAGE)); if(page>pages) page=pages; return {page:page,view:rows.slice((page-1)*PTI.PAGE,page*PTI.PAGE)}; };

/* ---------- Pembantu tampilan ---------- */
PTI.pageHead = function(crumb,title,sub){
  return '<div class="title-block">'+(crumb?'<p class="sec">'+esc(crumb)+'</p>':'')+'<h1 class="h1">'+esc(title)+'</h1>'+(sub?'<p class="sec">'+esc(sub)+'</p>':'')+'</div>';
};
PTI.empty = function(t){ return '<div class="empty">'+esc(t)+'</div>'; };
PTI.sw = function(id,on){ return '<button type="button" class="sw" id="'+id+'" role="switch" aria-checked="'+(!!on)+'"></button>'; };
PTI.bindSw = function(root){ $$('.sw',root).forEach(function(s){ s.addEventListener('click',function(){ s.setAttribute('aria-checked', s.getAttribute('aria-checked')!=='true'); if(s.onchange) s.onchange(); }); }); };
PTI.clone = function(o){ return JSON.parse(JSON.stringify(o)); };
})();
