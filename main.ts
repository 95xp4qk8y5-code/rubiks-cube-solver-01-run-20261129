import{mkdirSync as mkd,readdirSync as rdd,readFileSync as rdf,writeFileSync as wrf}from'node:fs';
import{join}from'node:path';

const U8=Uint8Array,U16=Uint16Array,U32=Uint32Array,I32=Int32Array,af=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const F='URFDLB',M2=[0,1,2,4,7,9,10,11,13,16],NG=[3,5,6,8,12,14,15,17],FC=[1,1];
for(let i=2;i<13;i++)FC[i]=FC[i-1]*i;
const C=(n,k)=>k<0||k>n?0:FC[n]/FC[k]/FC[n-k]|0;
const dc=(s,g)=>[...s].map(c=>c.charCodeAt(0)-40).reduce((a,v,i)=>(i%g?a[a.length-1].push(v):a.push([v]),a),[]);
const CF=dc('01<.:N(LW*U3EB7CT@I]RK9[',3),EF=dc('-2/;+M)VH8DAFSJ\\?4=QZOX6',2);
const SV=af(54,i=>F[i/9|0]).join(''),CC=CF.map(a=>a.map(i=>SV[i]).join('')),EC=EF.map(a=>a.map(i=>SV[i]).join(''));
const BS=['30124567000000003012456789ab0','41207563200110028123b56749a00','15230467120021000923486715ab322',
  '01235674000000000123567489ab0','026341570120021001a34597826b0','0137452600120021012b456a8937c88'].map(s=>{
  const m=parseInt(s.slice(28),16);
  return[[...s.slice(0,8)].map(Number),[...s.slice(8,16)].map(Number),[...s.slice(16,28)].map(c=>parseInt(c,16)),af(12,i=>(m>>i)&1)];
});

const nC=o=>o?o.map(x=>[...x]):[[0,1,2,3,4,5,6,7],[0,0,0,0,0,0,0,0],[0,1,2,3,4,5,6,7,8,9,10,11],[0,0,0,0,0,0,0,0,0,0,0,0]];
const ml=(a,b,r=a)=>{
  const p=[],o=[],e=[],f=[];
  for(let i=0;i<8;i++){const x=b[0][i];p[i]=a[0][x];o[i]=(a[1][x]+b[1][i])%3}
  for(let i=0;i<12;i++){const x=b[2][i];e[i]=a[2][x];f[i]=(a[3][x]+b[3][i])&1}
  r[0]=p;r[1]=o;r[2]=e;r[3]=f;return r;
};
const trn=(c,m)=>{const b=BS[m/3|0];for(let k=0;k<=m%3;k++)ml(c,b);return c};
const isS=c=>c[0].every((v,i)=>v===i&&!c[1][i])&&c[2].every((v,i)=>v===i&&!c[3][i]);
const toF=c=>{
  const o=[...SV];
  for(let i=0;i<8;i++)for(let n=0;n<3;n++)o[CF[i][(n+c[1][i])%3]]=CC[c[0][i]][n];
  for(let i=0;i<12;i++)for(let n=0;n<2;n++)o[EF[i][(n+c[3][i])&1]]=EC[c[2][i]][n];
  return o.join('');
};
const frF=s=>{
  const c=nC();
  for(let i=0;i<8;i++){let o=0;while(o<3&&s[CF[i][o]]!=='U'&&s[CF[i][o]]!=='D')o++;c[0][i]=CC.indexOf(s[CF[i][o]]+s[CF[i][(o+1)%3]]+s[CF[i][(o+2)%3]]);c[1][i]=o}
  for(let i=0;i<12;i++){const a=s[EF[i][0]],b=s[EF[i][1]];let j=EC.indexOf(a+b),o=0;if(j<0){j=EC.indexOf(b+a);o=1}c[2][i]=j;c[3][i]=o}
  return c;
};
const ivC=c=>{
  const r=nC();
  for(let i=0;i<8;i++){r[0][c[0][i]]=i;r[1][c[0][i]]=(3-c[1][i])%3}
  for(let i=0;i<12;i++){r[2][c[2][i]]=i;r[3][c[2][i]]=c[3][i]}
  return r;
};

