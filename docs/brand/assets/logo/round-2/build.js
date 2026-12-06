const fs=require('fs');const d='C:/Tessra/docs/brand/assets/logo/round-2/';
const inner=f=>fs.readFileSync(d+f,'utf8').replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'').replace(/<title>.*?<\/title>/,'');
const paper=s=>s.replace(/#24221F/g,'#F4E8D8');
const v=[['A','t-mark-a-faithful.svg','Your sketch, cleaned up','One piece. The top bar with its two legs, the lanyard slot, the flared foot.'],
['B','t-mark-b-keyed.svg','Your sketch, keyed','Same shape, but the stem is a separate piece that plugs into the bar: two halves that fit, the tessera idea.'],
['D','t-mark-d-idcard.svg','ID card','The crossbar is an ID card at real card proportions (1.6 : 1) with the punched lanyard slot. A long stem keeps it reading as a T.'],
['E','t-mark-e-idcard-detail.svg','ID card with details','Same, plus a photo square and two name lines cut into the card, so it reads as an ID at a glance.']];
const sym=v.map(([k,f])=>`<symbol id="m${k}" viewBox="0 0 64 64">${inner(f)}</symbol><symbol id="p${k}" viewBox="0 0 64 64">${paper(inner(f))}</symbol>`).join('');
const sketch=fs.readFileSync('C:/Users/kotak/AppData/Local/Temp/claude/s/988203803202/scratchpad/sketch.b64','utf8');
const tpl=fs.readFileSync('C:/Users/kotak/AppData/Local/Temp/claude/s/988203803202/scratchpad/page.html','utf8');
const cards=v.map(([k,,t,n])=>`<div class="opt${k==='D'?' pick':''}"><div class="big"><svg viewBox="0 0 64 64"><use href="#m${k}"/></svg></div><h3><span class="k">${k}</span> ${t}</h3><p>${n}</p></div>`).join('');
const sizes=v.map(([k,,t])=>`<tr><th scope="row"><span class="k">${k}</span> ${t}</th>${[16,24,48].map(s=>`<td><svg width="${s}" height="${s}" viewBox="0 0 64 64"><use href="#m${k}"/></svg></td>`).join('')}<td class="scr"><svg width="28" height="28" viewBox="0 0 64 64"><use href="#p${k}"/></svg></td></tr>`).join('');
const locks=['B','D','E'].map(k=>`<div class="lock"><svg viewBox="0 0 250 64" role="img" aria-label="TESSRA wordmark using mark ${k} as the T"><use href="#m${k}" width="64" height="64"/><text x="60" y="59" class="wm">ESSRA</text></svg><span class="k">${k}</span></div>`).join('');
fs.writeFileSync('C:/Tessra/docs/brand/logo-round-2.html',tpl.replace('%SYM%',sym).replace('%SKETCH%',sketch).replace('%CARDS%',cards).replace('%SIZES%',sizes).replace('%LOCKS%',locks));
console.log('built');
