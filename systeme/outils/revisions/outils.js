const ok=(x,k="on new")=>[x,k];
// À toi d'essayer : l'élève change les nombres
const pf=a=>{let s="";for(let k=a.length-1;k>=0;k--){const c=a[k];if(!c)continue;const m=Math.abs(c),x=k?k>1?"X^{"+k+"}":"X":"";s+=(c<0?"-":s?"+":"")+(m==1&&k?"":m)+x}return s||"0"};
const dg=a=>{for(let k=a.length-1;k>=0;k--)if(a[k])return k;return-1},dt=a=>dg(a)<0?"-\\infty":dg(a);
const mul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]+=x*y));return c};
const par=n=>n<0?`(${n})`:""+n;
const W={};
const nm=(i,k)=>`${["a","P"].includes(k)?"a":"b"}_${i}`;
function crv(z){const f=x=>z.reduce((a,r)=>a*(x-r),1),X0=x=>(x+3.6)/7.2*560,p=[];for(let i=0;i<=180;i++){const x=-3.6+i*.04;p.push(X0(x).toFixed(1)+","+Math.max(-60,Math.min(300,110-f(x)*5)).toFixed(1))}
return`<svg class="gr" viewBox="0 0 560 220" role="img" aria-label="Courbe selon les racines"><path d="M0 110H560" stroke="var(--mut)"/><polyline points="${p.join(" ")}" fill="none" stroke="var(--red)" stroke-width="3"/>${z.map(r=>`<circle cx="${X0(r)}" cy="110" r="10" fill="#e08a00" stroke="var(--bg)" stroke-width="2"/>`).join("")}</svg>`}
const wo=r=>{const w=W[r];return(w.g?crv(w.v.x):"")+T(w.f(w.v))};
const wid=r=>{const w=W[r];if(!w)return"";const c=w.x?w.v.x.map((x,i)=>`<label class="rg"><span>${w.v.x.length>1?w.x[0]+" "+(i+1):w.x[0]} : <b>${x}</b></span><input type="range" id="w-${r}-${i}" data-w="${r}" data-i="${i}" min="${w.x[1]}" max="${w.x[2]}" value="${x}"></label>`).join(""):Object.keys(w.l).map(k=>`<div class="cf">${Object.keys(w.l).length>1?`<b>${k}</b>`:""}${w.v[k].map((x,i)=>`<div><button data-w="${r}" data-k="${k}" data-i="${i}" data-d="1" aria-label="Augmenter">+</button><output>${x}</output><button data-w="${r}" data-k="${k}" data-i="${i}" data-d="-1" aria-label="Diminuer">\u2212</button><small>${km(nm(i,k))}</small></div>`).join("")}</div>`).join("");
return`<details class="try"><summary>À toi : ${w.t[0].toLowerCase()+w.t.slice(1)}</summary>${c}<div class="wo" id="wo-${r}">${wo(r)}</div></details>`};
function wset(r,k,i,x){const w=W[r];w.v[k][i]=Math.max(-9,Math.min(9,x));$("#wo-"+r).innerHTML=wo(r)}
// Calculs détaillés : [ligne, pourquoi]. \z{...} met en valeur ce qui vient de changer.
const G={};
// Énoncés lus morceau par morceau : ce que veut dire chaque symbole
const LE={};
// Là où une phrase suffit, pas d'animation
const TX={};
// ---- Écriture des parties 1.js à 8.js ----
// t : texte ; l : énoncé morceau par morceau ; g : raisonnement ligne par ligne ; v : images animées ; h : indice ; p : indice de la preuve
// Étapes en version courte : [dessin, texte]. Dessin = "formule" | ["formule",…] côte à côte (la dernière en fort) | [["$a$",…],…] tableau | un SVG
const image=v=>Array.isArray(v)?Array.isArray(v[0])&&Array.isArray(v)&&v.every(Array.isArray)&&!["on","was","no","new","on new","new was"].includes(v[0][1])?tl(v):fa(v.map((x,i)=>Array.isArray(x)?x:[x,i==v.length-1?"on new":"was"])):/^\s*</.test(v)?v:fa([[v,"on new"]]);
const etapesDe=l=>l.map(e=>Array.isArray(e)?{v:image(e[0]),t:e[1]}:e);
// Droite graduée : droite(0,20,{pts:[[12,"12"]],sauts:[[0,5,"5"],[5,10,"5"]]})
function droite(a,b,{pts=[],sauts=[],pas=1}={}){const X0=x=>24+(x-a)/(b-a)*512,g=[];for(let i=a;i<=b;i+=pas)g.push(`M${X0(i).toFixed(1)} 104v12`);return`<svg class="gr" viewBox="0 0 560 160" role="img" aria-label="Droite graduée"><path d="M8 110H552${g.join("")}" stroke="var(--mut)" fill="none"/>${sauts.map(([x,y,n])=>{const p=X0(x),q=X0(y),h=Math.min(78,22+Math.abs(q-p)*.35);return`<path class="new" d="M${p} 104Q${(p+q)/2} ${104-h*1.6} ${q} 104" fill="none" stroke="var(--red)" stroke-width="3"/>${n?`<text style="font-size:19px" text-anchor="middle" x="${(p+q)/2}" y="${96-h*.8}">${n}</text>`:""}`}).join("")}${pts.map(([x,n,k])=>`<circle cx="${X0(x)}" cy="110" r="8" fill="${k?"var(--mut)":"#e08a00"}" stroke="var(--bg)" stroke-width="2"/><text style="font-size:19px" text-anchor="middle" x="${X0(x)}" y="142">${n??x}</text>`).join("")}</svg>`}
// Cadran modulo n : cadran(7,[3,5]) met en avant les classes 3 et 5
function cadran(n,on=[],{saut=0}={}){const P=i=>{const t=2*Math.PI*i/n-Math.PI/2;return[160+105*Math.cos(t),130+105*Math.sin(t)]};let l="";if(saut)for(let i=0,k=0;k<n;k++){const j=(i+saut)%n,[a,b]=P(i),[c,d]=P(j);l+=`M${a.toFixed(1)} ${b.toFixed(1)}L${c.toFixed(1)} ${d.toFixed(1)}`;i=j;if(!i)break}return`<svg class="gr" style="max-width:300px" viewBox="0 0 320 262" role="img" aria-label="Cadran modulo ${n}"><circle cx="160" cy="130" r="105" fill="none" stroke="var(--line)" stroke-width="2"/>${l?`<path class="new" d="${l}" fill="none" stroke="var(--red)" stroke-width="2.5"/>`:""}${Array.from({length:n},(_,i)=>{const[x,y]=P(i),o=on.includes(i);return`<circle cx="${x}" cy="${y}" r="19" fill="${o?"var(--band)":"var(--bg)"}" stroke="${o?"var(--band)":"var(--mut)"}" stroke-width="1.5"/><text style="font-size:18px;stroke:none;fill:${o?"#fff":"var(--ink)"}" text-anchor="middle" x="${x}" y="${y+6}">${i}</text>`}).join("")}</svg>`}
const HM={},pose=(k,o)=>{if(o.t)TX[k]=o.t;if(o.l)LE[k]=o.l;if(o.g)G[k]=o.g;if(o.v)AN[k]=etapesDe(o.v)};
const COURS=o=>{for(const r in o){pose(r,o[r]);if(o[r].h)H[r]=o[r].h;if(o[r].p)HP[r]=o[r].p}};
const EXEMPLES=o=>{for(const r in o){pose("x"+r.slice(1),o[r]);if(o[r].q)EXQ[r]=o[r].q;if(o[r].h)HX[r]=o[r].h}};
const METHODES=o=>{for(const r in o){pose("m"+r.slice(1),o[r]);if(o[r].ex)ML[r]=o[r].ex;if(o[r].h)HM[r]=o[r].h}};
const mono=(c,k)=>{const a=Array(k+1).fill(0);a[k]=c;return pf(a)};
// Division posée, terme par terme (coefficients par degré croissant, diviseur unitaire)
function divi(a,b){const n=dg(a),m=dg(b),F=[],q=Array(n-m+1).fill(0),L=(t,p,k)=>[t,...p.slice(0,n+1).reverse().map((c,i)=>c?[`$${mono(c,n-i)}$`,k||""]:["$0$","h"])];
let r=[...a],R=[L("$A$",r)];F.push({v:tl(R),t:`On range les termes par puissances décroissantes, avec un $0$ quand une puissance manque. On divise par $B=${pf(b)}$, dont le terme dominant est $${mono(1,m)}$.`});
while(dg(r)>=m){const d=dg(r),c=r[d],s=Array(n+1).fill(0);b.forEach((x,i)=>s[i+d-m]=x*c);q[d-m]=c;const r2=r.map((x,i)=>x-s[i]);
R=[L("",r).map((c,i)=>i==n-d+1?[c[0],"on"]:c),L("$-$",s,"new was"),L("$=$",r2,"new")];
F.push({v:tl(R)+`<p>Quotient pour l'instant : ${km(pf(q))}</p>`,t:`Le terme dominant est $${mono(c,d)}$. Par quoi multiplier $${mono(1,m)}$ pour l'obtenir ? Par $${mono(c,d-m)}$. On multiplie **tout** $B$ par $${mono(c,d-m)}$, puis on soustrait : le terme en $${mono(1,d)}$ disparaît.`});r=r2}
F.push({v:fa([["Q="+pf(q),"on new"],["R="+pf(r),"on new"]]),t:(dg(r)<0?"Il ne reste rien : le reste est nul.":`Il reste $${pf(r)}$, de degré ${dg(r)}, plus petit que ${m} : on s'arrête.`)+`\\[${pf(a)}=(${pf(b)})(${pf(q)})${dg(r)<0?"":`+(${pf(r)})`}\\]`});return F}
// Tableau de Horner, colonne par colonne (coefficients par degré décroissant)
function horner(a,x){const n=a.length,F=[],s=[a[0]],c=k=>Array(n).fill("").map((_,i)=>k[i]===undefined||k[i]===""?"":`$${k[i]}$`);const px=par(x);
F.push({v:tl([["$P$",...c(a)],["",...c([])],["",[`$${a[0]}$`,"on new"],...c([]).slice(1)]]),t:`Première ligne : les coefficients, du plus haut degré au plus petit, sans oublier les $0$. On descend le premier, $${a[0]}$, tel quel.`});const p=[""];
for(let i=1;i<n;i++){const y=s[i-1]*x;p.push(y);s.push(a[i]+y);F.push({v:tl([["$P$",...c(a)],[`$\\times ${px}$`,...c(p).map((z,k)=>k==i?[z,"on new"]:k?z:"")],["",...c(s).map((z,k)=>k==i?[z,"on new"]:[z,k<i?"was":""])]]),t:`On multiplie le dernier résultat par $${x}$ : $${par(s[i-1])}\\times${px}=${y}$. On l'écrit sous $${a[i]}$, puis on additionne : $${a[i]}+${par(y)}=${s[i]}$.`})}
const q=s.slice(0,-1).reverse();F.push({v:tl([["$P$",...c(a)],[`$\\times ${px}$`,...c(p)],["",...s.map((z,k)=>[`$${z}$`,k==n-1?"on new":"was"])]]),t:`Le dernier nombre est la valeur cherchée : $P(${x})=${s[n-1]}$. Les autres sont les coefficients du quotient par $X${x<0?"+":"-"}${Math.abs(x)}$ : \\[P=(X${x<0?"+":"-"}${Math.abs(x)})(${pf(q)})${s[n-1]?(s[n-1]<0?"":"+")+s[n-1]:""}\\]`});return F}
// Courbes avec points marqués : cb([[f,couleur]],[[x,y,nom]],{x:[a,b],y:[c,d]})
function cb(fs,pts=[],{x:[a,b]=[-3,3],y:[c,d]=[-4,4],lab="Courbe"}={}){const X0=x=>(x-a)/(b-a)*560,Y0=y=>(d-y)/(d-c)*250;let g="";for(let i=Math.ceil(a);i<=b;i++)g+=`M${X0(i)} ${Y0(0)-4}v8`;
return`<svg class="gr" viewBox="0 0 560 250" role="img" aria-label="${lab}"><path d="M0 ${Y0(0)}H560${a<0&&b>0?`M${X0(0)} 0V250`:""}${g}" stroke="var(--mut)" fill="none"/>${fs.map(([f,k="var(--red)",e])=>{let p="",on=0;for(let i=0;i<=280;i++){const x=a+(b-a)*i/280,y=f(x);if(!isFinite(y)||y>d+3*(d-c)||y<c-3*(d-c)){on=0;continue}p+=(on?"L":"M")+X0(x).toFixed(1)+" "+Y0(y).toFixed(1);on=1}return`<path d="${p}" fill="none" stroke="${k}" stroke-width="3" ${e?'stroke-dasharray="7 6"':""}/>`}).join("")}${pts.map(([x,y,n])=>`<g class="new"><circle cx="${X0(x)}" cy="${Y0(y)}" r="8" fill="#e08a00" stroke="var(--bg)" stroke-width="2"/>${n?`<text x="${Math.min(X0(x)+12,470)}" y="${Y0(y)-12}">${n}</text>`:""}</g>`).join("")}</svg>`}
// Plan complexe : plan([[re,im,nom,classe]],{cercle:1})
function plan(pts,{cercle=1,axe=0,e=1.6}={}){const X0=x=>160+x*100/e*1.5,Y0=y=>150-y*100/e*1.5;return`<svg class="gr" style="max-width:320px" viewBox="0 0 320 300" role="img" aria-label="Plan complexe"><path d="M0 150H320M160 0V300" stroke="var(--mut)"/>${cercle?`<circle cx="160" cy="150" r="${150/e*cercle}" fill="none" stroke="var(--line)" stroke-width="2"/>`:""}${pts.map(([x,y,n,k])=>`<g class="${k?"new":""}">${axe&&k&&y?`<path d="M${X0(x)} ${Y0(y)}V${Y0(-y)}" stroke="var(--red)" stroke-dasharray="5 5"/>`:""}<circle cx="${X0(x)}" cy="${Y0(y)}" r="8" fill="${k?"#e08a00":"var(--mut)"}" stroke="var(--bg)" stroke-width="2"/><text style="font-size:19px" x="${X0(x)+(x<-.3?-14:12)}" y="${Y0(y)+(y<0?24:-11)}" text-anchor="${x<-.3?"end":"start"}">${n.replace(/\^\((.*?)\)/,'<tspan dy="-8" style="font-size:14px">$1</tspan>')}</text></g>`).join("")}</svg>`}
const FG={};
// Courbe avec axes gradués, points et tracé animé (figures redessinées) : FG["nom-du-fichier-sans-extension"]=()=>graph(...)
const VI="light-dark(#6b4a8c,#c9a8ee)",BL="light-dark(#2f6596,#8fc1ee)",VE="light-dark(#a4551e,#ffb07a)";
function graph(cs,pts,lab,{y0=-1.5,y1=1.6,w=420,h=230}={}){const x0=-.5,x1=4.7,X=x=>(x-x0)/(x1-x0)*w,Y=y=>h-(y-y0)/(y1-y0)*h,id="c"+(graph.n=(graph.n||0)+1);
return`<svg class="fg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab||"Courbe"}"><defs><clipPath id="${id}"><rect width="${w}" height="${h}"/></clipPath></defs><g stroke="var(--ink)" stroke-width="1.6" fill="var(--ink)"><path fill="none" d="M4 ${Y(0)}H${w-6}M${X(0)} ${h-3}V8${[1,2,3,4].map(k=>`M${X(k)} ${Y(0)-4}v8`).join("")}M${X(0)-4} ${Y(1)}h8M${X(0)-4} ${Y(-1)}h8"/><path d="M${w-2} ${Y(0)}l-11 -5v10zM${X(0)} 2l-5 11h10z"/></g><g class="ax">${[1,2,3,4].map(k=>`<text x="${X(k)+5}" y="${Y(0)+19}">${k}</text>`).join("")}<text x="${X(0)-15}" y="${Y(1)+5}">1</text></g><g clip-path="url(#${id})">${cs.map(({f,c=VI,d,k=0,o})=>{let p="";for(let x=x0;x<=x1+.001;x+=.04)p+=(p?"L":"M")+X(x).toFixed(1)+" "+Math.max(-300,Math.min(600,Y(f(x)))).toFixed(1);return`<path class="${d?"fd":"tr1"}" ${d?'stroke-dasharray="7 6"':'pathLength="1"'} style="animation-delay:${k}s;${o?`opacity:${o}`:""}" d="${p}" fill="none" stroke="${c}" stroke-width="2.6"/>`}).join("")}</g>${pts.map(([x,y],i)=>`<circle class="pt" style="animation-delay:${.15*i}s" cx="${X(x)}" cy="${Y(y)}" r="5.5" fill="#b3282d" stroke="var(--bg)" stroke-width="1.5"/>`).join("")}</svg>`}
const leg=(c,t)=>`<div class="lg" style="color:${c}">${km(t)}</div>`;
// Énoncés seulement : ANIME({R12:[R`phrase`,[dessin,texte],…]})
const ANIME=o=>{for(const r in o){const[t,...v]=o[r];if(t)TX[r]=t;AN[r]=etapesDe(v)}};
const o1=(x,k="on new")=>[x,k];