const NC=64430,NS=NC*2187,NU=(NS+7)>>>3,mem=new WebAssembly.Memory({initial:1350}),buf=mem.buffer;
let mp=0;const al=(T,n)=>{mp=(mp+7)&~7;const a=new T(buf,mp,n);a.o=mp;mp+=n*T.BYTES_PER_ELEMENT;return a};
const[prE,fsM,fsI,cpM,twM,twC,smA,mdC,pCP,mvC,nxS,rM1,rM2,iG1,N1F,N1L,SKA,ST]=[
  [U8,NU*4],[U32,NC*18],[U32,NC*18],[U16,725760],[U16,39366],[U16,34992],[U16,NC],[U8,NC],
  [U8,40320],[U8,288],[U8,256],[U8,18],[U8,18],[U8,18],[U8,112],[U8,7],[I32,416],[I32,2]
].map(([T,n])=>al(T,n));
const SK=k=>SKA.o+k*128,Scp=new I32(buf,SK(0),32),Smv=new I32(buf,SK(12),32);

const ul=v=>{const o=[];do{let b=v&127;v>>>=7;o.push(v?b|128:b)}while(v);return o};
const sl=v=>{const o=[];for(;;){let b=v&127;v>>=7;if((!v&&!(b&64))||(v===-1&&(b&64)))return o.push(b),o;o.push(b|128)}};
const sc=(i,b)=>{const f=b.flat(99);return[i,...ul(f.length),...f]};
const bk=b=>[2,64,b,11],lp=b=>[3,64,b,11],ic=(c,t)=>[c,4,64,t,11],G=l=>[32,l],S=(l,v)=>[v,33,l],K=v=>[65,sl(v)];
const l4=(a,o)=>[a,40,2,ul(o)],l1=(a,o)=>[a,45,0,ul(o)],l2=(a,o)=>[a,47,1,ul(o)],s4=(a,v,o)=>[a,v,54,2,ul(o)];
const O=(k,a,b)=>[a,b,k],ld=(k,o)=>l4(G(o),SK(k)),st=(k,o,v)=>s4(G(o),v,SK(k));
const ax=(c,s,t,m,b,nc,ns,nt,h)=>[
  S(14,l4(O(116,O(106,O(108,ld(c,29),K(18)),l1(O(106,O(108,ld(s,29),K(18)),G(m)),mvC.o)),K(2)),fsM.o)),
  S(nc,O(118,G(14),K(4))),O(74,l1(G(nc),mdC.o),G(b)),13,0,
  S(ns,l1(O(114,O(116,ld(s,29),K(4)),O(113,G(14),K(15))),nxS.o)),
  S(nt,l2(O(116,O(106,O(108,ld(t,29),K(18)),G(m)),K(1)),twM.o)),
  S(17,O(106,O(108,G(nc),K(2187)),l2(O(116,O(114,O(116,G(nt),K(4)),G(ns)),K(1)),twC.o))),
  S(h,O(113,O(118,l1(O(118,G(17),K(1)),prE.o),O(116,O(113,G(17),K(1)),K(2))),K(15))),O(74,G(h),G(b)),13,0
];
const f3=[1,27,127,S(4,l4(K(0),ST.o)),S(5,l4(K(4),ST.o)),
  bk(lp([O(72,G(4),K(0)),13,1,S(29,O(116,G(4),K(2))),S(6,ld(10,29)),S(7,ld(11,29)),
    ic(O(78,G(7),l1(G(6),N1L.o)),[S(4,O(107,G(4),K(1))),12,1]),st(11,29,O(106,G(7),K(1))),S(5,O(106,G(5),K(1))),
    ic(O(74,G(5),G(2)),[s4(K(0),G(4),ST.o),s4(K(4),G(5),ST.o),K(2),15]),
    S(9,l1(O(106,O(116,G(6),K(4)),G(7)),N1F.o)),S(10,O(107,O(107,G(0),K(1)),G(4))),S(11,O(107,O(107,G(1),K(1)),G(4))),
    bk([
      ic(O(113,G(3),O(70,G(10),K(0))),[l1(G(9),iG1.o),13,1]),
      S(12,l2(O(116,O(106,O(108,ld(0,29),K(18)),G(9)),K(1)),cpM.o)),O(74,l1(G(12),pCP.o),G(11)),13,0,
      ax(1,2,3,9,10,15,16,13,18),S(19,l1(G(9),rM1.o)),ax(4,5,6,19,11,20,21,22,23),S(24,l1(G(9),rM2.o)),ax(7,8,9,24,11,25,26,27,28),
      ic(G(11),ic(O(70,G(18),G(11)),ic(O(70,G(23),G(11)),[O(70,G(28),G(11)),13,3]))),
      st(12,29,G(9)),
      ic(O(70,G(10),K(0)),[s4(O(106,G(29),K(4)),G(12),SK(0)),s4(K(0),G(4),ST.o),s4(K(4),G(5),ST.o),K(1),15]),
      S(4,O(106,G(4),K(1))),S(30,O(116,G(4),K(2))),
      ...[12,15,16,13,20,21,22,25,26,27].map((g,k)=>st(k,30,G(g))),
      st(10,30,O(110,G(9),K(3))),st(11,30,K(0))
    ]),12,0])),s4(K(0),G(4),ST.o),s4(K(4),G(5),ST.o),K(0),11].flat(99);
