"""Fabrique systeme/site/revisions/polynomes/index.html : le LaTeX du cours (lu, jamais modifié) + modele.html (la page)
+ polynomes/*.js (explications et animations, une partie par fichier). À relancer après chaque changement : python3 systeme/outils/revisions/construire_polynomes.py"""
import re,json,pathlib
ICI=pathlib.Path(__file__).resolve().parent
RACINE=ICI.parents[2]
L=RACINE/"cours/polynômes/latex"
P="I II III IV V VI VII VIII".split()
kinds=dict(defn="Définition",thm="Théorème",prop="Proposition",propriete="Propriété",corol="Corollaire")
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
    return t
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
        box[r]=dict(k=kinds[m[1]],n=n,t=tex(t),x=s[i:e].strip(),p=p)
    part["c"]=k;toc.append(part)
def rd(f,p): return (L/f"{f}/{p}.tex").read_text()
def fig(m): return "\\FIG{%s}{%s}"%(re.search(r"([\w-]+)\.jpg",m[1])[1].split("Cours-")[1],m[2])
# Le corps du cours, dans l'ordre : titres, énoncés, encadrés, phrases libres, principes et renvois
seq={}
for part in toc:
    p=part["n"];s=rd("corps",p);cid="";cle=None;i=0;libre=""
    pat=re.compile(r"^% \[(R\d+)[^\]]*\]$|\\(section|subsection|subsubsection|principe|renvoipreuve|renvoiexemple|renvoimethode)\{|\\begin\{(defn|thm|prop|propriete|corol|lemme|encadre)\}",re.M)
    while True:
        m=pat.search(s,i);t=(s[i:m.start()] if m else s[i:]).strip()
        if t:
            if cle: seq[cle].append(dict(tx=t,l=[]))
            else: part["i"]=t
        if not m: break
        i=m.end();a=m[2]
        if m[1]: cid=m[1];continue
        if a:
            t,i=arg(s,m.end()-1)
            if a=="subsection": cle=p+"ABCDEF"[sum(k[:-1]==p for k in seq)];seq[cle]=[]
            elif a=="subsubsection": seq[cle].append(dict(h=tex(t)))
            elif a=="principe": seq[cle][-1]["p"]=t
            elif a.startswith("renvoi"):
                if a!="renvoipreuve": _,i=arg(s,i)
                if "l" not in seq[cle][-1]: seq[cle].append(dict(l=[]))
                seq[cle][-1]["l"].append([a[6:],t])
        else:
            t,i=arg(s,i);e=s.index("\\end{%s}"%m[3],i)
            if m[3]=="encadre": seq[cle].append(dict(e=t,r=cid+"e",x=s[i:e].strip(),l=[]))
            else: seq[cle].append(dict(r=arg(s,i)[0],l=[]))
            i=e+len("\\end{%s}"%m[3])
ids=[o["r"] for q in seq.values() for o in q if "r" in o];assert len(ids)==len(set(ids))
assert all(len(part["s"])==sum(k[:-1]==part["n"] for k in seq) for part in toc)
D=dict(toc=toc,refs={r:b["n"] for r,b in box.items()},seq=seq,box=box)

# ---- toutes les cartes du chapitre ----
IMG=r"\\begin\{center\}\\includegraphics\[[^\]]*\]\{(.*?)\}\\\\\\textit\{(.*?)\}\\end\{center\}"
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
        if m[2]: last=None;sec=p+("."+"ABCDEF"[sb-1] if sb else "")+(f".{ss}" if ss else "");head=tex(arg(s,m.end()-1)[0]);continue
        t,i=arg(s,m.end())
        if m[3]=="encadre":
            x=s[i:s.index("\\end{encadre}",i)].strip();add("Remarques",cid,p,s=sec,k=t,on=last,h=head,x=x)
        else: r,i=arg(s,i);last=r;add("Cours",r,p,s=sec)
    for f,cmd,d in (("preuves","preuve","Preuves"),("exemples","exemple","Exemples"),("methodes","methode","Méthodes")):
        s=re.sub(r"^%.*\n","",rd(f,p),flags=re.M);pat=r"\\begin\{methode\}" if cmd=="methode" else r"^\\%s(?=\{)"%cmd
        ms=list(re.finditer(pat,s,re.M))
        for a,m in enumerate(ms):
            t,i=arg(s,m.end());r,i=arg(s,i);e=s.index("\\end{methode}",i) if cmd=="methode" else (ms[a+1].start() if a+1<len(ms) else len(s))
            add(d,r,p,t=tex(t),x=re.sub(IMG,fig,s[i:e].strip()))
from collections import Counter
print(Counter(q["d"] for q in cards),len(cards))
assert all("includegraphics" not in q.get("x","") for q in cards)
D["cards"]=cards
par={d:{q["r"] for q in cards if q["d"]==d} for d in ("Preuves","Exemples","Méthodes")}
liens=[tuple(l) for q in seq.values() for o in q for l in o.get("l",[])]
for k,d in (("preuve","Preuves"),("exemple","Exemples"),("methode","Méthodes")):
    v={r for a,r in liens if a==k};print(d,"sans lien depuis le cours :",sorted(par[d]-v),"| liens cassés :",sorted(v-par[d]))
h=(ICI/"modele.html").read_text().replace("/*ANIMS*/","".join(f.read_text() for f in sorted((ICI/"polynomes").glob("*.js")))).replace("/*DATA*/",json.dumps(D,ensure_ascii=False).replace("<","\\u003c"))
(RACINE/"systeme/site/revisions/polynomes/index.html").write_text(h)
