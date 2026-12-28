/* Menyusun halaman dari alat.js. Tidak perlu diubah saat menambah alat atau peran. */
(function(){
var D=window.PORTAL,q=function(s,e){return(e||document).querySelector(s)},qa=function(s){return[].slice.call(document.querySelectorAll(s))};
var bersih=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var ikon=function(n){return '<img src="img/ikon/'+(n||'open_file_folder')+'.webp" alt="" width="256" height="256">'};
var alamat=function(a){return a.halaman||'alat.html#'+a.id},cari=function(x,id){return x.filter(function(o){return o.id===id})[0]};
var urut=function(x){return x.filter(function(a){return a.status==='siap'}).concat(x.filter(function(a){return a.status!=='siap'}))};
var milik=function(p){return urut(D.alat.filter(function(a){return p==='semua'||a.peran.indexOf(p)>=0}))};
var gambar={hp:'<img class="tangan" src="img/foto/tangan-absen.webp" width="900" height="938" alt="">',laptop:'<div class="jendela"><img src="img/modul/aplikasi.webp" width="1366" height="876" alt=""></div>'};

/* menu dan kaki halaman */
var tMenu=function(x,k){return x.map(function(o){return '<a href="'+k(o)+'">'+ikon(o.ikon)+bersih(o.nama)+'</a>'}).join('')},kePeran=function(p){return 'index.html#'+p.id};
qa('[data-menu=alat]').forEach(function(e){e.innerHTML=tMenu(urut(D.alat),alamat)});qa('[data-menu=peran]').forEach(function(e){e.innerHTML=tMenu(D.peran,kePeran)});
qa('[data-kaki=peran]').forEach(function(e){e.innerHTML=D.peran.map(function(p){return '<a href="'+kePeran(p)+'">'+bersih(p.nama)+'</a>'}).join('')});
qa('[data-kaki=alat]').forEach(function(e){e.innerHTML=urut(D.alat).slice(0,6).map(function(a){return '<a href="'+alamat(a)+'">'+bersih(a.nama)+'</a>'}).join('')+'<a href="index.html#alat">Semua Alat</a>'});
var atas=q('.atas'),g3=q('.garis3'),buka=function(t,ya){t.classList.toggle('on',ya);q('button',t).setAttribute('aria-expanded',String(ya))},tutup=function(kec){qa('.turun').forEach(function(t){if(t!==kec)buka(t,false)})},menuHP=function(ya){atas.classList.toggle('terbuka',ya);g3.setAttribute('aria-expanded',String(ya))},lebar=function(){return innerWidth>960};
qa('.turun').forEach(function(t){var lewat=0;t.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'&&lebar()){tutup(t);buka(t,true);lewat=Date.now()}});t.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'&&lebar())buka(t,false)});
 q('button',t).onclick=function(){if(Date.now()-lewat<350)return;tutup(t);buka(t,!t.classList.contains('on'))};q('.lembar',t).onclick=function(e){if(e.target.closest('a')){buka(t,false);menuHP(false)}}});