const stp=new WebAssembly.Instance(new WebAssembly.Module(new U8([
  0,97,115,109,1,0,0,0,...sc(1,[1,96,4,127,127,127,127,1,127]),...sc(2,[1,1,101,1,109,2,0,ul(1350)]),
  ...sc(3,[1,0]),...sc(7,[1,1,115,0,0]),...sc(10,[1,ul(f3.length),f3])
])),{e:{m:mem}}).exports.s;

const FN=[[0,1,0],[1,0,0],[0,0,1],[0,-1,0],[-1,0,0],[0,0,-1]];
const f3d=i=>{const f=i/9|0,r=(i%9)/3|0,c=i%3;return f<1?[[c-1,1,r-1],FN[0]]:f<2?[[1,1-r,1-c],FN[1]]:f<3?[[c-1,1-r,1],FN[2]]:f<4?[[c-1,-1,1-r],FN[3]]:f<5?[[-1,1-r,c-1],FN[4]]:[[1-c,1-r,-1],FN[5]]};
const m3=new Map(af(54,i=>[''+f3d(i),i])),apL=(M,v)=>M.map(r=>r[0]*v[0]+r[1]*v[1]+r[2]*v[2]);
const mSy=M=>[M,af(54,i=>{const[p,n]=f3d(i);return m3.get(''+[apL(M,p),apL(M,n)])}),af(6,c=>FN.findIndex(x=>''+x===''+apL(M,FN[c])))];
const cjC=(c,y)=>{const s=toF(c),o=[];for(let i=0;i<54;i++)o[y[1][i]]=F[y[2][F.indexOf(s[i])]];return frF(o.join(''))};
const d4=[];for(const y of[1,-1])for(const w of[0,1])for(const x of[1,-1])for(const z of[1,-1])d4.push(mSy([w?[0,0,x]:[x,0,0],[0,y,0],w?[z,0,0]:[0,0,z]]));
const uSy=mSy([[0,1,0],[0,0,1],[1,0,0]]),m2s=new Map(d4.map((s,i)=>[''+s[0],i])),sMl=new U8(256),sIv=new U8(16);
for(let a=0;a<16;a++)for(let b=0;b<16;b++){const ab=m2s.get(''+[0,1,2].map(i=>[0,1,2].map(j=>d4[a][0][i][0]*d4[b][0][0][j]+d4[a][0][i][1]*d4[b][0][1][j]+d4[a][0][i][2]*d4[b][0][2][j])));sMl[a*16+b]=ab;if(!ab)sIv[a]=b}
for(let s=0;s<16;s++)for(let b=0;b<16;b++)nxS[(s<<4)|b]=sIv[sMl[sIv[s]*16+b]];
{const mm=new Map(af(18,m=>[toF(trn(nC(),m)),m]));for(let s=0;s<16;s++)for(let m=0;m<18;m++)mvC[s*18+m]=mm.get(toF(cjC(trn(nC(),m),d4[s])))}

