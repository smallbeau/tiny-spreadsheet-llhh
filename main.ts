import F from'node:fs';
let m,x,y,d,E='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e})),[ED,EV,ER,EN,EA,EU,EC]=E,
X=v=>v&&v.e,th=v=>{throw v},TN=v=>typeof v=='number',
N=v=>TN(v)?v:X(v)?th(v):typeof v=='boolean'?+v:(m=/^\s*(\d+)(%?)\s*$/.exec(v))?+m[1]/(m[2]?100:1):th(EV),
T=v=>typeof v=='string'?v:v==null?'':X(v)?th(v):TN(v)?+v.toPrecision(15)+'':v?'TRUE':'FALSE',
Q=v=>isFinite(v)?v:th(EU),K=v=>TN(v)?0:1,O=(a,b)=>{let j=K(a??=0);return j-K(b??=0)||(j&&(a=a.toLowerCase(),b=b.toLowerCase()),(a>b)-(a<b))},
G,IT=(A,f)=>{for(let a of A)if(a.length){for(let r=a[1];r<=a[3];r++)for(let e=a[0];e<=a[2];e++)f(G(e,r),1)}else f(a,0)},
NM=A=>{let o=[],fe;IT(A,(v,ar)=>{try{v=ar?v:N(v())}catch(e){fe??=e;return}X(v)?fe??=v:TN(v)&&o.push(v)});return fe?th(fe):o},
AG=(m,A)=>{let x=NM(A);return Q(m<2?eval(x.join('+'))/(m?x.length:1):(m<3?Math.min:Math.max)(...x))},
CT=A=>{let n=0;IT(A,(v,ar)=>{try{if(ar){if(TN(v))n++}else{N(v());n++}}catch{}});return n},
CC=A=>{let s='';IT(A,(v,ar)=>{s+=T(ar?v:v())});return s},VX=(md,q,a,b,c)=>{if(md==2){let r=a();b=b||1;r<1?th(EV):r>q[3]-q[1]+1?th(ER):0;return G(q[0]+b-1,q[1]+r-1)}
let v=a(),t=md?b:c===!1?0:1,k=-1;md||b>q[2]-q[0]+1&&th(ER);
for(let r=q[1];r<=q[3];r++){let o=O(G(q[0],r),v);if(t?o<=0:o==0){k=r-q[1];if(!t)break}else if(t)break}
if(k<0)th(EA);return md?k+1:G(q[0]+b-1,q[1]+k)},
DT=(a,b,c)=>c==null?((d=new Date(((a|0)-25569)*864e5)),[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][b]):a<1900?th(EU):new Date(0).setUTCFullYear(a,b-1,1)/864e5+25568+c,
CO=s=>s.charCodeAt(0)-64;let WB=t=>{let A=[],F=[],stk=[];
G=(c,r)=>{let x=A[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.z)return EC;
if(x.v==null){if(x.w)return stk.slice(x.w-1).map(y=>y.z=1),EC;x.w=stk.push(x);try{x.v=(m=x.fn())==null?0:m}catch(e){x.v=e}stk.pop();x.w=0}
return x.z?EC:x.v};
for(let l of t.split('\n')){if(!l)continue;let[rf,ct]=l.split('\t'),c=CO(rf),r=+rf.slice(1),x={c,r};
if(ct[0]=='='){s=ct.slice(1);p=0;x.f=1;x.fn=eval('()=>'+PX(0)[0]);F.push([rf,x])}
else x.v=ct=='TRUE'?!0:ct=='FALSE'?!1:+ct==ct?+ct:ct[0]=="'"?ct.slice(1):ct;A[r*32+c]=x}
return F.map(([rf,x])=>{let v=G(x.c,x.r);return rf+'\t'+(X(v)?v.e:TN(v)?v==0?0:v:typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE')+'\n'}).join('')};
let s,p,OR=/(<>|<=|>=|[-+*/^&=<>])/y,mt=re=>{re.lastIndex=p;let m=re.exec(s);if(m)p=re.lastIndex;return m},
PX=mn=>{let a=PR();for(;;){OR.lastIndex=p;let m=OR.exec(s);if(!m)break;
let j='= <> < > <= >= & + - * / ^'.split(' ').indexOf(m[1]),pr=+'000000122334'[j];if(pr<mn)break;p=OR.lastIndex;
let b=PX(pr+1);a=[j<6?`O(${a[0]},${b[0]})${'==0 !=0 <0 >0 <=0 >=0'.split(' ')[j]}`:j==6?`T(${a[0]})+T(${b[0]})`:j<10?`Q(N(${a[0]})${'+-*'[j-7]}N(${b[0]}))`:`(x=N(${a[0]}),y=N(${b[0]}),${j==10?'y==0?th(ED):Q(x/y)':'isNaN(x**y)||x==0&&y==0?th(EU):Q(x**y)'})`,0]}return a},
WD=w=>{if(mt(/\(/y)){let A=[];while(!mt(/\)/y)){A.push(PX(0));mt(/,/y)}
let a=A.map(x=>x[0]),q=A.map(x=>x[1]),rf=x=>x[1]?`[${x[1]}]`:`()=>${x[0]}`,h=x=>'()=>'+x,m='SUM AVERAGE MIN MAX'.split(' ').indexOf(w);
return[m>=0?`AG(${m},[${A.map(rf)}])`:{COUNT:`CT([${A.map(rf)}])`,CONCAT:`CC([${A.map(rf)}])`,IF:`(${a[0]}===!0?${a[1]}:${a[2]})`,VLOOKUP:`VX(0,[${q[1]}],${h(a[0])},${a[2]}${a[3]?`,${a[3]}`:''})`,INDEX:`VX(2,[${q[0]}],${h(a[1])}${a[2]?`,${a[2]}`:''})`,MATCH:`VX(1,[${q[1]}],${h(a[0])},${a[2]||1})`,LEFT:`T(${a[0]}).slice(0,${a[1]})`,RIGHT:`(d=T(${a[0]}),d.slice(-${a[1]||1}||d.length))`,LEN:`T(${a[0]}).length`,DATE:`DT(${a})`,YEAR:`DT(${a[0]},0)`,MONTH:`DT(${a[0]},1)`,DAY:`DT(${a[0]},2)`}[w]||'EN',0]}
return[{TRUE:'true',FALSE:'false'}[w]||'EN',0]},
PR=()=>{let m,r;if(mt(/-/y))return[`-N(${PR()[0]})||0`,0];
if(m=mt(/\d+(\.\d+)?/y))r=[+m[0]+'',0];
else if(m=mt(/"[^"]*"/y))r=[JSON.stringify(m[0].slice(1,-1)),0];
else if(m=mt(/\$?[A-Z]\$?[1-9]\d?(:\$?[A-Z]\$?[1-9]\d?)?/y)){let[u,v]=m[0].replaceAll('$','').split(':'),c=CO(u),rr=+u.slice(1),Q=v?[c,rr,CO(v),+v.slice(1)]:[c,rr,c,rr];r=v?['EV',Q]:[`G(${c},${rr})`,Q]}
else if(m=mt(/[A-Za-z]+/y))r=WD(m[0]);
else{mt(/\(/y);r=PX(0);mt(/\)/y)}
if(mt(/%/y))r=[`N(${r[0]})/100`,0];return r};
let{MAKEFUN_INPUT_DIR:I2='/input',MAKEFUN_OUTPUT_DIR:O2='/output'}=process.env;
for(let id of F.readdirSync(I2))F.mkdirSync(O2+'/'+id,{recursive:!0}),F.writeFileSync(O2+'/'+id+'/values.txt',WB(F.readFileSync(I2+'/'+id+'/workbook.txt','utf8')))