g3.onclick=function(){menuHP(!atas.classList.contains('terbuka'))};qa('.menu>a').forEach(function(a){a.addEventListener('click',function(){menuHP(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){tutup();menuHP(false)}});document.addEventListener('click',function(e){if(!e.target.closest('.turun'))tutup();if(!e.target.closest('.atas'))menuHP(false)});

/* kartu. Lebarnya dibagi habis (12 bagian), sehingga tidak ada kotak kosong di baris terakhir. */
var kartu=function(a,n,datar){var siap=a.status==='siap',u=siap&&a.utama&&!datar;
 if(u)return '<a class="kt utm" style="--n:'+n+';--p:'+a.latar+'" href="'+alamat(a)+'"><div class="is"><h3>'+bersih(a.nama)+'</h3><p>'+bersih(a.ket)+'</p><span class="tb">Buka</span></div><div class="gb">'+gambar[a.utama]+'</div></a>';
 return '<a class="kt'+(n>4?' rebah':'')+'" style="--n:'+n+';--p:'+a.latar+'" href="'+alamat(a)+'"><div class="ub">'+ikon(a.ikon)+'</div><div class="is"><h3>'+bersih(a.nama)+'</h3><p>'+bersih(a.ket)+'</p><div class="kaki2"><span>'+bersih(a.perangkat)+'</span>'+(siap?'<b style="color:var(--utama)">Buka</b>':'<span class="lencana">Disiapkan</span>')+'</div></div></a>'};
var bagi=function(n,k){var r=Math.ceil(n/k),h=[];for(var i=0;i<n%r;i++)h.push(Math.ceil(n/r));while(h.length<r)h.push(Math.floor(n/r));return h};
var susun=function(rak,x,datar){var k=innerWidth>1080?4:innerWidth>640?3:1,s=datar?[]:x.filter(function(a){return a.status==='siap'&&a.utama}),b=x.filter(function(a){return s.indexOf(a)<0}),h='',isi=function(a,n){return kartu(a,n,datar)};
 if(s.length%2&&k===4&&b.length&&b.length!==3){var a=s.pop();h=kartu(a,b.length===1?8:6)+b.splice(0,b.length===1?1:2).map(function(o,i,z){return kartu(o,z.length===1?4:3)}).join('')}
 var w=k===4?2:1;h=s.map(function(a,i){return kartu(a,w===1||(s.length%2&&i===s.length-1)?12:6)}).join('')+h;
 if(b.length)bagi(b.length,k).forEach(function(n){h+=b.splice(0,n).map(function(a){return isi(a,12/n)}).join('')});rak.innerHTML=h;rak.dataset.k=k};
var ulang=[];addEventListener('resize',function(){ulang.forEach(function(f){f()})});var pantau=function(rak,f){ulang.push(function(){if(+rak.dataset.k!==(innerWidth>1080?4:innerWidth>640?3:1))f()})};

/* halaman depan */
var pr=q('#peran');
if(pr){
 var ps=[{id:'semua',nama:'Semua Alat',ikon:'school',ket:'Untuk Sekolah dan Madrasah'}].concat(D.peran),kini='semua',rak=q('#rak'),kata=q('#kata');
 pr.innerHTML=ps.map(function(p){return '<button type="button" data-p="'+p.id+'">'+ikon(p.ikon)+bersih(p.id==='semua'?'Semua':p.nama)+'</button>'}).join('');if(ps.length>9)pr.style.cssText='grid-auto-flow:row;grid-template-columns:repeat('+(innerWidth>960?Math.ceil(ps.length/2):4)+',minmax(0,1fr))';
 var tampil=function(){var k=kata.value.toLowerCase().split(/\s+/).filter(Boolean),p=cari(ps,kini),x=k.length?urut(D.alat.filter(function(a){var t=[a.nama,a.kerja,a.ket,a.jenis,a.cari,a.bisa.join(' '),a.hasil].join(' ').toLowerCase();return k.every(function(w){return t.indexOf(w)>=0})})):milik(kini);
  q('#judul').textContent=k.length?'Hasil Pencarian':p.id==='semua'?p.nama:'Alat untuk '+p.nama;q('#ket').textContent=k.length?(x.length?x.length+' alat ditemukan.':'Belum ada alat yang cocok.'):p.ket;q('#semua').hidden=!k.length&&kini==='semua';
  qa('#peran button').forEach(function(b){b.setAttribute('aria-pressed',String(!k.length&&b.dataset.p===kini))});
  if(x.length)susun(rak,x);else rak.innerHTML='<div class="kosong">'+ikon('magnifying_glass_tilted_left')+'<div><h3>Alat Tidak Ditemukan</h3><p>Coba kata lain, misalnya presensi atau soal.</p></div></div>'};
 var ke=function(id){kini=id;kata.value='';tampil()},lihat=function(){q('#alat').scrollIntoView()};
 pr.onclick=function(e){var b=e.target.closest('button');if(b){ke(b.dataset.p);history.replaceState(null,'',b.dataset.p==='semua'?location.pathname:'#'+b.dataset.p)}};
 q('#semua').onclick=function(e){e.preventDefault();ke('semua');history.replaceState(null,'',location.pathname)};kata.oninput=function(){kini='semua';tampil()};q('#cari').onsubmit=function(e){e.preventDefault();kata.blur();lihat()};
 qa('.contoh button').forEach(function(b){b.onclick=function(){kata.value=b.textContent;kini='semua';tampil();lihat()}});
 var dari=function(){var h=location.hash.slice(1);if(cari(ps,h)){ke(h);lihat()}};tampil();dari();addEventListener('hashchange',dari);pantau(rak,tampil);qa('a[href="index.html#alat"]').forEach(function(a){a.addEventListener('click',function(){ke('semua')})});
 var bln=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
 q('#kbr').innerHTML=D.kabar.slice(0,3).map(function(k){var a=cari(D.alat,k.alat),t=k.tanggal.split('-');return '<li><a href="'+alamat(a)+'"><span class="ub" style="--p:'+a.latar+'">'+ikon(a.ikon)+'</span><span><time datetime="'+k.tanggal+'">'+(+t[2])+' '+bln[t[1]-1]+' '+t[0]+'</time><p>'+bersih(k.isi)+'</p></span></a></li>'}).join('');
}
/* halaman satu alat: alat.html#id */
if(q('#satu')){var isi=function(){var a=cari(D.alat,location.hash.slice(1));if(!a){location.replace('index.html#alat');return}if(a.halaman){location.replace(a.halaman);return}
 document.title=a.nama+', Diqeast Education';q('.kop').style.setProperty('--p',a.latar);q('#nama').textContent=a.nama;q('#ket').textContent=a.ket;q('#gbr').src='img/ikon/'+a.ikon+'.webp';q('#aksi').innerHTML=a.status==='siap'&&a.buka?'<a class="tb" href="'+a.buka+'">Buka '+bersih(a.nama)+'</a>':'<span class="tb mati">Sedang Disiapkan</span><a class="tb g" href="index.html#alat">Lihat Alat Lain</a>';
 q('#fak').innerHTML=[['Untuk',a.peran.map(function(p){return cari(D.peran,p).nama}).join(', ')],['Perangkat',a.perangkat],a.jenjang?['Jenjang',a.jenjang]:['Internet',a.internet],['Hasil',a.hasil]].map(function(f){return '<div><span>'+f[0]+'</span><b>'+bersih(f[1])+'</b></div>'}).join('');
 q('#bisa').innerHTML=a.bisa.map(function(b){return '<li>'+ikon('check_mark_button')+'<b>'+bersih(b)+'</b></li>'}).join('');
 var dekat=D.alat.filter(function(x){return x!==a&&x.peran.some(function(p){return a.peran.indexOf(p)>=0})}),lain=D.alat.filter(function(x){return x!==a&&dekat.indexOf(x)<0}),k=innerWidth>1080?4:3;susun(q('#rak'),urut(dekat).concat(urut(lain)).slice(0,k),true);scrollTo(0,0)};isi();addEventListener('hashchange',isi);pantau(q('#rak'),isi)}
else if(q('#terkait')){var tk=q('#terkait'),r2=function(){var a=cari(D.alat,tk.dataset.id);susun(tk,urut(D.alat.filter(function(x){return x!==a&&x.peran.some(function(p){return a.peran.indexOf(p)>=0})})).slice(0,innerWidth>1080?4:3),true)};r2();pantau(tk,r2)}

/* tombol unduh: alamat berkas terbaru dibaca dari kabar.json; bila gagal, tombol membuka halaman unduhan GitHub */
var tUnduh=qa('[data-unduh]');if(tUnduh.length&&window.fetch)fetch('kabar.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(k){tUnduh.forEach(function(e){var b=k[e.getAttribute('data-unduh')],u=b&&b.url;if(u&&u.indexOf('https://github.com/hiddiq56-hash/administrasi-guru-digital/releases/download/')===0)e.href=u})}).catch(function(){});

/* halaman video-tutorial.html: ketuk satu baris, videonya diputar di layar; #3 langsung menyiapkan video ketiga */
var lv=q('#layarv');if(lv){var br=qa('.vid a'),nv=0,tanda=function(n){nv=n;br.forEach(function(a,i){if(i===n)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})},
 siap=function(n){tanda(n);lv.innerHTML='<img src="img/video/'+(n+1)+'.webp" width="480" height="853" alt=""><button type="button" aria-label="Putar Video"></button>'},
 putar=function(n){tanda(n);lv.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+br[n].getAttribute('data-video')+'?autoplay=1&playsinline=1&rel=0" title="'+q('b',br[n]).textContent+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>'};
 lv.onclick=function(){putar(nv)};br.forEach(function(a,i){a.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();putar(i);var r=lv.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight)scrollTo({top:Math.max(0,scrollY+r.top-90),behavior:'smooth'})})});
 var pilih=function(){var n=+location.hash.slice(1);siap(n>0&&n<=br.length?n-1:0)};pilih();addEventListener('hashchange',pilih)}
})();