const CUD=CF.map(x=>x[0]),E0=EF.map(x=>x[0]),E1=EF.map(x=>x[1]);
const cMp=d4.map(s=>af(8,i=>CUD.indexOf(s[1][CUD[i]]))),cMr=d4.map((s,k)=>cjC(trn(nC(),3),s)[1][cMp[k][0]]===1?1:0);
const eMp=d4.map(s=>af(12,i=>{const p=s[1][E0[i]],d=E0.indexOf(p);return d>=0?d:E1.indexOf(p)})),eFl=d4.map(s=>af(12,i=>E0.indexOf(s[1][E0[i]])<0?1:0));
const gTw=o=>o.slice(0,7).reduce((v,x)=>v*3+x,0),sTw=(o,v)=>{let p=0;for(let i=6;i>=0;i--){o[i]=v%3;p+=o[i];v=v/3|0}o[7]=(3-p%3)%3};
const gFl=o=>o.slice(0,11).reduce((v,x)=>(v<<1)|x,0),sFl=(o,v)=>{let p=0;for(let i=10;i>=0;i--){o[i]=v&1;p^=o[i];v>>=1}o[11]=p};
const gSl=p=>{let v=0,x=0;for(let j=11;j>=0;j--)if(p[j]>=8)v+=C(11-j,++x);return v};
const sSl=(p,v)=>{let x=3,o=0;for(let j=0;j<12;j++){const c=C(11-j,x+1);if(v>=c){p[j]=11-x--;v-=c}else p[j]=o++}};
const gPm=(a,n)=>{let v=0;for(let i=0;i<n;i++){let s=0;for(let j=i+1;j<n;j++)if(a[j]<a[i])s++;v+=s*FC[n-1-i]}return v};
const sPm=(a,n,v,o=0)=>{let u=0;for(let i=0;i<n;i++){const f=FC[n-1-i];let q=v/f|0;v%=f;for(let k=0;k<n;k++)if(!(u&(1<<k))&&!q--){a[i+o]=k+o;u|=1<<k;break}}};

for(const m of M2)iG1[m]=1;
const mkT=(n,st,gt,out=new U16(n*18))=>{
  const c=nC();for(let i=0;i<n;i++){st(c,i);for(let f=0;f<6;f++){for(let p=0;p<3;p++)out[i*18+f*3+p]=gt(ml(c,BS[f]));ml(c,BS[f])}}return out;
};
mkT(2187,(c,i)=>{sTw(c[1],i);const o=[];for(let s=0;s<16;s++){for(let j=0;j<8;j++)o[cMp[s][j]]=cMr[s]?(3-c[1][j])%3:c[1][j];twC[i*16+s]=gTw(o)}},c=>gTw(c[1]),twM);
const flM=mkT(2048,(c,i)=>sFl(c[3],i),c=>gFl(c[3])),slM=mkT(495,(c,i)=>sSl(c[2],i),c=>gSl(c[2]));
mkT(40320,(c,i)=>sPm(c[0],8,i),c=>gPm(c[0],8),cpM);
const e2M=new U16(403200),s2M=new U8(240);
{const c=nC();
for(let i=0;i<40320;i++){for(let j=8;j<12;j++)c[2][j]=j;sPm(c[2],8,i);M2.forEach((m,k)=>e2M[i*10+k]=gPm(trn(nC(c),m)[2],8))}
for(let i=0;i<24;i++){for(let j=0;j<8;j++)c[2][j]=j;sPm(c[2],4,i,8);M2.forEach((m,k)=>{const d=trn(nC(c),m)[2];s2M[i*10+k]=gPm([d[8]-8,d[9]-8,d[10]-8,d[11]-8],4)})}}

const bfs=(n,nM,fn,o=new U8(n))=>{
  o.fill(255);o[0]=0;const q=new I32(n);let h=0,t=1;
  while(h<t){const u=q[h++],d=o[u]+1;for(let m=0;m<nM;m++){const v=fn(u,m);if(o[v]===255){o[v]=d;q[t++]=v}}}return o;
};
bfs(40320,18,(u,m)=>cpM[u*18+m],pCP);
const pCS=bfs(967680,10,(u,k)=>cpM[(u/24|0)*18+M2[k]]*24+s2M[u%24*10+k]),pES=bfs(967680,10,(u,k)=>e2M[(u/24|0)*10+k]*24+s2M[u%24*10+k]);

