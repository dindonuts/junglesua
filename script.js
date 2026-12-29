
const L=[];let k='';DATA.trim().split('\n').forEach(r=>{if(r[0]==='#')k=r.slice(1);else{const [j,p,h]=r.split('|');L.push({i:L.length,k,j,p,h})}});
const $=s=>document.querySelector(s),m=$('#m'),d=$('#d'),K=[...new Set(L.map(x=>x.k))];
let S={baca:[],fav:[],xp:0};try{S={...S,...JSON.parse(localStorage.getItem('jsa')||'{}')}}catch(e){}
const simpan=()=>{try{localStorage.setItem('jsa',JSON.stringify(S))}catch(e){}};
const acak=n=>Math.random()*n|0;
const kartu=(x,n)=>`<button class="card" data-i="${x.i}" style="animation-delay:${Math.min(n,12)*40}ms"><h3>${x.j}</h3><small>${x.k}${S.baca.includes(x.i)?' ✅':''}${S.fav.includes(x.i)?' ⭐':''}</small></button>`;
const rinci=t=>{const [a,b,c,e]=D[t].split('~');return `<h3>Kenali dan siapkan</h3><p>${a}</p><h3>Langkah</h3><ol>${b.split('; ').map(s=>`<li>${s}</li>`).join('')}</ol><h3>Jangan</h3><p>${c}</p><h3>Cari bantuan</h3><p>${e}</p>`};
MORE.trim().split('\n').forEach(r=>{const [k,j,p,x]=r.split('|');D[j]=x;L.push({i:L.length,k,j,p,h:x.split('~')[2]});if(!K.includes(k))K.push(k)});
function buka(i){const x=L[i];d.innerHTML=`<small>${x.k}</small><h2>${x.j}</h2><p>${x.p}</p>${D[x.j]?rinci(x.j):`<p><b>Hindari:</b> ${x.h}.</p>`}<button class="btn" id="s"></button><button class="btn" id="f"></button><button class="btn" id="t">Tutup</button>`;
const gambar=()=>{$('#s').textContent=S.baca.includes(i)?'✅ Sudah dipelajari':'Tandai selesai';$('#f').textContent=S.fav.includes(i)?'⭐ Favorit':'Simpan favorit'};
$('#s').onclick=()=>{if(!S.baca.includes(i)){S.baca.push(i);S.xp+=10;simpan();gambar()}};
$('#f').onclick=()=>{S.fav=S.fav.includes(i)?S.fav.filter(v=>v!==i):[...S.fav,i];simpan();gambar()};
$('#t').onclick=()=>d.close();gambar();d.showModal()}
d.onclose=()=>{if(location.hash!=='#kuis'&&location.hash!=='#kartu')tampil()};
m.addEventListener('click',e=>{const c=e.target.closest('[data-i]');if(c)buka(+c.dataset.i)});
function kuis(){const x=L[acak(L.length)],o=[x];while(o.length<3){const y=L[acak(L.length)];if(y.k===x.k&&!o.includes(y))o.push(y)}o.sort(()=>Math.random()-.5);
m.innerHTML=`<h1>Kuis</h1><p>XP: <b id="xp">${S.xp}</b></p><h2>Penjelasan yang tepat untuk “${x.j}”?</h2><div class="grid">${o.map((y,n)=>`<button class="card" style="animation-delay:${n*120}ms">${y.p}</button>`).join('')}</div><p id="h"></p><button class="btn" id="n">Soal berikutnya</button>`;
let selesai=false;m.querySelectorAll('.grid button').forEach((b,n)=>b.onclick=()=>{if(selesai)return;selesai=true;const benar=o[n]===x;b.classList.add(benar?'ok':'no');if(benar){S.xp+=5;simpan();$('#xp').textContent=S.xp}else m.querySelectorAll('.grid button')[o.indexOf(x)].classList.add('ok');$('#h').textContent=(benar?'Benar! ':'Belum tepat. ')+'Hindari: '+x.h+'.'});$('#n').onclick=kuis}
function kilat(){const x=L[acak(L.length)];m.innerHTML=`<h1>Kartu kilat</h1><p>Ketuk kartu untuk membaliknya.</p><div class="flip"><div class="in" tabindex="0"><div><small>${x.k}</small><h2>${x.j}</h2></div><div><p>${x.p}</p><p><b>Hindari:</b> ${x.h}.</p></div></div></div><p style="text-align:center"><button class="btn" id="n">Kartu lain</button></p>`;
const f=$('.flip'),b=()=>f.classList.toggle('f');f.onclick=b;f.onkeydown=e=>{if(e.key==='Enter')b()};$('#n').onclick=kilat}
let hal=0;
function buku(arah){const x=L[hal],b=K.indexOf(x.k),ik=x.k.split(' ')[0],nama=x.k.slice(ik.length+1),d=D[x.j]&&D[x.j].split('~');
const kotak=d?`<div class="kotak"><b>Perhatikan</b><ul><li>${d[2]}</li><li>${d[3]}</li></ul></div>`:`<div class="kotak"><b>Hindari</b><ul><li>${x.h}</li></ul></div>`;
m.innerHTML=`<p style="text-align:center"><select id="isi" aria-label="Daftar isi">${K.map((k,i)=>`<option value="${i}"${i===b?' selected':''}>Bab ${i+1}: ${k}</option>`).join('')}</select></p>
<div class="buku ${arah||''}"><section class="kiri"><span class="no">${b+1}</span><div class="gambar"><span>${ik}</span><i></i><i></i><i></i><i></i></div><h2>${x.j}</h2><p>${x.p}</p></section>
<section class="kanan"><small>${nama}</small>${d?`<h3>Yang disiapkan</h3><p>${d[0]}</p><h3>Langkah demi langkah</h3><ol>${d[1].split('; ').map(s=>`<li>${s}</li>`).join('')}</ol>`:`<h3>Intinya</h3><p>${x.p}</p>`}${kotak}<footer>Halaman ${hal+1} dari ${L.length}</footer></section></div>
<p style="text-align:center"><button class="btn" id="mundur">Sebelumnya</button><button class="btn" id="maju">Berikutnya</button></p>`;
$('#isi').onchange=e=>{hal=L.findIndex(y=>y.k===K[e.target.value]);buku('maju')};
$('#maju').onclick=()=>balik(1);$('#mundur').onclick=()=>balik(-1)}
function balik(n){const urut=[...L].sort((a,b)=>K.indexOf(a.k)-K.indexOf(b.k)||a.i-b.i),p=urut.indexOf(L[hal]);hal=urut[(p+n+urut.length)%urut.length].i;buku(n>0?'maju':'mundur')}
addEventListener('keydown',e=>{if(location.hash==='#buku'&&e.target.tagName!=='SELECT'){if(e.key==='ArrowRight')balik(1);if(e.key==='ArrowLeft')balik(-1)}});
function tampil(){const h=location.hash.slice(1)||'beranda';document.querySelectorAll('nav a').forEach(a=>a.className=a.hash==='#'+h?'on':'');m.style.animation='none';m.offsetWidth;m.style.animation='';
if(h==='bab'){m.innerHTML='<h1>Bab lengkap</h1><p>Ketuk judul untuk membuka.</p>'+BAB.map(([j,g,s])=>`<details class="card" style="display:block;margin:12px 0;cursor:auto;transform:none"><summary style="cursor:pointer"><b>${j}</b></summary><div style="text-align:center">${g}</div>${s.map(([a,p])=>`<h3>${a}</h3><ul>${p.map(x=>`<li>${x}</li>`).join('')}</ul>`).join('')}</details>`).join('')+K.filter(k=>L.some(x=>x.k===k&&D[x.j])).map(k=>`<h2>${k}</h2>`+L.filter(x=>x.k===k&&D[x.j]).map(x=>`<details class="card" style="display:block;margin:8px 0;cursor:auto;transform:none;animation:none"><summary style="cursor:pointer"><b>${x.j}</b></summary><p>${x.p}</p>${rinci(x.j)}</details>`).join('')).join('');return}
if(h==='buku')return buku();if(h==='kuis')return kuis();if(h==='kartu')return kilat();
if(h==='pustaka'){m.innerHTML=`<h1>Pustaka ${L.length} materi</h1><input id="q" type="search" placeholder="Cari, misalnya: air" aria-label="Cari"><select id="c" aria-label="Kategori"><option value="">Semua kategori</option>${K.map(x=>`<option>${x}</option>`).join('')}</select><select id="st" aria-label="Status"><option value="">Semua status</option><option value="f">Favorit</option><option value="b">Belum dipelajari</option></select><div class="grid" id="r"></div>`;
const cari=()=>{const q=$('#q').value.toLowerCase(),c=$('#c').value,s=$('#st').value;$('#r').innerHTML=L.filter(x=>(x.j+x.p+x.h+x.k).toLowerCase().includes(q)&&(!c||x.k===c)&&(!s||(s==='f'?S.fav.includes(x.i):!S.baca.includes(x.i)))).map(kartu).join('')||'Tidak ada yang cocok. Coba kata lain.'};['q','c','st'].forEach(i=>$('#'+i).oninput=cari);return cari()}
const hari=L[Math.floor(Date.now()/864e5)%L.length],n=S.baca.length;
m.innerHTML=`<section class="hero">${[5,22,48,70,90].map((p,i)=>`<span class="leaf" style="left:${p}%;animation-delay:${i*1.7}s">🍃</span>`).join('')}<h1>Jungle Survival Academy</h1><p>Pelajari keterampilan, pahami alam, selalu siap.</p><a class="btn" href="#buku">Buka buku</a></section><p><b>Darurat:</b> 112 (umum, cakupan tiap daerah bisa berbeda), 119 (ambulans), 115 (Basarnas). Materi ini tidak menggantikan pelatihan atau tenaga medis.</p><h2>Progres: ${['Pemula','Penjelajah','Ranger','Ahli'][Math.min(3,S.xp/250|0)]}, ${S.xp} XP</h2><progress max="${L.length}" value="${n}"></progress><p>${n} dari ${L.length} materi dipelajari</p><h2>Pengetahuan hari ini</h2><div class="grid">${kartu(hari,0)}</div><h2>Jelajahi kategori</h2><div class="grid">${K.map((x,i)=>`<button class="card" data-k="${i}" style="animation-delay:${i*60}ms"><h3>${x}</h3><small>${L.filter(y=>y.k===x).length} materi</small></button>`).join('')}</div>`;
m.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{location.hash='pustaka';setTimeout(()=>{$('#c').value=K[b.dataset.k];$('#c').oninput()},50)})}
addEventListener('hashchange',tampil);tampil();
