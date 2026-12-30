import * as T from 'three';
const W=1080,H=1920,cv=document.getElementById('c'),g=cv.getContext('2d');
const D=await (await fetch('/timeline.json')).json(),M=D.match,TL=D.timeline;
await Promise.all([document.fonts.load('80px A'),document.fonts.load('80px B')]);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t;
const out=t=>1-Math.pow(1-cl(t),4),back=t=>{t=cl(t);const c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)},io=t=>{t=cl(t);return t*t*(3-2*t)};
let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
// ---------- 3D stadium
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.75;
const S=new T.Scene();S.background=new T.Color('#0a1636');S.fog=new T.Fog('#14285a',70,260);
const cam=new T.PerspectiveCamera(55,W/H,.1,500);
S.add(new T.HemisphereLight('#bcd4ff','#10301a',1.5));const sun=new T.DirectionalLight('#ffffff',2.2);sun.position.set(30,60,20);S.add(sun);
function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
const pitch=tex(4096,2650,(c,w,h)=>{const k=w/110;for(let i=0;i<22;i++){c.fillStyle=i%2?'#4a9a35':'#3a842b';c.fillRect(i*w/22,0,w/22+1,h)}
 for(let i=0;i<260000;i++){c.fillStyle=rnd()>.5?'rgba(140,210,90,.10)':'rgba(0,30,0,.14)';c.fillRect(rnd()*w,rnd()*h,2,7)}
 c.strokeStyle='#eef6ee';c.lineWidth=.13*k;c.translate(2.5*k,1.6*k);const r=(x,y,a,b)=>c.strokeRect(x*k,y*k,a*k,b*k);r(0,0,105,68);
 c.beginPath();c.moveTo(52.5*k,0);c.lineTo(52.5*k,68*k);c.stroke();c.beginPath();c.arc(52.5*k,34*k,9.15*k,0,7);c.stroke();
 r(0,13.84,16.5,40.32);r(88.5,13.84,16.5,40.32);r(0,24.84,5.5,18.32);r(99.5,24.84,5.5,18.32);
 c.beginPath();c.arc(11*k,34*k,9.15*k,-.925,.925);c.stroke();c.beginPath();c.arc(94*k,34*k,9.15*k,Math.PI-.925,Math.PI+.925);c.stroke()});
const grass=new T.Mesh(new T.PlaneGeometry(110,71.2),new T.MeshLambertMaterial({map:pitch}));grass.rotation.x=-Math.PI/2;S.add(grass);
const base=new T.Mesh(new T.PlaneGeometry(300,300),new T.MeshLambertMaterial({color:'#0b2414'}));base.rotation.x=-Math.PI/2;base.position.y=-.05;S.add(base);
const glow=tex(128,128,(c)=>{const q=c.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.15,'rgba(230,240,255,.8)');q.addColorStop(.4,'rgba(150,190,255,.18)');q.addColorStop(1,'rgba(100,150,255,0)');c.fillStyle=q;c.fillRect(0,0,128,128)});
// stands: rounded-rectangle rings
const ring=(a,b,n,r=9)=>{const p=[];for(let i=0;i<n;i++){const u=i/n*Math.PI*2,c=Math.cos(u),s=Math.sin(u),e=2/5;p.push([Math.sign(c)*Math.pow(Math.abs(c),e)*a,Math.sign(s)*Math.pow(Math.abs(s),e)*b])}return p};
// resample a closed outline at equal spacing so that the seats are evenly filled
const even=(p,n,o)=>{const L=[0];for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];L.push(L[i]+Math.hypot(q[0]-p[i][0],q[1]-p[i][1]))}const r=[];let k=0;for(let i=0;i<n;i++){const l=(i+o)/n*L[p.length];while(L[k+1]<l)k++;const u=(l-L[k])/(L[k+1]-L[k]),A=p[k],B=p[(k+1)%p.length];r.push([A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u])}return r};
const pos=[],col=[],home=new T.Color(M.home.c1),h2=new T.Color(M.home.c2),aw=new T.Color(M.away.c1);
const steps=[];for(let r=0;r<34;r++){const up=r>15?5:0,a=60+r*.95+(up?2:0),b=41+r*.95+(up?2:0),y=1.6+r*.62+up;const pts=even(ring(a,b,1200),660,rnd());steps.push([a,b,y]);
 for(const[x,z]of pts){if(rnd()<.06)continue;pos.push(x+rnd()*.5,y+.55+rnd()*.25,z+rnd()*.5);const q=rnd(),away=x>40&&z>10;const c=(away?(q<.6?aw:new T.Color(M.away.c2)):(q<.45?home:q<.75?h2:new T.Color().setHSL(rnd(),.35,.35))).clone().multiplyScalar(.5+rnd()*.6);col.push(c.r,c.g,c.b)}}
