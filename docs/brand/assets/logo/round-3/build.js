// Builds docs/brand/logo-round-3.html from the round-3 SVGs.
const fs=require('fs');const R='C:/Tessra/docs/brand/assets/logo/';
const inner=f=>fs.readFileSync(R+f,'utf8').replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'').replace(/<title>.*?<\/title>/,'');
const uniq=(s,k)=>s.replace(/id="g"/g,`id="g${k}"`).replace(/url\(#g\)/g,`url(#g${k})`);
const marks={F2:'round-3/t-f2-ring.svg',F:'round-3/t-f-strap.svg',G:'round-3/t-g-drops.svg',H:'round-3/t-h-screen.svg',D:'round-2/t-mark-d-idcard.svg'};
let sym='';for(const[k,f]of Object.entries(marks)){const s=inner(f);sym+=`<symbol id="m${k}" viewBox="0 0 64 64">${uniq(s,k)}</symbol><symbol id="p${k}" viewBox="0 0 64 64">${uniq(s,'p'+k).replace(/#24221F/g,'#F4E8D8').replace(/fill="#fff"/g,'fill="#fff"')}</symbol>`}
const u=(k,w,p='m')=>`<svg width="${w}" height="${w}" viewBox="0 0 64 64" aria-hidden="true"><use href="#${p}${k}"/></svg>`;
const sizes=['F2','D'].map(k=>`<tr><th scope="row">${k==='F2'?'New: lanyard':'Before: stand'}</th>${[16,24,48].map(s=>`<td>${u(k,s)}</td>`).join('')}<td class="scr">${u(k,30,'p')}</td></tr>`).join('');
const t=fs.readFileSync(R+'round-3/template.html','utf8');
fs.writeFileSync('C:/Tessra/docs/brand/logo-round-3.html',t.replace('%SYM%',sym).replace('%SIZES%',sizes).replace(/%U\((\w+),(\d+)(?:,(\w))?\)%/g,(m,k,w,p)=>u(k,+w,p||'m')));
console.log('built');
