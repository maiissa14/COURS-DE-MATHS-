// Toutes les explications d'un coup : formules en erreur, restes de LaTeX, éléments sans explication, indice ou question.
// PAGE=<adresse de la page> node contenu.js
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&console.log('console',m.text().slice(0,200)));
let s=(await (await fetch(process.env.PAGE)).text()).replace('/*TEST*/','window.__T={D,L,AN,TX,LE,G,H,HP,HX,HM,EXQ,ML,C,has,FI,FT,plein,X,W};');
await p.route(process.env.PAGE,r=>r.fulfill({contentType:'text/html',body:s}));await p.goto(process.env.PAGE);await p.waitForTimeout(400);
console.log(await p.evaluate(()=>{const{D,L,AN,H,HP,HX,HM,EXQ,ML,C,has,FI,FT,plein}=__T,o=[],d=document.createElement('div'),P=D.toc.map(p=>p.n);d.style.width='358px';document.body.append(d);
const ck=(n,h)=>{d.innerHTML=h;const t=[...d.childNodes].map(x=>x.textContent).join(' ');d.querySelectorAll('.katex,style,script').forEach(x=>x.remove());const m=d.textContent.match(/\\[a-zA-Z]+|undefined|NaN|\*\*|[{}$]/g);if(m)o.push(n+' : '+[...new Set(m)].join(' '))};
for(const k in L)for(const x of L[k])if(x.r)ck(x.r,plein(x.r,x.r));
for(const[q,k]of[['ex','exemple'],['pr','preuve'],['me','methode']])for(const r in D[q]){ck(k+r,FI[k](r)+FT[k](r)+plein(k=='preuve'?(__T.G[r]?r:''):'',k[0].replace('e','x')+r.slice(k=='preuve'?0:1)))}
for(const c of C)ck(c.id,(c.b?c.b():'')+(c.f?c.f():'')+(c.steps||[]).join('').slice(0,0));
const m={};const add=(t,p,r)=>((m[p]=m[p]||{})[t]=(m[p][t]||[])).push(r);
for(const k in L)for(const x of L[k])if(x.r&&!has(x.r,x.r))add('cours',k.slice(0,-1),x.r);
for(const r in D.ex){if(!has('','x'+r.slice(1)))add('exemples',D.ex[r].p,r);if(!EXQ[r])add('questions',D.ex[r].p,r)}
for(const r in D.me)if(!has('','m'+r.slice(1)))add('méthodes',D.me[r].p,r);
for(const r in D.pr)if(!__T.G[r])add('preuves',D.pr[r].p,r);
for(const c of C)if(!c.h&&c.d!='Remarques')add('indices '+c.d,c.p,c.r);
d.remove();return 'formules : '+(__errs.join(' | ')||'ok')+'\nrestes : '+(o.join('\n')||'aucun')+'\nmanque : '+P.map(p=>p+' '+(m[p]?Object.entries(m[p]).map(([k,v])=>k+' '+v.length+(p==P.find(q=>m[q])?' ('+v.join(',')+')':'')).join(', '):'complet')).join('\n')}));await b.close()})().catch(e=>console.log(e.message.slice(0,500)))
