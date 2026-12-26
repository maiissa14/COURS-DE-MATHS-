"""Fabrique systeme/site/revisions/polynomes/index.html : le LaTeX du cours (lu, jamais modifié) + modele.html (la page)
+ polynomes.js (explications et animations). À relancer après chaque changement : python3 systeme/outils/revisions/construire_polynomes.py"""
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
def bl(f,cmd,r,p="I"):
    s=re.sub(r"^%.*\n","",(L/f"{f}/{p}.tex").read_text(),flags=re.M)
    for m in re.finditer(r"\\%s\{"%cmd,s):
        t,i=arg(s,m.end()-1);q,i=arg(s,i)
        if q==r:
            e=re.search(r"\n\\%s\{"%cmd,s[i:]);return dict(t=tex(t),x=s[i:i+e.start() if e else None].strip())

c=re.sub(r"^%.*\n","",(L/"corps/I.tex").read_text(),flags=re.M)
def seq(a,b):
    s=c[c.index(a):c.index(b)] ;out=[]
    for m in re.finditer(r"\\subsubsection\{|\\begin\{(defn|thm|prop|propriete|corol|encadre)\}|\\principe\{|\\renvoi(preuve|exemple|methode)\{",s):
        w=m[0]
        if w.startswith("\\sub"): out.append(dict(h=tex(arg(s,m.end()-1)[0])))
        elif m[1]=="encadre":
            t,i=arg(s,m.end()); out.append(dict(e=t,x=s[i:s.index("\\end{encadre}",i)].strip(),l=[]))
        elif m[1]:
            t,i=arg(s,m.end());out.append(dict(r=arg(s,i)[0],l=[]))
        elif w.startswith("\\principe"): out[-1]["p"]=arg(s,m.end()-1)[0]
        else: out[-1]["l"].append([m[2],arg(s,m.end()-1)[0]])
    return out
sq={"IA":seq("\\subsubsection{Polynômes, coeff","\\subsubsection{Règles de calcul}"),"IB":seq("\\subsubsection{Degré et coeff","\\subsubsection{Polynômes de degré au plus")}
# identifiants des encadrés, lus dans les commentaires % [Rn] du fichier source
raw=(L/"corps/I.tex").read_text()
for q in sq.values():
    for o in q:
        if "e" in o: o["r"]=re.findall(r"% \[(R\d+)\]\n",raw[:raw.index(o["x"][:60])])[-1]+"e"
use=[o["r"] for q in sq.values() for o in q if "r" in o and "e" not in o]+["R46","R48","R129","R135","R140","R111"]
assert len({o["r"] for q in sq.values() for o in q if "r" in o})==sum("r" in o for q in sq.values() for o in q)
m=(L/"methodes/I.tex").read_text();j=m.index("\\Pour");meth=m[j:m.index("\\end{methode}")].strip()
warn=[o["x"] for o in sq["IB"] if o.get("r")=="R39e"][0]
import base64
def fig(m): return "\\FIG{%s}{%s}"%(re.search(r"([\w-]+)\.jpg",m[1])[1].split("Cours-")[1],m[2])
D=dict(toc=toc,refs={r:b["n"] for r,b in box.items()},seq=sq,box=box,
 pr={r:bl("preuves","preuve",r) for r in "R16 R36 R37 R46 R48".split()}|{r:bl("preuves","preuve",r,"IV") for r in ("R135","R140")}|{"R111":bl("preuves","preuve","R111","III")},
 ex={r:bl("exemples","exemple",r) for r in "R14 R31 R39".split()}|{"R112":bl("exemples","exemple","R112","III")},warn=warn,meth=meth)
e=D["ex"]["R112"];n0=e["x"].count("includegraphics")
e["x"]=re.sub(r"\\begin\{center\}\\includegraphics\[[^\]]*\]\{(.*?)\}\\\\\\textit\{(.*?)\}\\end\{center\}",fig,e["x"])
assert e["x"].count("\\FIG{")==n0==6 and "includegraphics" not in e["x"]
D["seq"]["IIIC"]=[dict(r="R111",l=[["preuve","R111"],["exemple","R112"]],p=re.search(r"Existence : .*?distinctes\.",(L/"corps/III.tex").read_text())[0])]

# ---- toutes les cartes du chapitre ----
IMG=r"\\begin\{center\}\\includegraphics\[[^\]]*\]\{(.*?)\}\\\\\\textit\{(.*?)\}\\end\{center\}"
cards=[];seen={}
def add(d,r,p,**k):
    key=d+r;seen[key]=seen.get(key,0)+1
    cards.append(dict(d=d,r=r+("-%d"%seen[key] if seen[key]>1 else ""),p=p,**k))
def rd(f,p): return (L/f"{f}/{p}.tex").read_text()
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
h=(ICI/"modele.html").read_text().replace("/*ANIMS*/",(ICI/"polynomes.js").read_text()).replace("/*DATA*/",json.dumps(D,ensure_ascii=False).replace("<","\\u003c"))
(RACINE/"systeme/site/revisions/polynomes/index.html").write_text(h)
