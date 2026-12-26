const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:'light'}),p=await c.newPage();p.setDefaultTimeout(4000);p.on('pageerror',e=>console.log('ERR',e.message));
let bad=0;const t=(n,v)=>{if(!v)bad++;console.log(v?'ok ':'NON',n)},W=n=>p.waitForTimeout(n);const cdp=await c.newCDPSession(p);
const T=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type=='touchEnd'?[]:[{x,y}]});
const sw=async(dx,{y=560,x=200,photo,pas=8,ms=16,dy=0}={})=>{await T('touchStart',x,y);for(let i=1;i<=pas;i++){await T('touchMove',x+dx*i/pas,y+dy*i/pas);await W(ms)}if(photo)await p.screenshot({path:photo});await T('touchEnd')};
const H=()=>p.evaluate(()=>location.hash),net=()=>p.evaluate(()=>[document.querySelectorAll('.voile,.partie').length,document.documentElement.scrollWidth-innerWidth].join());
await p.goto(process.env.PAGE);await W(600);
await sw(-150,{photo:'g1.png'});await W(120);await p.screenshot({path:'g2.png'});await W(600);t('glisser vers Cours '+await H(),await H()=='#cours'&&await net()=='0,0');
await sw(150);await W(600);t('glisser retour '+await H(),await H()=='#vue');
await sw(-40,{ms:60});await W(500);t('petit geste : reste',await H()=='#vue'&&await net()=='0,0');
await sw(120);await W(500);t('bord : rien',await H()=='#vue');
await sw(-20,{dy:-300});await W(500);t('défilement vertical intact',await H()=='#vue'&&await p.evaluate(()=>scrollY)>100);
await p.evaluate(()=>scrollTo(0,0));for(const h of['cours','methodes','exercices','demos','cartes']){await sw(-140,{y:700});await W(650);t('→ '+h+' '+await H()+' '+await net(),await H()=='#'+h&&await net()=='0,0')}
t('trait sous le bon onglet',await p.evaluate(()=>{const i=document.querySelector('.tabs.m .trait').getBoundingClientRect(),b=document.querySelector('.tabs.m [aria-current=true]').getBoundingClientRect();return Math.abs(i.left-b.left)<2&&Math.abs(i.width-b.width)<2&&b.right<=391&&b.left>=0}));
await p.screenshot({path:'g3.png'});
await p.click('#st');await W(150);await p.screenshot({path:'g4.png'});await W(500);await p.screenshot({path:'g5.png'});
const pos=async()=>parseInt(await p.innerText('.ltop small'));
await sw(-130,{y:300,photo:'g6.png'});await W(110);await p.screenshot({path:'g7.png'});await W(500);t('carte suivante',await pos()==2&&await net()=='0,0');await sw(130,{y:300});await W(550);t('carte précédente',await pos()==1);
await p.click('[data-m="1"]');await W(500);await p.click('#carte');await W(300);await p.screenshot({path:'g8.png'});await W(500);t('retournée',(await p.innerText('#carte')).includes('On appelle polynôme'));await p.screenshot({path:'g9.png'});
await p.click('[data-r=ok]');await W(600);t('noter passe à la suivante',await pos()==3);await p.click('[data-r=mid]');await W(600);t('noter sans retourner',await pos()==4&&await p.evaluate(()=>Object.keys(JSON.parse(localStorage['revisions.cartes.v1'])).length)==2);
for(let i=0;i<4;i++)await p.click('[data-m="1"]');await W(700);t('clics rapides '+await pos(),await pos()==8&&await net()=='0,0');
await p.click('.ltop [data-go=cartes]');await W(600);t('fermer le lecteur',await H()=='#cartes'&&await net()=='0,0');
await p.click('[data-go=cours]');await W(600);await p.click('[data-part=I]');await W(500);await p.click('[data-sub=A]');await W(500);
const ex=p.locator('.expl > summary').first(),dt=()=>p.evaluate(()=>{const d=document.querySelector('.expl');return[d.open,Math.round(d.getBoundingClientRect().height)].join()});const h0=await dt();await ex.tap();await W(90);const h1=await dt();await W(600);const h2=await dt();await ex.tap();await W(90);const h3=await dt();await W(600);const h4=await dt();t(['explication',h0,h1,h2,h3,h4].join(' '),h4==h0&&h1!=h2&&h3!=h2);
await ex.tap();await W(60);await ex.tap();await W(60);await ex.tap();await W(700);t('taps rapides : ouverte',await dt()==h2);
await p.locator('.chips button').first().tap();await W(130);await p.screenshot({path:'g10.png'});await W(500);t('fiche',await p.locator('#fiche').isVisible());await p.click('#fx');await W(100);await p.screenshot({path:'g11.png'});await W(500);t('fiche fermée',!await p.locator('#fiche').isVisible()&&await H()=='#cours');
await p.locator('.chips button').first().tap();await W(500);await p.click('#fx');await W(60);await p.evaluate(()=>document.querySelector('.chips button').click());await W(600);t('rouvrir pendant la fermeture',await p.locator('#fiche h2').isVisible());await p.keyboard.press('Escape');await W(500);t('Échap',!await p.locator('#fiche').isVisible());
await p.evaluate(()=>scrollTo(0,1400));await W(100);await p.click('[data-go=exercices]');await W(500);const y=await p.evaluate(()=>[Math.round(document.querySelector('.tabs.m').getBoundingClientRect().top),scrollY].join());t('barre d’onglets reste en haut '+y,y.startsWith('0,'));await p.click('[data-go=cours]');await W(600);t('cours là où il était',await p.evaluate(()=>scrollY)==1400);
console.log('temps de rendu',await p.evaluate(()=>{const o=[];for(const h of['vue','cours','methodes','exercices','demos','cartes']){const a=performance.now();location.hash;document.createElement('div');o.push(h)}return o.length}));
console.log('erreurs:',bad);await b.close()})().catch(e=>{console.log('ECHEC',e.message.slice(0,400));process.exit(1)})
