"""Révisions : tout ce qui n'est pas une explication se fabrique ici, à partir du LaTeX (lu, jamais modifié).

  construire.py lire <cours> <partie>   le texte à expliquer, sans le superflu, avec les identifiants (R12, R12e…)
  construire.py <cours>                 la page systeme/site/revisions/<cours>/index.html
  construire.py                         tous les cours publiés

Un cours = cours/<nom>/cours.json (livre, source, publie) + 1.js, 2.js… (ses explications, une partie par fichier)."""
import re,json,pathlib,shutil,sys
from collections import Counter
ICI=pathlib.Path(__file__).resolve().parent
RACINE=ICI.parents[2]
SITE=RACINE/"systeme/site/revisions"
ROMAINS="I II III IV V VI VII VIII IX X XI XII XIII XIV XV".split()
kinds=dict(defn="Définition",thm="Théorème",prop="Proposition",propriete="Propriété",corol="Corollaire",lemme="Lemme")
def arg(s,i):
    assert s[i]=="{";d=0
    for j in range(i,len(s)):
        if s[j]=="{" and s[j-1]!="\\":d+=1
        if s[j]=="}" and s[j-1]!="\\":
            d-=1
            if d==0:return s[i+1:j],j+1
def tex(t):
    while "\\texorpdfstring" in t:
        i=t.index("\\texorpdfstring");a,j=arg(t,i+15);_,j=arg(t,j);t=t[:i]+a+t[j:]
    # une suite de calculs alignés écrite dans la ligne déborde sur téléphone : on la met à part (elle défile)
    return re.sub(r"\$\\begin\{aligned\}\[t\](.*?)\\end\{aligned\}\$",lambda m:"\\[\\begin{aligned}"+m[1]+"\\end{aligned}\\]",t,flags=re.S)
def macros(L):
    t=(L/"main.tex").read_text();o={}
    for m in re.finditer(r"^\\(?:re|provide)?(?:new)?command\{\\(\w+)\}(?:\[\d\])?(?=\{)",t,re.M):
        b=arg(t,m.end())[0]
        if len(b)<120 and not re.search(r"\\(par|vspace|color|textcolor|needspace|noindent|orig|hfill|textbf|draw|tcb)",b) and m[1] not in("og","fg","le","ge","leq","geq"): o["\\"+m[1]]=b
    return o