const cg=new T.BufferGeometry();cg.setAttribute('position',new T.Float32BufferAttribute(pos,3));cg.setAttribute('color',new T.Float32BufferAttribute(col,3));
const dot=tex(32,32,c=>{c.fillStyle='#fff';c.beginPath();c.arc(16,10,7,0,7);c.fill();c.beginPath();c.roundRect(5,16,22,16,7);c.fill()});
const crowd=new T.Points(cg,new T.PointsMaterial({size:1.05,vertexColors:true,map:dot,alphaTest:.5}));S.add(crowd);const cy=Float32Array.from(pos);
for(let k=0;k<2;k++){const A=steps[k?16:0],B=steps[k?33:15],n=160,p1=ring(A[0],A[1],n),p2=ring(B[0]+1,B[1]+1,n),v=[],ix=[];for(let i=0;i<n;i++){v.push(p1[i][0],A[2],p1[i][1],p2[i][0],B[2]+.5,p2[i][1]);const j=(i+1)%n;ix.push(i*2,i*2+1,j*2,j*2,i*2+1,j*2+1)}
 const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setIndex(ix);q.computeVertexNormals();S.add(new T.Mesh(q,new T.MeshLambertMaterial({color:'#0f1a33',side:2})))}
{const mk=(y0,y1,a,b,color)=>{const n=160,p=ring(a,b,n),v=[],ix=[];for(let i=0;i<n;i++){v.push(p[i][0],y0,p[i][1],p[i][0],y1,p[i][1]);const j=(i+1)%n;ix.push(i*2,i*2+1,j*2,j*2,i*2+1,j*2+1)}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setIndex(ix);S.add(new T.Mesh(q,new T.MeshBasicMaterial({color,side:2})))};
 mk(0,1.2,58.5,39.5,'#12306e');mk(1.2,1.32,58.5,39.5,'#9fd0ff');mk(12,16.3,75,56,'#0a1228');mk(14.2,14.6,74.9,55.9,'#4da3ff');mk(29,33,96,77,'#0a1020');mk(30.6,31.1,95.8,76.8,'#cfe4ff')}
const lamps=[];for(const p of ring(92,73,30)){const s=new T.Sprite(new T.SpriteMaterial({map:glow,blending:T.AdditiveBlending,depthWrite:false,fog:false}));s.position.set(p[0],34,p[1]);s.scale.setScalar(17);S.add(s);lamps.push(s)}
// goals
const net=[];function goal(sx){const G=new T.Group(),mt=new T.MeshStandardMaterial({color:'#fff',emissive:'#888'});const bar=(x,y,z,l,ax)=>{const m=new T.Mesh(new T.CylinderGeometry(.07,.07,l,16),mt);m.position.set(x,y,z);if(ax)m.rotation.x=Math.PI/2;G.add(m)};
 bar(0,1.22,-3.66,2.44);bar(0,1.22,3.66,2.44);bar(0,2.44,0,7.4,1);
 const nx=44,ny=16,v=[],ix=[],id=(i,j)=>i*(ny+1)+j;for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++){const z=-3.66+i/nx*7.32,y=2.44*(1-j/ny);v.push(1.1+1.0*(j/ny),y,z);if(i<nx)ix.push(id(i,j),id(i+1,j));if(j<ny)ix.push(id(i,j),id(i,j+1))}
 for(const z of[-3.66,3.66])for(let j=0;j<=ny;j++){const y=2.44*(1-j/ny),o=v.length/3;v.push(0,y,z,1.1+j/ny,y,z);ix.push(o,o+1)}for(let i=0;i<=nx;i++){const z=-3.66+i/nx*7.32,o=v.length/3;v.push(0,2.44,z,1.1,2.44,z);ix.push(o,o+1)}
 const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setIndex(ix);G.add(new T.LineSegments(q,new T.LineBasicMaterial({color:'#eef3ff',transparent:true,opacity:.6})));
 G.position.x=sx*52.5;G.scale.x=sx;S.add(G);net.push({q,o:Float32Array.from(v),n:(nx+1)*(ny+1)})}goal(1);goal(-1);
