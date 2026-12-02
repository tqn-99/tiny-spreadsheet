import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const VE={e:'#VALUE!'},DE={e:'#DIV/0!'},NE={e:'#NUM!'},AE={e:'#N/A'},ME={e:'#NAME?'},RE={e:'#REF!'},CE={e:'#CIRC!'},Q=v=>v?.e,fl=Math.floor;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt()-64,+s.slice(1)];
function P(s){let t=[],m,i=0;T.lastIndex=0;while(m=T.exec(s))t.push(m);const o=v=>t[i]?.[5]==v;const b=(n,os)=>()=>{let a=n();while(os.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};const r=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const[p,q=p]=x[3].replaceAll('$','').split(':').map(at);return['g',{a:Math.min(p[0],q[0]),b:Math.min(p[1],q[1]),c:Math.max(p[0],q[0]),d:Math.max(p[1],q[1])},p==q]}if(x[4]){const w=x[4].toUpperCase(),a=[];if(!o('('))return['TRUE','FALSE'].includes(w)?['l',w=='TRUE']:['x'];for(i++;!o(')');o(',')&&i++)a.push(C());i++;return['f',w,a]}const e=C();i++;return e};const u=()=>(o('-')||o('+')?['n',t[i++][5],u()]:r());const p=()=>{let a=u();for(;o('%');i++)a=['p',a];return a};const C=b(b(b(b(b(p,'^'),'*/'),'+-'),'&'),'=<><><=>=');return C()}
function W(x){const M=new Map(),R=[],F=[];for(const l of x.split('\n')){if(!l)continue;const[re,s]=l.split('\t'),[c,r]=at(re),y={k:r*32+c};if(s[0]=='='){y.a=P(s.slice(1));R.push(re);F.push(y)}else y.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M.set(y.k,y)}
const G=new Map();
const K=(n,o)=>{if(n[0]=='g'){const q=n[1];for(let r=q.b;r<=q.d;r++)for(let c=q.a;c<=q.c;c++){const y=M.get(r*32+c);if(y?.a)o.add(y.k)}}else if(n[0]=='b'){K(n[2],o);K(n[3],o)}else if('np'.includes(n[0]))K(n[2]||n[1],o);else if(n[0]=='f')for(const a of n[2])K(a,o)};
for(const f of F){const s=new Set;K(f.a,s);G.set(f.k,s)}
const Z2=new Set;
for(const f of F){const s=new Set(G.get(f.k));for(const k of s)for(const d of G.get(k))s.add(d);if(s.has(f.k))Z2.add(f.k)}
const g=(c,r)=>{const y=M.get(r*32+c);if(!y)return null;if(!y.a)return y.v;if(Z2.has(y.k))return CE;if(!y.d){y.d=1;y.v=e(y.a)??0}return y.v};
const R2=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v==null?0:Q(v)?v:typeof v=='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:VE)(R2.exec(v));
const S=v=>typeof v=='string'?v:v==null?'':Q(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:Q(v)?v:v==null?false:typeof v=='number'?v!=0:(u=>u=='TRUE'?1:u=='FALSE'?0:VE)(v.toUpperCase());
const Z=x=>isFinite(x)?x:NE;
const rk=v=>v===+v?0:typeof v=='string'?1:2;
const D=v=>v===+v?0:typeof v=='string'?'':false;
const O3=(a,b)=>{if(a==null||b==null){if(a==b)return 0;a==null?a=D(b):b=D(a)}const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a<b?-1:a>b?1:0};
const rc=n=>n[0]=='g'?n[1]:null;
const A=q=>{const o=[];for(let r=q.b;r<=q.d;r++)for(let c=q.a;c<=q.c;c++)o.push(g(c,r));return o};
const U=a=>{const o=[];for(const n of a){const q=rc(n);if(q)for(const v of A(q)){if(Q(v))return v;if(v===+v)o.push(v)}else{const v=N(e(n));if(Q(v))return v;o.push(v)}}return o};
const J=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||Q(x)||rk(x)!=rk(v))continue;const o=O3(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const W2=v=>Q(v)?v:Math.trunc(v);
const Y=(a,l,h)=>a.length>=l&&a.length<=h;
const L=(a,l)=>{if(!Y(a,1,2))return VE;const t=S(e(a[0]));if(Q(t))return t;const n=a.length==2?W2(N(e(a[1]))):1;if(Q(n))return n;if(n<0)return VE;return l?t.slice(0,n):n?t.slice(-n):''};
const Pt=(a,k)=>{if(!Y(a,1,1))return VE;let n=N(e(a[0]));if(Q(n))return n;n=fl(n);if(n<61||n>2958465)return NE;return new Date((n-25569)*864e5).toISOString().slice(0,10).split('-').map(Number)[k]};
const Ag=(a,f)=>{const x=U(a);return Q(x)?x:f(x)};
const V=(a,f)=>{for(const x of a){const q=rc(x);if(q)for(const v of A(q))f(v,1);else f(e(x))}};
const F2={
SUM:a=>Ag(a,x=>Z(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>Ag(a,x=>x.length?Z(x.reduce((s,y)=>s+y,0)/x.length):DE),
MIN:a=>Ag(a,x=>x.reduce((m,y)=>y<m?y:m,x[0]??0)),
MAX:a=>Ag(a,x=>x.reduce((m,y)=>y>m?y:m,x[0]??0)),
COUNT:a=>{let n=0;V(a,(v,r)=>{if(v===+v||!r&&(typeof v=='boolean'||typeof v=='string'&&!Q(N(v))))n++});return n},
IF:a=>{if(!Y(a,2,3))return VE;const c=B(e(a[0]));if(Q(c))return c;return c?e(a[1]):a.length==3?e(a[2]):false},
VLOOKUP:a=>{if(!Y(a,3,4))return VE;const v=e(a[0]);if(Q(v))return v;if(v==null)return AE;const q=rc(a[1]);if(!q)return VE;const c=W2(N(e(a[2])));if(Q(c))return c;const p=a.length==4?B(e(a[3])):true;if(Q(p))return p;if(c<1)return VE;if(c>q.c-q.a+1)return RE;const k=J(v,A({a:q.a,b:q.b,c:q.a,d:q.d}),p?1:0);return k<0?AE:g(q.a+c-1,q.b+k)},
INDEX:a=>{if(!Y(a,2,3))return VE;const q=rc(a[0]);if(!q)return VE;let r=W2(N(e(a[1])));if(Q(r))return r;let c=1;if(a.length==3){c=W2(N(e(a[2])));if(Q(c))return c}else if(q.b==q.d&&q.c>q.a){c=r;r=1}if(r<1||c<1)return VE;if(r>q.d-q.b+1||c>q.c-q.a+1)return RE;return g(q.a+c-1,q.b+r-1)},
MATCH:a=>{if(!Y(a,2,3))return VE;const v=e(a[0]);if(Q(v))return v;if(v==null)return AE;const q=rc(a[1]);if(!q)return VE;let t=1;if(a.length==3){t=W2(N(e(a[2])));if(Q(t))return t;t=Math.sign(t)}if(q.b!=q.d&&q.a!=q.c)return AE;const k=J(v,A(q),t);return k<0?AE:k+1},
CONCAT:a=>{let s='',r;V(a,v=>{if(!r){const t=S(v);if(Q(t))r=t;else s+=t}});return r||s},
LEFT:a=>L(a,1),RIGHT:a=>L(a,0),
LEN:a=>{if(!Y(a,1,1))return VE;const t=S(e(a[0]));return Q(t)?t:t.length},
DATE:a=>{if(!Y(a,3,3))return VE;const p=a.map(x=>W2(N(e(x))));for(const v of p)if(Q(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return NE;const o=y*12+m-1,w=fl(o/12),s=fl(Date.UTC(w,o-w*12,1)/864e5)+25569+d-1;return s<61||s>2958465?NE:s},
YEAR:a=>Pt(a,0),MONTH:a=>Pt(a,1),DAY:a=>Pt(a,2)};
function e(n){const[k,a,b,c]=n;if(k=='l')return a;if(k=='g')return b?g(a.a,a.b):VE;if(k=='x')return ME;if(k=='n'){if(a=='+')return e(b);const v=N(e(b));return Q(v)?v:-v}if(k=='p'){const v=N(e(a));return Q(v)?v:v/100}if(k=='f')return Object.hasOwn(F2,a)?F2[a](b):ME;return H2(a,e(b),e(c))}
function H2(o,a,b){if(o=='&'){const s=S(a);if(Q(s))return s;const t=S(b);return Q(t)?t:s+t}if('=<><><=>='.includes(o)){if(Q(a))return a;if(Q(b))return b;const r=O3(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}const x=N(a);if(Q(x))return x;const y=N(b);if(Q(y))return y;if(o=='+')return Z(x+y);if(o=='-')return Z(x-y);if(o=='*')return Z(x*y);if(o=='/')return y==0?DE:Z(x/y);if(x==0)return y==0?NE:y<0?DE:0;const p=x**y;return p!=p?NE:Z(p)}
const fm=v=>Q(v)?v.e:typeof v=='string'?JSON.stringify(v):v===true?'TRUE':v===false?'FALSE':''+(v||0);
return R.map(re=>re+'\t'+fm(g(...at(re)))+'\n').join('')}
for(const id of readdirSync(I)){const p=O+'/'+id;mkdirSync(p,{recursive:true});writeFileSync(p+'/values.txt',W(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