def lire(nom):
    """Tout le cours, rangé : énoncés, corps dans l'ordre, cartes."""
    conf=json.loads((ICI/"cours"/nom/"cours.json").read_text());L=RACINE/"cours"/conf["source"]/"latex";img={}
    P=[p for p in ROMAINS if (L/f"corps/{p}.tex").exists()]
    def figs(x):
        def une(m):
            f=pathlib.Path(m[1]);img[f.stem]=f.name;return "\\FIG{%s}{%s}"%(f.stem,(m[2] or "") if m.lastindex and m.lastindex>1 else "")
        x=re.sub(r"\\includegraphics(?:\[[^\]]*\])?\{([^}]*)\}\s*(?:\\\\|\\par)\s*\\textit\{((?:[^{}]|\{[^{}]*\})*)\}",une,x)
        return re.sub(r"\\includegraphics(?:\[[^\]]*\])?\{([^}]*)\}",une,x)
    n=0;box={};toc=[]
    for p in P:
        s=(L/f"corps/{p}.tex").read_text()
        s=re.sub(r"^%.*\n","",s,flags=re.M)
        part=dict(n=p,t=tex(arg(s,s.index("\\section{")+8)[0]),s=[])
        for m in re.finditer(r"\\subsection\{",s): part["s"].append(tex(arg(s,m.end()-1)[0]))
        k=0
        for m in re.finditer(r"\\begin\{(defn|thm|prop|propriete|corol|lemme)\}",s):
            n+=1;k+=1
            t,i=arg(s,m.end());r,i=arg(s,i)
            e=s.index("\\end{%s}"%m[1],i)
            box[r]=dict(k=kinds[m[1]],n=n,t=tex(t),x=figs(s[i:e].strip()),p=p)
        part["c"]=k;toc.append(part)
    def rd(f,p): return (L/f"{f}/{p}.tex").read_text()
    # Le corps du cours, dans l'ordre : titres, énoncés, encadrés, phrases libres, principes et renvois
    seq={};nb={}
    for part in toc:
        p=part["n"];s=rd("corps",p);cid="";cle=None;i=0;libre=""
        pat=re.compile(r"^% \[(R\d+)[^\]]*\]$|\\(section|subsection|subsubsection|principe|renvoipreuve|renvoiexemple|renvoimethode)\{|\\begin\{(defn|thm|prop|propriete|corol|lemme|encadre)\}",re.M)
        while True:
            m=pat.search(s,i);t=(s[i:m.start()] if m else s[i:]).strip()
            if t:
                if cle: seq[cle].append(dict(tx=figs(t),l=[]))
                else: part["i"]=t
            if not m: break
            i=m.end();a=m[2]
            if m[1]: cid=m[1];continue
            if a:
                t,i=arg(s,m.end()-1)
                if a=="subsection": cle=p+"ABCDEFGH"[sum(k[:-1]==p for k in seq)];seq[cle]=[]
                elif a=="subsubsection": seq[cle].append(dict(h=tex(t)))
                elif a=="principe": seq[cle][-1]["p"]=t
                elif a.startswith("renvoi"):
                    if a!="renvoipreuve": _,i=arg(s,i)
                    if "l" not in seq[cle][-1]: seq[cle].append(dict(l=[]))
                    seq[cle][-1]["l"].append([a[6:],t])
            else:
                t,i=arg(s,i);e=s.index("\\end{%s}"%m[3],i)
                if m[3]=="encadre": nb[cid]=nb.get(cid,0)+1;seq[cle].append(dict(e=t,r=cid+"e"+(str(nb[cid]) if nb[cid]>1 else ""),x=figs(s[i:e].strip()),l=[]))
                else: seq[cle].append(dict(r=arg(s,i)[0],l=[]))
                i=e+len("\\end{%s}"%m[3])
    ids=[o["r"] for q in seq.values() for o in q if "r" in o];dbl=[k for k,v in Counter(ids).items() if v>1];assert not dbl,("identifiants en double",dbl)
    assert all(len(part["s"])==sum(k[:-1]==part["n"] for k in seq) for part in toc)
    D=dict(toc=toc,refs={r:b["n"] for r,b in box.items()},seq=seq,box=box)

    # ---- toutes les cartes du chapitre ----
    cards=[];seen={}
    def add(d,r,p,**k):
        key=d+r;seen[key]=seen.get(key,0)+1
        cards.append(dict(d=d,r=r+("-%d"%seen[key] if seen[key]>1 else ""),p=p,**k))
    for p in P:
        s=rd("corps",p);sec="";sb=ss=0;last=None;cid=""
        for m in re.finditer(r"^% \[(R\d+)\]$|\\(section|subsection|subsubsection)\{|\\begin\{(defn|thm|prop|propriete|corol|lemme|encadre)\}",s,re.M):
            if m[1]: cid=m[1];continue
            if m[2]=="subsection": sb+=1;ss=0
            if m[2]=="subsubsection": ss+=1
            if m[2]: last=None;sec=p+("."+"ABCDEFGH"[sb-1] if sb else "")+(f".{ss}" if ss else "");head=tex(arg(s,m.end()-1)[0]);continue
            t,i=arg(s,m.end())
            if m[3]=="encadre":
                x=figs(s[i:s.index("\\end{encadre}",i)].strip());add("Remarques",cid,p,s=sec,k=t,on=last,h=head,x=x)
            else: r,i=arg(s,i);last=r;add("Cours",r,p,s=sec)
        for f,cmd,d in (("preuves","preuve","Preuves"),("exemples","exemple","Exemples"),("methodes","methode","Méthodes")):
            s=re.sub(r"^%.*\n","",rd(f,p),flags=re.M);pat=r"\\begin\{methode\}" if cmd=="methode" else r"^\\%s(?=\{)"%cmd
            ms=list(re.finditer(pat,s,re.M))
            for a,m in enumerate(ms):
                t,i=arg(s,m.end());r,i=arg(s,i);e=s.index("\\end{methode}",i) if cmd=="methode" else (ms[a+1].start() if a+1<len(ms) else len(s))
                add(d,r,p,t=tex(t),x=figs(tex(s[i:e].strip())))
    D["cards"]=cards;D["compte"]=dict(Counter(q["d"] for q in cards))
    par={d:{q["r"] for q in cards if q["d"]==d} for d in ("Preuves","Exemples","Méthodes")}
    liens=[tuple(l) for q in seq.values() for o in q for l in o.get("l",[])]
    for k,d in (("preuve","Preuves"),("exemple","Exemples"),("methode","Méthodes")):
        v={r for a,r in liens if a==k};(v-par[d]) and print(d,": liens cassés",sorted(v-par[d]))
    D.update(slug=nom,titre=conf["livre"],mac=macros(L),img={k:"figures/"+v for k,v in img.items()})
    return D,conf,L