// ball
const bg=new T.IcosahedronGeometry(.36,40),P=(1+Math.sqrt(5))/2,iv=[];for(const a of[-1,1])for(const b of[-P,P])iv.push([0,a,b],[a,b,0],[b,0,a]);const IV=iv.map(a=>new T.Vector3(...a).normalize()),bc=[],bp=bg.attributes.position,tv=new T.Vector3();
for(let i=0;i<bp.count;i++){tv.fromBufferAttribute(bp,i).normalize();const d=IV.map(q=>q.dot(tv)).sort((a,b)=>b-a);const k=d[0]>.94?.03:(d[0]-d[1]<.016?.45:.95);bc.push(k,k,k)}
bg.setAttribute('color',new T.Float32BufferAttribute(bc,3));const ball=new T.Mesh(bg,new T.MeshStandardMaterial({vertexColors:true,roughness:.4}));S.add(ball);
const shade=new T.Mesh(new T.CircleGeometry(.5,24),new T.MeshBasicMaterial({color:'#000',transparent:true,opacity:.35,depthWrite:false}));shade.rotation.x=-Math.PI/2;S.add(shade);
function bulge(x){const N=net[0],p=N.q.attributes.position,o=N.o;for(let i=0;i<N.n;i++){const y=o[i*3+1]-x.y,z=o[i*3+2]-x.z;p.array[i*3]=o[i*3]+x.a*Math.exp(-(y*y+z*z)/1.1)}p.needsUpdate=true}
function shot(kind,t,d){const p=t/d,c=cam.position,B=ball.position;let look=[0,0,0],fov=55;bulge({y:0,z:0,a:0});
 const strike=(h,tz,ty)=>{const u=cl(t/h),a=t-h;if(a<0){B.set(mix(30,53.6,u),mix(.4,ty,u)+Math.sin(u*Math.PI)*1.6,mix(8,tz,u*u))}else{const k=Math.exp(-a*2.6)*Math.cos(a*9);bulge({y:ty,z:tz,a:1.1*k});B.set(53.7+.8*k,Math.max(.36,ty-4.5*a*a),tz)}return a};
 if(kind==='net'){const a=strike(.62,-1.2,1.75);const sh=a>0?Math.exp(-a*6)*.16:0;c.set(57.4-p*.9,1.5+Math.sin(t*60)*sh,-.6+p*1.2+Math.cos(t*53)*sh);look=[40,1.9,1];fov=62}
 else if(kind==='net2'){const hs=TLs.s.goals.map(q=>q[1]*d);const i=t<hs[0]+.55?0:1;t-=hs[i]-.62;if(t<0){B.set(30,.4,8)}else strike(.62,i?1.6:-1.7,i?.9:1.9);c.set(mix(43,45,p),2.1,i?-5:5.5);look=[53,1.35,0];fov=62}
 else if(kind==='aerial'){const a=-.5+p*.5;c.set(Math.cos(a)*74,mix(52,34,io(p)),Math.sin(a)*74);look=[0,2,0];B.set(0,.36,0);fov=66}
 else if(kind==='aerial2'){const a=2.4+p*.5;c.set(Math.cos(a)*34,mix(12,20,p),Math.sin(a)*34);look=[0,8,0];B.set(0,.36,0);fov=68}
 else if(kind==='run'||kind==='run2'){const x=kind==='run'?mix(-30,28,p):mix(25,-22,p),s=kind==='run'?1:-1;B.set(x,.36+Math.abs(Math.sin(t*5))*.3,Math.sin(t*1.7)*2);c.set(x-s*4.2,1.15,B.z+1.1);look=[x+s*7,2.9,B.z*.6];fov=66}
 else if(kind==='goal'){c.set(mix(31,38,p),1.5,mix(-5,3,p));look=[53,2.6,0];B.set(41.5,.36,.2);fov=55}
 else{c.set(mix(-8,-4,p),.75,mix(9,6,p));look=[14,5.2,-16];B.set(-1.2,.36,1.2);fov=64}
 cam.fov=fov;cam.updateProjectionMatrix();cam.lookAt(...look);ball.rotation.set(t*7,t*3,-t*9);shade.position.set(B.x,.02,B.z);shade.scale.setScalar(1/(1+B.y*.4))}