const fsC=new I32(1013760).fill(-1),fsS=new U8(1013760),fsR=[];
{const p=[],o=[],p2=[],o2=[];
for(let x=0;x<1013760;x++){
  if(fsC[x]!==-1)continue;const c=fsR.length;fsR.push(x);sFl(o,x/495|0);sSl(p,x%495);let m=0;
  for(let s=0;s<16;s++){const em=eMp[s],ef=eFl[s];for(let i=0;i<12;i++){const d=em[i],e=p[i];p2[d]=em[e];o2[d]=o[i]^ef[e]^ef[i]}const y=gFl(o2)*495+gSl(p2);if(y===x)m|=1<<s;if(fsC[y]===-1){fsC[y]=c;fsS[y]=s}}
  smA[c]=m;
}}
for(let c=0;c<NC;c++){const x=fsR[c],fl=x/495|0,sl=x%495;for(let m=0;m<18;m++){const y=flM[fl*18+m]*495+slM[sl*18+m],c2=fsC[y],s2=fsS[y];fsM[c*18+m]=(c2<<4)|s2;fsI[c*18+m]=(c2<<4)|sIv[s2]}}

const RF=[1,2,0,4,5,3],UF=[2,0,1,5,3,4];
for(let m=0;m<18;m++)rM1[m]=RF[m/3|0]*3+m%3;for(let m=0;m<18;m++)rM2[m]=rM1[rM1[m]];
const uRt=(m,k)=>{while(k--)m=UF[m/3|0]*3+m%3;return m},ivM=m=>(m/3|0)*3+2-m%3;
const NX1=af(7,l=>{const o=[];for(let f=0;f<6;f++)if(l===6||(f!==l&&f!==l-3))for(let p=0;p<3;p++)o.push(f*3+p);N1L[l]=o.length;o.forEach((v,i)=>N1F[l*16+i]=v);return o});
const NX2=af(7,l=>M2.map((_,k)=>k).filter(k=>{const f=M2[k]/3|0;return l===6||(f!==l&&f!==l-3)})),EPM=af(18,m=>trn(nC(),m)[2]);

prE.fill(204);mdC.fill(12);prE[0]=192;mdC[0]=0;
const gNb=i=>(prE[i>>>1]>>>((i&1)<<2))&15,sNb=(i,v)=>{prE[i>>>1]=i&1?(prE[i>>>1]&15)|(v<<4):(prE[i>>>1]&240)|v};
const exp=(u,nd,q)=>{
  const c=u/2187|0,t=u-c*2187;
  for(let m=0;m<18;m++){
    const k=fsI[c*18+m],c2=k>>>4,t2=twC[(twM[t*18+m]<<4)|(k&15)],vb=c2*2187,v=vb+t2;
    if(gNb(v)===12){
      sNb(v,nd);if(nd<mdC[c2])mdC[c2]=nd;q?.push(v);
      const sm=smA[c2];if(sm>1)for(let s=1;s<16;s++)if(sm&(1<<s)){const vs=vb+twC[(t2<<4)|s];if(gNb(vs)===12){sNb(vs,nd);q?.push(vs)}}
    }
  }
};
let q=[0];for(let d=0;d<7;d++){const nq=d<6?[]:null;for(const u of q)exp(u,d+1,nq);q=nq}
const pI=new I32(buf,prE.o,NU);
for(let d=7;d<11;d++)for(let w=0,tg=d<9?d:12,rx=tg*0x11111111;w<NU;w++){
  const v=pI[w],x=v^rx;if(!((x-0x11111111)&~x&0x88888888))continue;
  for(let k=0;k<8;k++)if(((v>>>(k<<2))&15)===tg){
    const u=w*8+k;if(u>=NS)break;
    if(d<9)exp(u,d+1);
    else{const c=u/2187|0,t=u-c*2187;for(let m=0;m<18;m++){const p=fsI[c*18+m];if(gNb((p>>>4)*2187+twC[(twM[t*18+m]<<4)|(p&15)])===d){sNb(u,d+1);if(d+1<mdC[c])mdC[c]=d+1;break}}}
  }
}