def page(nom):
    D,conf,L=lire(nom);d=ICI/"cours"/nom
    js=(ICI/"outils.js").read_text()+"".join(f.read_text() for f in sorted(d.glob("*.js"),key=lambda f:int(f.stem)))+(ICI/"fin.js").read_text()
    faites={u for u in D["img"] if 'FG["'+u+'"]' in js}
    h=(ICI/"modele.html").read_text().replace("/*TITRE*/",conf["livre"]).replace("/*ANIMS*/",js).replace("/*DATA*/",json.dumps(D,ensure_ascii=False).replace("<","\\u003c"))
    o=SITE/nom;shutil.rmtree(o,ignore_errors=True);o.mkdir(parents=True);(o/"index.html").write_text(h)
    reste=sorted(set(D["img"])-faites)
    for u in reste:
        (o/"figures").mkdir(exist_ok=True);shutil.copy(L/D["img"][u],o/D["img"][u])
    print(nom,D["compte"],f"figures à redessiner : {len(reste)}" if reste else "")

def texte(nom,partie):
    """Ce qu'il faut lire pour écrire partie.js, et rien d'autre."""
    D,conf,L=lire(nom);X=D["box"]
    def net(x):
        x=re.sub(r"\\(etapeajoutee|corrsource|finpreuve|displaystyle|noindent|medskip|smallskip|bigskip)\b(\{\})?|\\seraccrocheA\{[^{}]*\}|\\partieannexe\{.*","",x);return re.sub(r"[ \t]+"," ",re.sub(r"\s*\n\s*","\n",x)).strip()
    k=next(i for i,p in enumerate(D["toc"]) if p["n"]==partie);print(f"# {conf['livre']}, partie {partie} : {D['toc'][k]['t']} → cours/{nom}/{k+1}.js")
    for q,v in D["seq"].items():
        if q[:-1]!=partie: continue
        print(f"## {q[:-1]}.{q[-1]}")
        for o in v:
            if "e" in o: print(f"[{o['r']}] {o['e']} : {net(o['x'])}")
            elif "r" in o: b=X[o["r"]];print(f"[{o['r']}] {b['k']} ({b['t']}) : {net(b['x'])}")
    for d in ("Preuves","Exemples","Méthodes"):
        c=[c for c in D["cards"] if c["d"]==d and c["p"]==partie]
        if c: print("## "+d)
        for c in c: print(f"[{c['r']}] {'' if d=='Preuves' else c['t']+' : '}{net(c['x'])}")

if __name__=="__main__":
    a=sys.argv[1:]
    if a[:1]==["lire"]: texte(a[1],a[2])
    else:
        conf={d.name:json.loads((d/"cours.json").read_text()) for d in sorted((ICI/"cours").iterdir()) if (d/"cours.json").exists()}
        for nom in a: page(nom)
        for nom in [] if a else [n for n,c in conf.items() if c["publie"]]:
            # un cours en erreur garde sa page précédente et n'empêche pas les autres
            try: page(nom)
            except Exception as e: print("ERREUR",nom,":",repr(e)[:300])
        (SITE/"cours.json").write_text(json.dumps({c["livre"]:n for n,c in conf.items() if c["publie"]},ensure_ascii=False)+"\n")