let TLs;
// ---------- 2D
const col1=s=>M[s].c1;
function txt(s,x,y,z,{f='A',c='#fff',al='center',ls=0,sh=1,max=960}={}){g.font=`${z}px ${f}`;g.letterSpacing=ls+'px';let w=g.measureText(s).width;if(w>max){z*=max/w;g.font=`${z}px ${f}`}g.textAlign=al;g.textBaseline='alphabetic';g.shadowColor='rgba(0,0,0,.65)';g.shadowBlur=sh*28;g.shadowOffsetY=sh*6;g.fillStyle=c;g.fillText(s,x,y);g.shadowColor='transparent';g.shadowOffsetY=0;g.letterSpacing='0px'}
function pop(x,y,k,f){g.save();g.translate(x,y);g.scale(k,k);f();g.restore()}
function slab(x,y,w,h,c,sk=.12){g.save();g.transform(1,0,-sk,1,x+h*sk/2,y);g.fillStyle=c;g.fillRect(0,0,w,h);g.restore()}
function shirt(side,x,y,s,label){const a=M[side];g.save();g.translate(x,y);g.scale(s,s);const b=new Path2D('M-70,-165 Q0,-120 70,-165 L125,-140 L205,-40 L145,15 L112,-25 L118,190 Q0,212 -118,190 L-112,-25 L-145,15 L-205,-40 L-125,-140 Z');
 g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=40;g.shadowOffsetY=20;g.fillStyle=a.c1;g.fill(b);g.shadowColor='transparent';g.save();g.clip(b);for(let i=-4;i<5;i++)if(i&1){g.fillStyle=a.c2;g.fillRect(i*46-23,-200,46,420)}
 const q=g.createLinearGradient(-200,0,200,0);q.addColorStop(0,'rgba(0,0,0,.5)');q.addColorStop(.35,'rgba(255,255,255,.12)');q.addColorStop(.6,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=q;g.fillRect(-220,-220,440,440);
 if(label){g.fillStyle='rgba(8,14,36,.72)';g.fillRect(-120,-88,240,60)}g.restore();g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=3;g.stroke(b);if(label)txt(label,0,-40,48,{sh:0,max:205});g.restore()}
const Y='#ffd21f';
const SC={
 duel(s,t){const k=(d)=>out((t-d)/.9);[[s.a,.15,330],[s.b,2.4,890]].forEach(([q,d,y],i)=>{if(t<d-.05)return;const e=back((t-d)/.35),n=Math.round(q.n*k(d));pop(540,y,e,()=>{slab(-330,-150,660,82,col1(q.side));txt(q.label,0,-86,64,{f:'B',sh:0,max:600});txt(n,0,215,300,{c:i?'#fff':Y})})});if(t>.4)txt(s.unit,540,640,54,{f:'B',ls:8})},
 versus(s,t){const e=out(t/.5);shirt('home',mix(-300,285,e),560,1.12);shirt('away',mix(1380,795,e),560,1.12);if(t>.35)pop(540,590,back((t-.35)/.3),()=>txt('VS',0,50,170,{c:Y}));
  pop(540,960,out((t-.3)/.4),()=>{txt(M.home.name,-255,0,112,{max:480});txt(M.away.name,255,0,112,{max:440})});s.lines.forEach((l,i)=>{const q=out((t-1.1-i*.9)/.35);if(q>0){g.globalAlpha=q;slab(540-390*q,1050+i*118,780*q,98,i?'rgba(8,14,36,.85)':Y);txt(l,540,1123+i*118,68,{f:'B',c:i?'#fff':'#0a1024',sh:0});g.globalAlpha=1}})},
 stats(s,t){const q=back((t-.2)/.35);if(t>.2)pop(540,330,q,()=>{slab(-300,-130,600,180,col1(s.side));txt(s.title,0,20,160,{sh:0})});s.rows.forEach(([l,n],i)=>{const d=[1.7,3.1,4.4][i],e=out((t-d)/.4);if(e<=0)return;g.globalAlpha=e;const x=mix(-200,110,e),y=560+i*215;slab(x,y,860,180,'rgba(8,14,36,.82)');slab(x-26,y,18,180,i?'#fff':Y);txt(Math.round(n*out((t-d)/.7)),x+60,y+152,160,{al:'left',c:i?'#fff':Y,sh:0});txt(l,x+820,y+118,78,{f:'B',al:'right',sh:0});g.globalAlpha=1})},
 big(s,t){if(t>.7)pop(540,330,back((t-.7)/.35),()=>{slab(-350,-140,700,190,col1(s.side));txt(s.title,0,20,160,{sh:0,max:600})});
  if(t>1.8){g.globalAlpha=out((t-1.8)/.3);slab(130,470,820,110,'rgba(8,14,36,.85)');txt(s.sub,540,549,76,{f:'B',sh:0});g.globalAlpha=1}
  if(t>3.7){pop(540,850,back((t-3.7)/.35),()=>txt(s.n,0,130,430,{c:Y}));txt(s.foot,540,1080,72,{f:'B'})}},
 shirts(s,t,d){s.items.forEach(([n,side,st,ok],i)=>{const t0=i?d*.33:.05,e=out((t-t0)/.45);if(t<t0)return;const x=mix(i?1400:-320,i?775:305,e);shirt(side,x,600,1.12,n);const u=back((t-t0-(i?1.7:.55))/.3);if(t>t0+(i?1.7:.55))pop(x,930,u,()=>{slab(-215,-62,430,110,ok?'#18a558':Y);txt(st,0,18,66,{f:'B',c:ok?'#fff':'#0a1024',sh:0,max:390})})})},
 score(s,t,d){let n=0,f=0;for(const[m,q]of s.goals)if(t>q*d){n++;f=Math.exp(-(t-q*d)*4)}const A=s.goals[0][1]*d,B=s.goals[1][1]*d;const min=t<A?Math.floor(mix(1,86,io(t/A))):t<B?Math.floor(mix(86,90,(t-A)/(B-A))):90;
  txt(s.title,540,250,66,{f:'B',ls:10,c:Y});slab(90,300,900,270,'rgba(8,14,36,.88)',.06);slab(90,300,16,270,col1('home'),.06);slab(974,300,16,270,col1('away'),.06);txt(M.home.name,255,465,80,{f:'B',sh:0,max:235});txt(M.away.name,832,465,80,{f:'B',sh:0,max:215});pop(540,435,1+f*.35,()=>txt(`${s.home}-${n}`,0,75,190,{c:f>.1?Y:'#fff',sh:0}));
  pop(540,680,1+f*.3,()=>txt(min+"'",0,40,150,{c:n?Y:'#fff'}))},
 year(s,t,d){const u=io((t-1.6)/1.1),y=t<1.6?s.a:Math.round(mix(s.a,s.b,u));pop(540,640,back((t-.1)/.4)*(1+t*.015),()=>txt(y,0,150,460,{c:Y,max:940}));txt(s.title,540,900,82,{f:'B',max:940})},
 predict(s,t){pop(540,300,back((t-.1)/.35),()=>txt(s.title,0,40,150,{c:Y}));const e=out((t-.3)/.5);shirt('home',mix(-300,205,e),640,.8);shirt('away',mix(1380,875,e),640,.8);['?','?'].forEach((c,i)=>pop(i?620:460,650,1+.08*Math.sin(t*7+i*2),()=>txt(c,0,70,190)));txt('–',540,700,120);
  const u=out((t-2.4)/.45);if(u>0){g.globalAlpha=u;const y=mix(1150,960,u);g.fillStyle='#fff';g.beginPath();g.roundRect(110,y,860,130,65);g.fill();const m=`${M.home.name} _ - _ ${M.away.name}`,n=Math.floor(cl((t-2.8)/1.1)*m.length);txt(m.slice(0,n)+(t*2%1<.5?'|':''),165,y+88,66,{f:'B',c:'#0a1024',al:'left',sh:0,max:760});g.globalAlpha=1}}
};
const U=x=>x.replace(/[.,]$/,'').toUpperCase();
function caps(q,t){const w=q.cap.split(' '),wt=w.map(x=>x.replace(/\d+/g,m=>'x'.repeat(m.length*5)).length+1+(/[.,:?]$/.test(x)?4:0)),tot=wt.reduce((a,b)=>a+b),dur=q.ve-q.vs;let a=q.vs;const tm=wt.map(x=>{const s=a;a+=x/tot*dur;return s});
 const gr=[];let c=[],n=0;w.forEach((x,i)=>{c.push(i);n+=x.length+1;if(n>15||/[.,:?]$/.test(x)){gr.push(c);c=[];n=0}});if(c.length)gr.push(c);
 let k=gr.findIndex((r,i)=>t<(gr[i+1]?tm[gr[i+1][0]]:1e9));const G=gr[k];if(t<q.vs-.05)return;const e=back((t-tm[G[0]])/.16+.35);
 let z=98;g.font=`${z}px A`;const ws=()=>G.map(i=>g.measureText(U(w[i])).width),sum=x=>x.reduce((a,b)=>a+b+26,-26);let m=ws();if(sum(m)>940){z*=940/sum(m);g.font=`${z}px A`;m=ws()}
 pop(540,1390,e,()=>{let x=-sum(m)/2;G.forEach((i,j)=>{const on=t>=tm[i]&&(j===G.length-1||t<tm[G[j+1]]);g.font=`${z}px A`;g.textAlign='left';g.lineJoin='round';g.strokeStyle='#060a18';g.lineWidth=18;g.strokeText(U(w[i]),x,0);g.fillStyle=on?Y:'#fff';g.fillText(U(w[i]),x,0);x+=m[j]+26})})}
const vg=g.createRadialGradient(540,900,500,540,960,1250);vg.addColorStop(0,'rgba(3,6,18,0)');vg.addColorStop(1,'rgba(3,6,18,.6)');
const top=g.createLinearGradient(0,0,0,H);top.addColorStop(0,'rgba(5,9,24,.45)');top.addColorStop(.55,'rgba(5,9,24,.12)');top.addColorStop(.7,'rgba(5,9,24,.32)');top.addColorStop(1,'rgba(5,9,24,.1)');
window.duration=D.duration;
window.renderAt=t=>{let i=TL.findIndex(q=>t<q.end);if(i<0)i=TL.length-1;const q=TLs=TL[i],lt=t-q.start,d=q.end-q.start;shot(q.s.shot,lt,d);
 const cp=cg.attributes.position;for(let j=0;j<cp.count;j++)cp.array[j*3+1]=cy[j*3+1]+Math.abs(Math.sin(t*6.5+j*1.7))*.28;cp.needsUpdate=true;R.render(S,cam);
 const z=1+.12*Math.exp(-lt*9);g.setTransform(1,0,0,1,0,0);g.drawImage(R.domElement,540-540*z,960-960*z,W*z,H*z);g.fillStyle=top;g.fillRect(0,0,W,H);g.fillStyle=vg;g.fillRect(0,0,W,H);
 SC[q.s.type](q.s,lt,d);caps(q,t);if(i){const f=Math.exp(-lt*14)*.75;if(f>.02){g.fillStyle=`rgba(255,255,255,${f})`;g.fillRect(0,0,W,H)}}};
window.ready=1;
