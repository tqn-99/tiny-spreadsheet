import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';import{join}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),Q=v=>v&&typeof v=='object'&&v.e,fl=Math.floor;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){let t=[],m,i=0;T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s)))t.push([...m]);const o=v=>t[i]?.[5]==v;const b=(n,os)=>()=>{let a=n();while(t[i]&&os.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};const r=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const[p,q=p]=x[3].replaceAll('$','').split(':').map(at);return['g',{a:Math.min(p[0],q[0]),b:Math.min(p[1],q[1]),c:Math.max(p[0],q[0]),d:Math.max(p[1],q[1])},p==q]}if(x[4]){const w=x[4].toUpperCase(),a=[];if(!o('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['x'];for(i++;!o(')');o(',')&&i++)a.push(C());i++;return['f',w,a]}const e=C();i++;return e};const u=()=>(o('-')||o('+')?['n',t[i++][5],u()]:r());const p=()=>{let a=u();for(;o('%');i++)a=['p',a];return a};const C=b(b(b(b(b(p,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return C()}
const DT=(y,m,d)=>fl(Date.UTC(y,m-1,d)/864e5)+25569;
const DV=s=>{const d=new Date((s-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
function W(x){const M=new Map(),R=[];for(const l of x.split('\n')){if(!l)continue;const[re,s]=l.split('\t'),[c,r]=at(re),y={k:r*32+c};if(s[0]=='='){y.a=P(s.slice(1));R.push(re)}else y.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M.set(r*32+c,y)}
const F=[...M.values()].filter(y=>y.a),G=new Map();
const K=(n,o)=>{if(n[0]=='g'){const q=n[1];for(let r=q.b;r<=q.d;r++)for(let c=q.a;c<=q.c;c++){const y=M.get(r*32+c);if(y?.a)o.add(y.k)}}else if(n[0]=='b'){K(n[2],o);K(n[3],o)}else if(n[0]=='n'||n[0]=='p')K(n[2]||n[1],o);else if(n[0]=='f')for(const a of n[2])K(a,o)};
for(const f of F){const s=new Set;K(f.a,s);G.set(f.k,[...s])}
const Z2=new Set;
for(const f of F){const s=new Set,st=[...G.get(f.k)];while(st.length){const k=st.pop();if(k==f.k){Z2.add(f.k);break}if(s.has(k))continue;s.add(k);st.push(...(G.get(k)||[]))}}
const g=(c,r)=>{const y=M.get(r*32+c);if(!y)return null;if(!y.a)return y.v;if(Z2.has(y.k))return E('#CIRC!');if(!y.d){y.d=1;const v=e(y.a);y.v=v==null?0:v}return y.v};
const R2=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v==null?0:Q(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:E('#VALUE!'))(R2.exec(v));
const S=v=>typeof v=='string'?v:v==null?'':Q(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v==0?'0':String(Number(v.toPrecision(15)));
const B=v=>typeof v=='boolean'?v:Q(v)?v:v==null?false:typeof v=='number'?v!=0:(u=>u=='TRUE'?true:u=='FALSE'?false:E('#VALUE!'))(v.toUpperCase());
const Z=x=>Number.isFinite(x)?x:E('#NUM!');
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const O3=(a,b)=>{if(a==null||b==null){if(a==null&&b==null)return 0;if(a==null)a=typeof b=='number'?0:typeof b=='string'?'':false;else b=typeof a=='number'?0:typeof a=='string'?'':false}const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a<b?-1:a>b?1:0};
const rc=n=>n[0]=='g'?n[1]:null;
const A=q=>{const o=[];for(let r=q.b;r<=q.d;r++)for(let c=q.a;c<=q.c;c++)o.push(g(c,r));return o};
const U=a=>{const o=[];for(const n of a){const q=rc(n);if(q)for(const v of A(q)){if(Q(v))return v;if(typeof v=='number')o.push(v)}else{const v=N(e(n));if(Q(v))return v;o.push(v)}}return o};
const J=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||v==null||Q(x)||Q(v)||rk(x)!=rk(v))continue;const o=O3(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const W2=v=>Q(v)?v:Math.trunc(v);
const Y=(a,l,h)=>a.length>=l&&a.length<=h;
const L=(a,l)=>{if(!Y(a,1,2))return E('#VALUE!');const t=S(e(a[0]));if(Q(t))return t;const n=a.length==2?W2(N(e(a[1]))):1;if(Q(n))return n;if(n<0)return E('#VALUE!');return l?t.slice(0,n):n?t.slice(-n):''};
const Pt=(a,k)=>{if(!Y(a,1,1))return E('#VALUE!');let n=N(e(a[0]));if(Q(n))return n;n=fl(n);if(n<61||n>2958465)return E('#NUM!');return DV(n)[k]};
const F2={
SUM:a=>{const x=U(a);return Q(x)?x:Z(x.reduce((s,y)=>s+y,0))},
AVERAGE:a=>{const x=U(a);if(Q(x))return x;return x.length?Z(x.reduce((s,y)=>s+y,0)/x.length):E('#DIV/0!')},
MIN:a=>{const x=U(a);if(Q(x))return x;let m=x[0]??0;for(const y of x)if(y<m)m=y;return m},
MAX:a=>{const x=U(a);if(Q(x))return x;let m=x[0]??0;for(const y of x)if(y>m)m=y;return m},
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of A(q))if(typeof v=='number')n++}else{const v=e(x);if(typeof v=='number')n++;else if(typeof v=='boolean')n++;else if(typeof v=='string'&&!Q(N(v)))n++}}return n},
IF:a=>{if(!Y(a,2,3))return E('#VALUE!');const c=B(e(a[0]));if(Q(c))return c;return c?e(a[1]):a.length==3?e(a[2]):false},
VLOOKUP:a=>{if(!Y(a,3,4))return E('#VALUE!');const v=e(a[0]);if(Q(v))return v;if(v==null)return E('#N/A');const q=rc(a[1]);if(!q)return E('#VALUE!');const c=W2(N(e(a[2])));if(Q(c))return c;const p=a.length==4?B(e(a[3])):true;if(Q(p))return p;if(c<1)return E('#VALUE!');if(c>q.c-q.a+1)return E('#REF!');const k=J(v,A({a:q.a,b:q.b,c:q.a,d:q.d}),p?1:0);return k<0?E('#N/A'):g(q.a+c-1,q.b+k)},
INDEX:a=>{if(!Y(a,2,3))return E('#VALUE!');const q=rc(a[0]);if(!q)return E('#VALUE!');let r=W2(N(e(a[1])));if(Q(r))return r;let c=1;if(a.length==3){c=W2(N(e(a[2])));if(Q(c))return c}else if(q.b==q.d&&q.c>q.a){c=r;r=1}if(r<1||c<1)return E('#VALUE!');if(r>q.d-q.b+1||c>q.c-q.a+1)return E('#REF!');return g(q.a+c-1,q.b+r-1)},
MATCH:a=>{if(!Y(a,2,3))return E('#VALUE!');const v=e(a[0]);if(Q(v))return v;if(v==null)return E('#N/A');const q=rc(a[1]);if(!q)return E('#VALUE!');let t=1;if(a.length==3){t=W2(N(e(a[2])));if(Q(t))return t;t=Math.sign(t)}if(q.b!=q.d&&q.a!=q.c)return E('#N/A');const k=J(v,A(q),t);return k<0?E('#N/A'):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?A(q):[e(x)]){const t=S(v);if(Q(t))return t;s+=t}}return s},
LEFT:a=>L(a,1),RIGHT:a=>L(a,0),
LEN:a=>{if(!Y(a,1,1))return E('#VALUE!');const t=S(e(a[0]));return Q(t)?t:t.length},
DATE:a=>{if(!Y(a,3,3))return E('#VALUE!');const p=[];for(const x of a){const v=W2(N(e(x)));if(Q(v))return v;p.push(v)}const[y,m,d]=p;if(y<1900||y>9999)return E('#NUM!');const o=y*12+m-1,w=fl(o/12),s=DT(w,o-w*12+1,1)+d-1;return s<61||s>2958465?E('#NUM!'):s},
YEAR:a=>Pt(a,0),MONTH:a=>Pt(a,1),DAY:a=>Pt(a,2)};
function e(n){const[k,a,b,c]=n;if(k=='l')return a;if(k=='g')return b?g(a.a,a.b):E('#VALUE!');if(k=='x')return E('#NAME?');if(k=='n'){if(a=='+')return e(b);const v=N(e(b));return Q(v)?v:v==0?0:-v}if(k=='p'){const v=N(e(a));return Q(v)?v:v/100}if(k=='f')return Object.hasOwn(F2,a)?F2[a](b):E('#NAME?');return H2(a,e(b),e(c))}
function H2(o,a,b){if(o=='&'){const s=S(a);if(Q(s))return s;const t=S(b);return Q(t)?t:s+t}if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){if(Q(a))return a;if(Q(b))return b;const r=O3(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}const x=N(a);if(Q(x))return x;const y=N(b);if(Q(y))return y;if(o=='+')return Z(x+y);if(o=='-')return Z(x-y);if(o=='*')return Z(x*y);if(o=='/')return y==0?E('#DIV/0!'):Z(x/y);if(x==0&&y==0)return E('#NUM!');if(x==0&&y<0)return E('#DIV/0!');const p=Math.pow(x,y);return Number.isNaN(p)?E('#NUM!'):Z(p)}
const fm=v=>Q(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':String(v||0);
return R.map(re=>{const[c,r]=at(re);return re+'\t'+fm(g(c,r))+'\n'}).join('')}
for(const id of readdirSync(I).sort()){mkdirSync(join(O,id),{recursive:true});writeFileSync(join(O,id,'values.txt'),W(readFileSync(join(I,id,'workbook.txt'),'utf8')))}
