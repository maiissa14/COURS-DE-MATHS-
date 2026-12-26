for(const r in G)AN["g"+r]=G[r].map((_,i)=>({v:`<ol class="calc">${G[r].slice(0,i+1).map((l,k)=>`<li class="${k==i?"now new":""}">${km(l[0],true)}</li>`).join("")}</ol>`,t:G[r][i][1]}));
for(const r in LE)AN["l"+r]=LE[r].map((_,i)=>({v:`<ol class="calc">${LE[r].slice(0,i+1).map((l,k)=>`<li class="${k==i?"now new":""}">${km(l[0],true)}</li>`).join("")}</ol>`,t:LE[r][i][1]}));
// La preuve détaillée (g) ne s'affiche qu'avec la preuve ; sous un énoncé qui en a une, on explique l'énoncé (t, l, v)
const src=(r,a)=>a==r&&D.pr[r]?null:G[r]?r:G[a]?a:null;
const has=(r,a)=>S[a]||TX[a]||LE[r]||src(r,a)||AN[a];
const deux=(r,a)=>{const l=a==r&&LE[r],g=src(r,a);return(TX[a]?`<p>${T(TX[a])}</p>`:"")+(l?anim("l"+r,"L'énoncé, morceau par morceau"):"")+(g?anim("g"+g,X[g]?.k=="Définition"?"D'où ça vient":"Le raisonnement en détail"):"")+(AN[a]?anim(a,g||l?"Sur un exemple":"Pas à pas"):"")};
for(const c of C)c.h=({Cours:H,Preuves:HP,Exemples:HX,Méthodes:HM}[c.d]||{})[c.r];