const syC=c=>{const x=gFl(c[3])*495+gSl(c[2]),cid=fsC[x],si=sIv[fsS[x]],tw=gTw(c[1]);return[cid,si,tw,gNb(cid*2187+twC[(tw<<4)|si])]};
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O2=process.env.MAKEFUN_OUTPUT_DIR??'/output',ids=rdd(I).sort();
const pt=new I32(32),eT=new Int8Array(12),eN=new Int8Array(12);
const ph2=(d,tg,cp,e2,s2,ls,tF)=>{
  if(!tg){if(cp||e2||s2)return 0;if(tF>=0&&d>0){const f=pt[d-1]/3|0;if(f===tF||f-3===tF)return 0}return 1}
  const nx=NX2[ls],nt=tg-1;
  for(let i=0;i<nx.length;i++){const k=nx[i],m=M2[k],ns=s2M[s2*10+k],nc=cpM[cp*18+m];if(pCS[nc*24+ns]>nt)continue;const ne=e2M[e2*10+k];if(pES[ne*24+ns]>nt)continue;pt[d]=m;if(ph2(d+1,nt,nc,ne,ns,m/3|0,tF))return 1}
  return 0;
};

const TL=[];
{const ad=(c0,c1,c2,tl)=>{
  TL.push([c0,c1,c2,tl]);
  if(tl.length<3)for(const m of tl.length?NX1[tl[tl.length-1]/3|0]:NG){
    const f0=tl[0]!==undefined?(tl[0]/3|0):-1;
    if(tl.length===1&&((f0===1&&m===13)||(f0===4&&m===4)||(f0===2&&m===16)||(f0===5&&m===7)))continue;
    ad(trn(nC(c0),m),trn(nC(c1),rM1[m]),trn(nC(c2),rM2[m]),[...tl,m]);
  }
};ad(nC(),nC(),nC(),[])}

const sts=ids.map((id,idx)=>{
  const bc=frF(rdf(join(I,id,'cube.txt'),'utf8').trim());
  if(isS(bc))return{i:idx,c:bc,b:[],L:0,m:0,d:1,k:[],t:0,a:0};
  const vcs=[];let cu=bc;
  for(let r=0;r<3;r++){vcs.push([cu,ivC(cu)]);cu=cjC(cu,uSy)}
  const bk=[[],[],[],[]];let vf,vi;
  for(let rt=0;rt<3;rt++)for(let iv=0;iv<2;iv++){
    const v0=vcs[rt][iv],v1=vcs[(rt+1)%3][iv],v2=vcs[(rt+2)%3][iv];
    for(let ti=0;ti<TL.length;ti++){
      const[c0,c1,c2,tl]=TL[ti],tL=tl.length,c=ti?ml(c0,v0,nC()):v0,s0=syC(c),a1=syC(ti?ml(c1,v1,nC()):v1),a2=syC(ti?ml(c2,v2,nC()):v2);
      const p={e:c[2],s:[gPm(c[0],8),s0[0],s0[1],s0[2],a1[0],a1[1],a1[2],a2[0],a2[1],a2[2]],h:s0[3],h1:a1[3],h2:a2[3],r:rt,v:iv,l:tl};
      if(!ti&&!rt){if(!iv)vf=p;else vi=p}
      bk[tL].push(p);
    }
  }
  bk[3].sort((a,b)=>iG1[b.l[2]]-iG1[a.l[2]]);
  const lb=v=>{const h=Math.max(v.h,v.h1,v.h2,pCP[v.s[0]]);return h>0&&v.h===h&&v.h1===h&&v.h2===h?h+1:h};
  const h0=Math.max(lb(vf),lb(vi)),vm=vf.h+vf.h1+vf.h2>=vi.h+vi.h1+vi.h2?vf:vi;
  const tks=[],adB=(k,t)=>{for(const p of bk[t])if(k-t>=p.h)tks.push([1,p,k-t,0])};
  for(let k=0;k<=12;k++)for(let t=0;t<=3;t++)adB(k,t);
  for(let d=h0;d<=15;d++)tks.push([0,vm,d,1]);
  for(let t=0;t<=3;t++)adB(13,t);
  adB(14,2);adB(14,1);
  if(h0<=16)tks.push([0,vm,16,1]);
  adB(14,0);adB(14,3);
  tks.push([0,vm,17,1]);
  return{i:idx,c:bc,b:null,L:23,m:h0,d:0,k:tks,t:0,a:0};
});

