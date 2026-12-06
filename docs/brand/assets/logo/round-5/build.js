// Builds docs/brand/logo-round-5.html from the round-5 SVGs.
const fs=require('fs');const R='C:/Tessra/docs/brand/assets/logo/';
const inner=f=>fs.readFileSync(R+f,'utf8').replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'').replace(/<title>.*?<\/title>/,'');
const uniq=(s,k)=>s.replace(/id="(g|cut)"/g,(m,a)=>`id="${a}${k}"`).replace(/url\(#(g|cut)\)/g,(m,a)=>`url(#${a}${k})`);
const marks={K:'tessra-mark.svg',T3:'round-5/t3-tslot-centred.svg',T4:'round-5/t4-gap.svg',T5:'round-5/t5-gap-bold.svg',T6:'round-5/t6-gap-short.svg'};
let sym='';for(const[k,f]of Object.entries(marks)){const s=inner(f);sym+=`<symbol id="m${k}" viewBox="0 0 64 64">${uniq(s,k)}</symbol><symbol id="p${k}" viewBox="0 0 64 64">${uniq(s,'p'+k).replace(/#24221F/g,'#F4E8D8').replace(/fill="#fff"/g,'fill="#fff"')}</symbol>`}
const u=(k,w,p='m')=>`<svg width="${w}" height="${w}" viewBox="0 0 64 64" aria-hidden="true"><use href="#${p}${k}"/></svg>`;
const names={K:'Your pick · keyed',T3:'T3 · T-slot',T5:'T5 · T in the gap'};const sizes=['K','T3','T5'].map(k=>`<tr><th scope="row">${names[k]}</th>${[16,24,48].map(s=>`<td>${u(k,s)}</td>`).join('')}<td class="scr">${u(k,30,'p')}</td></tr>`).join('');
const t=fs.readFileSync(R+'round-5/template.html','utf8');
fs.writeFileSync('C:/Tessra/docs/brand/logo-round-5.html',t.replace('%SYM%',sym).replace('%SIZES%',sizes).replace(/%U\((\w+),(\d+)(?:,(\w))?\)%/g,(m,k,w,p)=>u(k,+w,p||'m')));
console.log('built');
