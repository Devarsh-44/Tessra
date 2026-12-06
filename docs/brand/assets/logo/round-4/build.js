// Builds docs/brand/logo-round-4.html from the round-3 SVGs.
const fs=require('fs');const R='C:/Tessra/docs/brand/assets/logo/';
const inner=f=>fs.readFileSync(R+f,'utf8').replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'').replace(/<title>.*?<\/title>/,'');
const uniq=(s,k)=>s.replace(/id="g"/g,`id="g${k}"`).replace(/url\(#g\)/g,`url(#g${k})`);
const marks={I:'round-4/t-i-layout-joined.svg',III:'round-4/t-iii-carved.svg',II:'round-4/t-ii-layout-gap.svg',F2:'round-3/t-f2-ring.svg'};
let sym='';for(const[k,f]of Object.entries(marks)){const s=inner(f);sym+=`<symbol id="m${k}" viewBox="0 0 64 64">${uniq(s,k)}</symbol><symbol id="p${k}" viewBox="0 0 64 64">${uniq(s,'p'+k).replace(/#24221F/g,'#F4E8D8').replace(/fill="#fff"/g,'fill="#fff"')}</symbol>`}
const u=(k,w,p='m')=>`<svg width="${w}" height="${w}" viewBox="0 0 64 64" aria-hidden="true"><use href="#${p}${k}"/></svg>`;
const names={I:'I · ID layout',III:'III · carved T',F2:'Round 3 · lanyard'};const sizes=['I','III','F2'].map(k=>`<tr><th scope="row">${names[k]}</th>${[16,24,48].map(s=>`<td>${u(k,s)}</td>`).join('')}<td class="scr">${u(k,30,'p')}</td></tr>`).join('');
const t=fs.readFileSync(R+'round-4/template.html','utf8');
fs.writeFileSync('C:/Tessra/docs/brand/logo-round-4.html',t.replace('%SYM%',sym).replace('%SIZES%',sizes).replace(/%U\((\w+),(\d+)(?:,(\w))?\)%/g,(m,k,w,p)=>u(k,+w,p||'m')));
console.log('built');
