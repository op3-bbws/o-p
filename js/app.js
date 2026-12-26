const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const me=JSON.parse(localStorage.getItem('me')||'null'),get=f=>fetch('data/'+f+'.json').then(r=>r.json());
const tugas=()=>JSON.parse(localStorage.getItem('tugas')||'[]'),saveT=t=>localStorage.setItem('tugas',JSON.stringify(t));
const atasan=r=>['Admin','Pimpinan','Staf Pengamat'].includes(r);
const lihat=x=>['Admin','Pimpinan'].includes(me.role)||(me.role=='Staf Pengamat'?x.di.includes(me.di):x.u==me.id);
function db(mode,fn){return new Promise((ok,no)=>{const o=indexedDB.open('op',1);o.onupgradeneeded=()=>o.result.createObjectStore('lap',{keyPath:'id'});o.onerror=no;o.onsuccess=()=>{const t=o.result.transaction('lap',mode),q=fn(t.objectStore('lap'));t.oncomplete=()=>ok(q.result);t.onerror=no}})}
function shell(on){if(!me){location.href='login.html';return}
document.body.insertAdjacentHTML('beforeend','<nav>'+[['home','house','Home'],['maps','map','Maps'],['presensi','scan-face','Presensi'],['form','clipboard-list','Form'],['profil','user','Profil']].map(([p,i,l])=>`<a class="${p==on?'on':''}" href="${p}.html"><i data-lucide="${i}"></i>${l}</a>`).join('')+'</nav>');window.lucide&&lucide.createIcons()}
const avatar=u=>u.foto?`<img src="${esc(u.foto)}" alt="">`:`<div class="ava">${esc(u.nama[0])}</div>`;
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');