const eP2=(st,p,d1,cp)=>{
  const tL=p.l.length;for(let i=0;i<d1;i++)pt[i]=Smv[i];eT.set(p.e);
  for(let s=0;s<d1;s++){const m=EPM[pt[s]];for(let i=0;i<12;i++)eN[i]=eT[m[i]];eT.set(eN)}
  const e2=gPm(eT,8),s2=gPm([eT[8]-8,eT[9]-8,eT[10]-8,eT[11]-8],4),ls=d1?pt[d1-1]/3|0:6;
  const dm=Math.max(pCS[cp*24+s2],pES[e2*24+s2]),mx=Math.min(st.L-1-d1-tL,15),tF=tL?p.l[0]/3|0:-1;
  for(let d2=dm;d2<=mx;d2++)if(ph2(d1,d2,cp,e2,s2,ls,tF)){
    const rw=[...pt.subarray(0,d1+d2),...p.l];st.b=(p.v?rw.reverse().map(ivM):rw).map(m=>uRt(m,p.r));st.L=st.b.length;
    if(st.L<=st.m)st.d=1;return;
  }
};

const svd=sts.map(()=>new I32(418));
const rnQ=(st,qC)=>{
  let sp=0;
  while(!st.d&&st.t<st.k.length&&sp<qC){
    const[md,p,d1,pv]=st.k[st.t],tL=p.l.length,mT=md?st.L-1-tL:d1;
    if(d1+tL>=st.L||(!md&&d1<st.m)){st.a=0;st.t++;continue}
    if(!st.a){
      if(p.h>d1||pCP[p.s[0]]>mT||p.h1>mT||p.h2>mT){st.t++;continue}
      if(!d1){if(!p.s[1]&&!p.s[3])eP2(st,p,0,p.s[0]);st.t++;continue}
      SKA.fill(0);p.s.forEach((v,k)=>SKA[k<<5]=v);SKA[320]=6;ST[0]=0;st.a=1;
    }else{SKA.set(svd[st.i].subarray(0,416));ST[0]=svd[st.i][416]}
    while(sp<qC){
      if(d1+tL>=st.L){st.a=0;st.t++;break}
      ST[1]=0;const rc=stp(d1,md?st.L-1-tL:d1,qC-sp,md);sp+=ST[1];
      if(rc===1){
        if(!md){const rw=[...Smv.subarray(0,d1)],sl=(p.v?rw.reverse().map(ivM):rw).map(m=>uRt(m,p.r));if(isS(sl.reduce((c,m)=>trn(c,m),nC(st.c)))){st.b=sl;st.L=d1;st.d=1;st.a=0;break}}
        else{eP2(st,p,d1,Scp[d1]);if(st.d){st.a=0;break}}
      }else if(!rc){if(!md&&pv&&d1+1>st.m){st.m=d1+1;if(st.L<=st.m)st.d=1}st.a=0;st.t++;break}
      else{svd[st.i].set(SKA,0);svd[st.i][416]=ST[0];break}
    }
  }
  return sp;
};

let tot=0;const BDG=480_000_000,spA=new Float64Array(sts.length);
for(const st of sts){const s=rnQ(st,18_000_000);spA[st.i]+=s;tot+=s}
while(tot<BDG){
  let pk=null,bw=1e18;
  for(const st of sts)if(!st.d&&st.t<st.k.length){const w=spA[st.i]/(st.L>18?3:st.L>17?1:0.05);if(w<bw){bw=w;pk=st}}
  if(!pk)break;
  const s=rnQ(pk,Math.min(8_000_000,BDG-tot));spA[pk.i]+=s;tot+=s;
}
ids.forEach((id,i)=>{mkd(join(O2,id),{recursive:true});wrf(join(O2,id,'solution.txt'),(sts[i].b??[]).map(m=>F[m/3|0]+['','2',"'"][m%3]).join(' ')+'\n')});
