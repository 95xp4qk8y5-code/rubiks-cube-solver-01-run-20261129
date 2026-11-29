import{brotliDecompressSync as G1}from"node:zlib";import{mkdirSync as K1,readdirSync as W1,readFileSync as z1,writeFileSync as _1}
from"node:fs";import{join as y0}from"node:path";(()=>{const w=Uint8Array,C=Uint16Array,A0=Uint32Array,S=Int32Array,x=(t,e)=>[...Array(t)].map((o,n)=>e(n)),z="URFDLB",y=[0,1,2,4,7,9,10,11,13,16],a1=[3,5,6,8,12,14,15,17],A=[1,1];
for(let t=2;t<13;t++)A[t]=A[t-1]*t;const L0=(t,e)=>e<0||e>t?0:A[t]/A[e]/A[t-e]|0,U0=(t,e)=>[...t].map(o=>o.charCodeAt(0)-40).reduce((o,n,r)=>(r%e?o[o.length-1].push(n):o.push([n]),o),[]),g=U0("01<.:N(LW*U3EB7CT@I]RK9[",3),j=U0("-2/;+M)VH8DAFSJ\\?4=QZOX6",2),$=x(54,t=>z[t/9|0]).join(""),k0=g.map(t=>t.map(e=>$[e]).join("")),t0=j.map(t=>t.map(e=>$[e]).join("")),e0=["30124567000000003012456789ab0","41207563200110028123b56749a00","15230467120021000923486715ab322","01235674000000000123567489ab0","026341570120021001a34597826b0","0137452600120021012b456a8937c88"].map(t=>{const e=parseInt(t.slice(28),16);
return[[...t.slice(0,8)].map(Number),[...t.slice(8,16)].map(Number),[...t.slice(16,28)].map(o=>parseInt(o,16)),x(12,o=>e>>o&1)]}
),b=t=>t?t.map(e=>[...e]):[[0,1,2,3,4,5,6,7],[0,0,0,0,0,0,0,0],[0,1,2,3,4,5,6,7,8,9,10,11],[0,0,0,0,0,0,0,0,0,0,0,0]],v=(t,e,o=t)=>{const n=[],r=[],s=[],c=[];
for(let f=0;f<8;f++){const a=e[0][f];n[f]=t[0][a],r[f]=(t[1][a]+e[1][f])%3}for(let f=0;f<12;f++){const a=e[2][f];
s[f]=t[2][a],c[f]=t[3][a]+e[3][f]&1}return o[0]=n,o[1]=r,o[2]=s,o[3]=c,o},M=(t,e)=>{const o=e0[e/3|0];for(let n=0;
n<=e%3;n++)v(t,o);return t},C0=t=>t[0].every((e,o)=>e===o&&!t[1][o])&&t[2].every((e,o)=>e===o&&!t[3][o]),o0=t=>{const e=[...$];
for(let o=0;o<8;o++)for(let n=0;n<3;n++)e[g[o][(n+t[1][o])%3]]=k0[t[0][o]][n];for(let o=0;o<12;o++)for(let n=0;
n<2;n++)e[j[o][n+t[3][o]&1]]=t0[t[2][o]][n];return e.join("")},j0=t=>{const e=b();for(let o=0;o<8;o++){let n=0;
for(;n<3&&t[g[o][n]]!=="U"&&t[g[o][n]]!=="D";)n++;e[0][o]=k0.indexOf(t[g[o][n]]+t[g[o][(n+1)%3]]+t[g[o][(n+2)%3]]),e[1][o]=n}
for(let o=0;o<12;o++){const n=t[j[o][0]],r=t[j[o][1]];let s=t0.indexOf(n+r),c=0;s<0&&(s=t0.indexOf(r+n),c=1),e[2][o]=s,e[3][o]=c}
return e},m1=t=>{const e=b();for(let o=0;o<8;o++)e[0][t[0][o]]=o,e[1][t[0][o]]=(3-t[1][o])%3;for(let o=0;o<12;
o++)e[2][t[2][o]]=o,e[3][t[2][o]]=t[3][o];return e},I=64430,v0=I*2187,n0=v0+7>>>3,I0=new WebAssembly.Memory({initial:1350}
),_=I0.buffer;let O=0;const u1=(t,e)=>{O=O+7&-8;const o=new t(_,O,e);return o.o=O,O+=e*t.BYTES_PER_ELEMENT,o},[L,p1,r0,q,s0,X,D0,D,f0,h1,b1,H,F0,c0,w1,d1,U,P]=[[w,n0*4],[A0,I*18],[A0,I*18],[C,725760],[C,39366],[C,34992],[C,I],[w,I],[w,40320],[w,288],[w,256],[w,18],[w,18],[w,18],[w,112],[w,7],[S,416],[S,2]].map(([t,e])=>u1(t,e)),x1=new S(_,U.o,32),B0=new S(_,U.o+1536,32),M1=new WebAssembly.Instance(new WebAssembly.Module(G1(Buffer.from("GxkEYByHsdukarBwKH5qZNVazuxfcD+ksdds8Cru9U2IhAZ+StgSlo+NkACgUh6oPLHLY3CjASZBQ5z//6dq7r8vwwdgxGdBapYf6hw01vGeUKu1npJVaFAbLC6rbjPEY0VngxQN1gNq7IswEXECNzhDmPKQsr9xK0cUnSf6FFNcDHMfUeJLHD/GcfqQUK4aPvuwBsTxq0x5Pg8gVBnGjuo3D+8Sxw1uOLktIMBd+tv4sPXiyzhkwM8aD0I4GAjrgfESw8BAqnmCAIEiWwGw9S1J0eDi9EMEXTS98WGNAhIOAUJGA4+XjfJAoYXK50G59Lb+YZNY92Nsvik5DBUU7i/CCzuj1lhYlxZ+Xy1MdSiMWzmX7Z4K7p+XP2xQVH+uOpy/MMbDizNoAoJLb/+PFjof2z3ov5+m9PSicLj6YU3EiZ3yztTNoUOQubQwXMog9tqzxZcHGzQJSXjQRUTu9ojqH5SUHpORK+mX4XBginM357J3XmnZr6iWSdhjk/1wcTuq6hW2YGDAqEvO0IEcpptVF1bCIbcchad7sNSpcHsXd884HjJM+SkDdxXVWrw1BZxqrWVefOIEYQMiO65f4DqovAl/ZfbxEzKKwC1EbsNxB5W7aNxD5z4WD7B5iMOjpRJfdKrjodB3u6D9pHWbuvW6Bg==","base64"))),{e:{m:I0}
}).exports.s,E=[[0,1,0],[1,0,0],[0,0,1],[0,-1,0],[-1,0,0],[0,0,-1]],O0=t=>{const e=t/9|0,o=t%9/3|0,n=t%3;return e<1?[[n-1,1,o-1],E[0]]:e<2?[[1,1-o,1-n],E[1]]:e<3?[[n-1,1-o,1],E[2]]:e<4?[[n-1,-1,1-o],E[3]]:e<5?[[-1,1-o,n-1],E[4]]:[[1-n,1-o,-1],E[5]]}
,S1=new Map(x(54,t=>[""+O0(t),t])),l0=(t,e)=>t.map(o=>o[0]*e[0]+o[1]*e[1]+o[2]*e[2]),X0=t=>[t,x(54,e=>{const[o,n]=O0(e);
return S1.get(""+[l0(t,o),l0(t,n)])}),x(6,e=>E.findIndex(o=>""+o==""+l0(t,E[e])))],i0=(t,e)=>{const o=o0(t),n=[];
for(let r=0;r<54;r++)n[e[1][r]]=z[e[2][z.indexOf(o[r])]];return j0(n.join(""))},d=[];for(const t of[1,-1])for(const e of[0,1])for(const o of[1,-1])for(const n of[1,-1])d.push(X0([e?[0,0,o]:[o,0,0],[0,t,0],e?[n,0,0]:[0,0,n]]));
const g1=X0([[0,1,0],[0,0,1],[1,0,0]]),E1=new Map(d.map((t,e)=>[""+t[0],e])),P0=new w(256),T=new w(16);for(let t=0;
t<16;t++)for(let e=0;e<16;e++){const o=E1.get(""+[0,1,2].map(n=>[0,1,2].map(r=>d[t][0][n][0]*d[e][0][0][r]+d[t][0][n][1]*d[e][0][1][r]+d[t][0][n][2]*d[e][0][2][r])));
P0[t*16+e]=o,o||(T[t]=e)}for(let t=0;t<16;t++)for(let e=0;e<16;e++)b1[t<<4|e]=T[P0[T[t]*16+e]];{const t=new Map(x(18,e=>[o0(M(b(),e)),e]));
for(let e=0;e<16;e++)for(let o=0;o<18;o++)h1[e*18+o]=t.get(o0(i0(M(b(),o),d[e])))}const T0=g.map(t=>t[0]),Q=j.map(t=>t[0]),N1=j.map(t=>t[1]),G0=d.map(t=>x(8,e=>T0.indexOf(t[1][T0[e]]))),y1=d.map((t,e)=>i0(M(b(),3),t)[1][G0[e][0]]===1?1:0),A1=d.map(t=>x(12,e=>{const o=t[1][Q[e]],n=Q.indexOf(o);
return n>=0?n:N1.indexOf(o)})),L1=d.map(t=>x(12,e=>Q.indexOf(t[1][Q[e]])<0?1:0)),a0=t=>t.slice(0,7).reduce((e,o)=>e*3+o,0),U1=(t,e)=>{let o=0;
for(let n=6;n>=0;n--)t[n]=e%3,o+=t[n],e=e/3|0;t[7]=(3-o%3)%3},m0=t=>t.slice(0,11).reduce((e,o)=>e<<1|o,0),K0=(t,e)=>{let o=0;
for(let n=10;n>=0;n--)t[n]=e&1,o^=t[n],e>>=1;t[11]=o},u0=t=>{let e=0,o=0;for(let n=11;n>=0;n--)t[n]>=8&&(e+=L0(11-n,++o));
return e},W0=(t,e)=>{let o=3,n=0;for(let r=0;r<12;r++){const s=L0(11-r,o+1);e>=s?(t[r]=11-o--,e-=s):t[r]=n++}}
,F=(t,e)=>{let o=0;for(let n=0;n<e;n++){let r=0;for(let s=n+1;s<e;s++)t[s]<t[n]&&r++;o+=r*A[e-1-n]}return o},p0=(t,e,o,n=0)=>{let r=0;
for(let s=0;s<e;s++){const c=A[e-1-s];let f=o/c|0;o%=c;for(let a=0;a<e;a++)if(!(r&1<<a)&&!f--){t[s+n]=a+n,r|=1<<a;
break}}};for(const t of y)c0[t]=1;const Y=(t,e,o,n=new C(t*18))=>{const r=b();for(let s=0;s<t;s++){e(r,s);for(let c=0;
c<6;c++){for(let f=0;f<3;f++)n[s*18+c*3+f]=o(v(r,e0[c]));v(r,e0[c])}}return n};Y(2187,(t,e)=>{U1(t[1],e);const o=[];
for(let n=0;n<16;n++){for(let r=0;r<8;r++)o[G0[n][r]]=y1[n]?(3-t[1][r])%3:t[1][r];X[e*16+n]=a0(o)}},t=>a0(t[1]),s0);
const k1=Y(2048,(t,e)=>K0(t[3],e),t=>m0(t[3])),C1=Y(495,(t,e)=>W0(t[2],e),t=>u0(t[2]));Y(40320,(t,e)=>p0(t[0],8,e),t=>F(t[0],8),q);
const h0=new C(403200),Z=new w(240);{const t=b();for(let e=0;e<40320;e++){for(let o=8;o<12;o++)t[2][o]=o;p0(t[2],8,e),y.forEach((o,n)=>h0[e*10+n]=F(M(b(t),o)[2],8))}
for(let e=0;e<24;e++){for(let o=0;o<8;o++)t[2][o]=o;p0(t[2],4,e,8),y.forEach((o,n)=>{const r=M(b(t),o)[2];Z[e*10+n]=F([r[8]-8,r[9]-8,r[10]-8,r[11]-8],4)}
)}}const b0=(t,e,o,n=new w(t))=>{n.fill(255),n[0]=0;const r=new S(t);let s=0,c=1;for(;s<c;){const f=r[s++],a=n[f]+1;
for(let u=0;u<e;u++){const m=o(f,u);n[m]===255&&(n[m]=a,r[c++]=m)}}return n};b0(40320,18,(t,e)=>q[t*18+e],f0);
const z0=b0(967680,10,(t,e)=>q[(t/24|0)*18+y[e]]*24+Z[t%24*10+e]),_0=b0(967680,10,(t,e)=>h0[(t/24|0)*10+e]*24+Z[t%24*10+e]),G=new S(1013760).fill(-1),w0=new w(1013760),d0=[];
{const t=[],e=[],o=[],n=[];for(let r=0;r<1013760;r++){if(G[r]!==-1)continue;const s=d0.length;d0.push(r),K0(e,r/495|0),W0(t,r%495);
let c=0;for(let f=0;f<16;f++){const a=A1[f],u=L1[f];for(let i=0;i<12;i++){const p=a[i],l=t[i];o[p]=a[l],n[p]=e[i]^u[l]^u[i]}
const m=m0(n)*495+u0(o);m===r&&(c|=1<<f),G[m]===-1&&(G[m]=s,w0[m]=f)}D0[s]=c}}for(let t=0;t<I;t++){const e=d0[t],o=e/495|0,n=e%495;
for(let r=0;r<18;r++){const s=k1[o*18+r]*495+C1[n*18+r],c=G[s],f=w0[s];p1[t*18+r]=c<<4|f,r0[t*18+r]=c<<4|T[f]}
}const j1=[1,2,0,4,5,3],v1=[2,0,1,5,3,4];for(let t=0;t<18;t++)H[t]=j1[t/3|0]*3+t%3;for(let t=0;t<18;t++)F0[t]=H[H[t]];
const q0=(t,e)=>{for(;e--;)t=v1[t/3|0]*3+t%3;return t},H0=t=>(t/3|0)*3+2-t%3,I1=x(7,t=>{const e=[];for(let o=0;
o<6;o++)if(t===6||o!==t&&o!==t-3)for(let n=0;n<3;n++)e.push(o*3+n);return d1[t]=e.length,e.forEach((o,n)=>w1[t*16+n]=o),e}
),D1=x(7,t=>y.map((e,o)=>o).filter(e=>{const o=y[e]/3|0;return t===6||o!==t&&o!==t-3})),F1=x(18,t=>M(b(),t)[2]);
L.fill(204),D.fill(12),L[0]=192,D[0]=0;const J=t=>L[t>>>1]>>>((t&1)<<2)&15,x0=(t,e)=>{L[t>>>1]=t&1?L[t>>>1]&15|e<<4:L[t>>>1]&240|e}
,Q0=(t,e,o)=>{const n=t/2187|0,r=t-n*2187;for(let s=0;s<18;s++){const c=r0[n*18+s],f=c>>>4,a=X[s0[r*18+s]<<4|c&15],u=f*2187,m=u+a;
if(J(m)===12){x0(m,e),e<D[f]&&(D[f]=e),o?.push(m);const i=D0[f];if(i>1){for(let p=1;p<16;p++)if(i&1<<p){const l=u+X[a<<4|p];
J(l)===12&&(x0(l,e),o?.push(l))}}}}};let Y0=[0];for(let t=0;t<7;t++){const e=t<6?[]:null;for(const o of Y0)Q0(o,t+1,e);
Y0=e}const B1=new S(_,L.o,n0);for(let t=7;t<11;t++)for(let e=0,o=t<9?t:12,n=o*286331153;e<n0;e++){const r=B1[e],s=r^n;
if(s-286331153&~s&2290649224){for(let c=0;c<8;c++)if((r>>>(c<<2)&15)===o){const f=e*8+c;if(f>=v0)break;if(t<9)Q0(f,t+1);
else{const a=f/2187|0,u=f-a*2187;for(let m=0;m<18;m++){const i=r0[a*18+m];if(J((i>>>4)*2187+X[s0[u*18+m]<<4|i&15])===t){x0(f,t+1),t+1<D[a]&&(D[a]=t+1);
break}}}}}}const M0=t=>{const e=m0(t[3])*495+u0(t[2]),o=G[e],n=T[w0[e]],r=a0(t[1]);return[o,n,r,J(o*2187+X[r<<4|n])]}
,Z0=process.env,J0=Z0.MAKEFUN_INPUT_DIR??"/input",R0=Z0.MAKEFUN_OUTPUT_DIR??"/output",V0=W1(J0).sort(),B=new S(32),N=new Int8Array(12),$0=new Int8Array(12),t1=(t,e,o,n,r,s,c)=>{if(!e){if(o||n||r)return 0;
if(c>=0&&t>0){const u=B[t-1]/3|0;if(u===c||u-3===c)return 0}return 1}const f=D1[s],a=e-1;for(let u=0;u<f.length;
u++){const m=f[u],i=y[m],p=Z[r*10+m],l=q[o*18+i];if(z0[l*24+p]>a)continue;const h=h0[n*10+m];if(!(_0[h*24+p]>a)&&(B[t]=i,t1(t+1,a,l,h,p,i/3|0,c)))return 1}
return 0},S0=[];{const t=(e,o,n,r)=>{if(S0.push([e,o,n,r]),r.length<3)for(const s of r.length?I1[r[r.length-1]/3|0]:a1){const c=r[0]!==void 0?r[0]/3|0:-1;
r.length===1&&(c===1&&s===13||c===4&&s===4||c===2&&s===16||c===5&&s===7)||t(M(b(e),s),M(b(o),H[s]),M(b(n),F0[s]),[...r,s])}
};t(b(),b(),b(),[])}const K=V0.map((t,e)=>{const o=j0(z1(y0(J0,t,"cube.txt"),"utf8").trim());if(C0(o))return{i:e,c:o,b:[],L:0,m:0,d:1,k:[],t:0,a:0}
;const n=[];let r=o;for(let l=0;l<3;l++)n.push([r,m1(r)]),r=i0(r,g1);const s=[[],[],[],[]];let c,f;for(let l=0;
l<3;l++)for(let h=0;h<2;h++){const W=n[l][h],r1=n[(l+1)%3][h],s1=n[(l+2)%3][h];for(let k=0;k<S0.length;k++){const[O1,X1,P1,f1]=S0[k],T1=f1.length,E0=k?v(O1,W,b()):W,c1=M0(E0),l1=M0(k?v(X1,r1,b()):r1),i1=M0(k?v(P1,s1,b()):s1),N0={e:E0[2],s:[F(E0[0],8),...c1.slice(0,3),...l1.slice(0,3),...i1.slice(0,3)],h:c1[3],h1:l1[3],h2:i1[3],r:l,v:h,l:f1}
;!k&&!l&&(h?f=N0:c=N0),s[T1].push(N0)}}s[3].sort((l,h)=>c0[h.l[2]]-c0[l.l[2]]);const a=l=>{const h=Math.max(l.h,l.h1,l.h2,f0[l.s[0]]);
return h>0&&l.h===h&&l.h1===h&&l.h2===h?h+1:h},u=Math.max(a(c),a(f)),m=c.h+c.h1+c.h2>=f.h+f.h1+f.h2?c:f,i=[],p=(l,h)=>{for(const W of s[h])l-h>=W.h&&i.push([1,W,l-h,0])}
;for(let l=0;l<=12;l++)for(let h=0;h<=3;h++)p(l,h);for(let l=u;l<=15;l++)i.push([0,m,l,1]);for(let l=0;l<=3;l++)p(13,l);
return p(14,2),p(14,1),u<=16&&i.push([0,m,16,1]),p(14,0),p(14,3),i.push([0,m,17,1]),{i:e,c:o,b:null,L:23,m:u,d:0,k:i,t:0,a:0}
}),e1=(t,e,o,n)=>{const r=e.l.length;for(let i=0;i<o;i++)B[i]=B0[i];N.set(e.e);for(let i=0;i<o;i++){const p=F1[B[i]];
for(let l=0;l<12;l++)$0[l]=N[p[l]];N.set($0)}const s=F(N,8),c=F([N[8]-8,N[9]-8,N[10]-8,N[11]-8],4),f=o?B[o-1]/3|0:6,a=Math.max(z0[n*24+c],_0[s*24+c]),u=Math.min(t.L-1-o-r,15),m=r?e.l[0]/3|0:-1;
for(let i=a;i<=u;i++)if(t1(o,i,n,s,c,f,m)){const p=[...B.subarray(0,o+i),...e.l];t.b=(e.v?p.reverse().map(H0):p).map(l=>q0(l,e.r)),t.L=t.b.length,t.L<=t.m&&(t.d=1);
return}},R=K.map(()=>new S(418)),o1=(t,e)=>{let o=0;for(;!t.d&&t.t<t.k.length&&o<e;){const[n,r,s,c]=t.k[t.t],f=r.l.length,a=n?t.L-1-f:s;
if(s+f>=t.L||!n&&s<t.m){t.a=0,t.t++;continue}if(t.a)U.set(R[t.i].subarray(0,416)),P[0]=R[t.i][416];else{if(r.h>s||f0[r.s[0]]>a||r.h1>a||r.h2>a){t.t++;
continue}if(!s){!r.s[1]&&!r.s[3]&&e1(t,r,0,r.s[0]),t.t++;continue}U.fill(0),r.s.forEach((u,m)=>U[m<<5]=u),U[320]=6,P[0]=0,t.a=1}
for(;o<e;){if(s+f>=t.L){t.a=0,t.t++;break}P[1]=0;const u=M1(s,n?t.L-1-f:s,e-o,n);if(o+=P[1],u===1)if(n){if(e1(t,r,s,x1[s]),t.d){t.a=0;
break}}else{const m=[...B0.subarray(0,s)],i=(r.v?m.reverse().map(H0):m).map(p=>q0(p,r.r));if(C0(i.reduce((p,l)=>M(p,l),b(t.c)))){t.b=i,t.L=s,t.d=1,t.a=0;
break}}else if(u){R[t.i].set(U,0),R[t.i][416]=P[0];break}else{!n&&c&&s+1>t.m&&(t.m=s+1,t.L<=t.m&&(t.d=1)),t.a=0,t.t++;
break}}}return o};let V=0;const n1=48e7,g0=new Float64Array(K.length);for(const t of K){const e=o1(t,18e6);g0[t.i]+=e,V+=e}
for(;V<n1;){let t=null,e=1e18;for(const n of K)if(!n.d&&n.t<n.k.length){const r=g0[n.i]/(n.L>18?3:n.L>17?1:.05);
r<e&&(e=r,t=n)}if(!t)break;const o=o1(t,Math.min(8e6,n1-V));g0[t.i]+=o,V+=o}V0.forEach((t,e)=>{K1(y0(R0,t),{recursive:!0}
),_1(y0(R0,t,"solution.txt"),(K[e].b??[]).map(o=>z[o/3|0]+["","2","'"][o%3]).join(" ")+`
`)})})();
