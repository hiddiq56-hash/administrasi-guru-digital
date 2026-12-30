/* Penghitung pengunjung. Hanya mengirim halaman, jenis perangkat, dan apakah hari ini sudah dihitung. Bila gagal, halaman tetap normal. */
(function(){
var A=window.HITUNG_UJI||(/(^|\.)diqeast\.my\.id$/.test(location.hostname)?'https://pengunjung.diqeast.workers.dev':'');
if(!A||navigator.webdriver&&!window.HITUNG_UJI||window.top!==window||!window.fetch)return;
var u=navigator.userAgent,d=/iPad|Tablet|PlayBook|Silk/i.test(u)||/Android/i.test(u)&&!/Mobile/i.test(u)||/Macintosh/.test(u)&&navigator.maxTouchPoints>1?'tablet':/Mobi|Android|iPhone|iPod/i.test(u)?'hp':'laptop';
var tab='',h=location.pathname.replace(/\/demo$/,'/demo/'),jam,sibuk=false;while(tab.length<16)tab+=Math.random().toString(36).slice(2);tab=tab.slice(0,16);
var hariIni=function(){return new Date(Date.now()+324e5).toISOString().slice(0,10)};
var baca=function(){var x=null;try{x=JSON.parse(localStorage.getItem('dq-kunjung'))}catch(e){}return x&&x.t===hariIni()&&Array.isArray(x.h)?x:{t:hariIni(),h:[]}};
/* Bila peramban menolak penyimpanan, kunjungannya tidak dihitung supaya tidak terhitung berulang. */
var bisa=function(){try{localStorage.setItem('dq-uji','1');localStorage.removeItem('dq-uji');return true}catch(e){return false}}();
/* Kolom Statistik Pengunjung di kaki halaman; hanya ada bila dinyalakan di Kasir. */
var S=[['Sedang Online','kini'],['Hari Ini','hari'],['Kemarin','kemarin'],['Bulan Ini','bulan'],['Total','total']];
var buat=function(n,isi,k){var e=document.createElement(n);if(isi)e.textContent=isi;if(k)e.className=k;return e};
var tulis=function(j){var w=document.querySelector('.kaki>.w'),p=document.querySelector('.stp');if(!w)return;
 if(!j||!j.tampil||!S.every(function(s){return Number.isInteger(j[s[1]])&&j[s[1]]>=0})){if(p)p.remove();return}
 if(!p){p=buat('div','','d stp');p.appendChild(buat('b','Statistik Pengunjung'));var l=buat('dl');S.forEach(function(s,i){var d=buat('div');d.appendChild(buat('dt',s[0],i?'':'hidup'));d.appendChild(buat('dd'));l.appendChild(d)});p.appendChild(l);w.appendChild(p)}
 S.forEach(function(s,i){p.querySelectorAll('dd')[i].textContent=String(j[s[1]]).replace(/\B(?=(\d{3})+$)/g,'.')})};
var lapor=function(){if(sibuk||document.visibilityState!=='visible')return;sibuk=true;var x=baca(),b=bisa&&!x.h.length?1:0,p=bisa&&x.h.indexOf(h)<0?1:0;
 fetch(A+'/lapor',{method:'POST',body:JSON.stringify({t:tab,h:h,d:d,b:b,p:p}),credentials:'omit',referrerPolicy:'no-referrer'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(p){var y=baca();if(y.h.indexOf(h)<0)y.h.push(h);try{localStorage.setItem('dq-kunjung',JSON.stringify(y))}catch(e){}}tulis(j)}).catch(function(){}).then(function(){sibuk=false})};
var pergi=function(){try{navigator.sendBeacon(A+'/lapor',JSON.stringify({t:tab,x:1}))}catch(e){}};
var mulai=function(){clearInterval(jam);lapor();jam=setInterval(lapor,window.HITUNG_JEDA||6e4)};
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')mulai();else{clearInterval(jam);pergi()}});
window.addEventListener('pagehide',pergi);mulai();
})();
