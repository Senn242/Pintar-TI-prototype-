/* ============ LOGIN & MULAI ============ */
(function(){
'use strict';
var $ = PTI.$;

// Gambar yang gagal dimuat disembunyikan, supaya tidak muncul ikon rusak.
document.addEventListener('error', function(e){ if (e.target && e.target.tagName === 'IMG') e.target.style.visibility = 'hidden'; }, true);
Array.prototype.forEach.call(document.images, function(i){ if (i.complete && i.naturalWidth === 0) i.style.visibility = 'hidden'; });

function loginErr(id,msg){ $('#c-'+id).classList.toggle('err',!!msg); var h=$('#h-'+id); h.textContent=msg||''; h.classList.toggle('err',!!msg); }
['em','pw'].forEach(function(id){ $('#'+id).addEventListener('input',function(){loginErr(id,'')}); });

$('#f-login').addEventListener('submit',function(e){
  e.preventDefault();
  var em=$('#em').value.trim(), pw=$('#pw').value, ok=true;
  loginErr('em',''); loginErr('pw','');
  if (!em){ loginErr('em','Email wajib diisi'); ok=false; }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){ loginErr('em','Format email tidak valid'); ok=false; }
  if (!pw){ loginErr('pw','Sandi wajib diisi'); ok=false; }
  if (!ok) return;
  var r = PTI.auth.login(em, pw);
  if (!r.ok){ loginErr(r.field, r.msg); return; }
  $('#pw').value = '';
  PTI.go('#'+r.key+'/'+PTI.roles[r.key].home);
});

window.addEventListener('hashchange', PTI.route);
PTI.auth.restore();
PTI.route();
})();
