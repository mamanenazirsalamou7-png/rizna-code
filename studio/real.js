// Montage of real photos / footage. Each scene has "shots": {at,src,fx,fy,z0,z1,cut,credit}; src "name.jpg" or a frame folder "name/" (30 fps).
const W=1080,H=1920,cv=document.getElementById('c'),g=cv.getContext('2d');
const D=await (await fetch('/timeline.json')).json(),M=D.match,TL=D.timeline;await Promise.all([document.fonts.load('80px A'),document.fonts.load('80px B')]);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,out=t=>1-Math.pow(1-cl(t),4),io=t=>{t=cl(t);return t*t*(3-2*t)};
const Y='#ffd21f',mem=new Map();
const img=async p=>{if(!mem.has(p)){const i=new Image();i.src='/media/'+p;await i.decode();mem.set(p,i);const v=[...mem.keys()].filter(k=>k.includes('/'));if(v.length>40)mem.delete(v[0])}return mem.get(p)};
const grain=[...Array(6)].map(()=>{const c=document.createElement('canvas');c.width=540;c.height=960;const x=c.getContext('2d'),d=x.createImageData(540,960);for(let i=0;i<d.data.length;i+=4){const n=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=n;d.data[i+3]=255}x.putImageData(d,0,0);return c});
function cover(i,fx,fy,z,dx=0,dy=0,free=0){const s=Math.max(W/i.width,H/i.height)*z,w=i.width*s,h=i.height*s;g.drawImage(i,cl(W/2-fx*w,W-w,0)+dx,(free||cl(H/2-fy*h,H-h,0))+dy,w,h)}
function T(s,x,y,z,{f='A',c='#fff',al='center',ls=0,sh=1,max=960}={}){g.font=`${z}px ${f}`;g.letterSpacing=ls+'px';const w=g.measureText(s).width;if(w>max){z*=max/w;g.font=`${z}px ${f}`}g.textAlign=al;g.shadowColor='rgba(0,0,0,.75)';g.shadowBlur=30*sh;g.shadowOffsetY=5*sh;g.fillStyle=c;g.fillText(s,x,y);g.shadowColor='transparent';g.shadowOffsetY=0;g.letterSpacing='0px'}
const at=(x,y,k,f)=>{g.save();g.translate(x,y);g.scale(k,k);f();g.restore()},hit=t=>1+.35*Math.exp(-cl(t,0,9)*13),box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
// text layers: behind the player (B) and in front (F)
const X={
 duel:{B(s,t){const q=t<s.sw?s.a:s.b,u=t<s.sw?t-.1:t-s.sw;if(u>0){T(Math.round(q.n*out(u/.7)),540,s.by??760,s.bs??620,{c:t<s.sw?Y:'#fff',max:1000})}},F(s,t){const q=t<s.sw?s.a:s.b,u=t<s.sw?t:t-s.sw;g.globalAlpha=out(u/.25);T(q.label,540,1165,112,{max:900});T(s.unit,540,1245,62,{f:'B',ls:6,c:Y});g.globalAlpha=1}},
 versus:{F(s,t){at(540,560,hit(t),()=>{T(M.home.name,0,0,215);T(M.away.name,0,345,215)});box(240,632,mix(0,235,out(t/.4)),6,Y);box(840-mix(0,235,out(t/.4)),632,mix(0,235,out(t/.4)),6,Y);T('VS',540,668,84,{c:Y});s.lines.forEach((l,i)=>{const u=t-1.1-i*.95;if(u>0){g.globalAlpha=out(u/.25);T(l,540,1040+i*92,i?72:84,{f:'B',c:i?'#fff':Y,ls:3});g.globalAlpha=1}})}},
 stats:{F(s,t){const k=[1.55,2.15,4.1];s.rows.forEach(([l,n],i)=>{const u=t-k[i],e=t<(k[i+1]??99);if(u>0&&e)at(540,820,hit(u),()=>{T(n,0,0,l.length&&!isNaN(n)?430:300,{c:Y});T(l,0,120,104,{f:'B',ls:4})})})}},
 big:{F(s,t){if(t>1.2&&t<3.9)at(540,760,hit(t-1.2),()=>{T('17',0,0,430,{c:Y});T('GOLES ENCAJADOS',0,115,92,{f:'B',ls:3});if(t>2.6)T('EN 17 JORNADAS',0,215,80,{f:'B',ls:3})});if(t>=3.9)at(540,760,hit(t-3.9),()=>{T('1',0,0,430,{c:Y});T('POR PARTIDO, DE MEDIA',0,115,88,{f:'B',ls:2})})}},
 shirts:{B(s,t,d){const i=t<d*s.sw?0:1,u=i?t-d*s.sw:t;at(540,430,1+.02*u,()=>T(s.items[i][0],0,0,360,{max:1000}))},F(s,t,d){const i=t<d*s.sw?0:1,u=i?t-d*s.sw:t,q=s.items[i];if(u>(i?1.6:.7))at(540,1165,hit(u-(i?1.6:.7)),()=>{g.font='78px B';const w=g.measureText(q[2]).width+80;box(-w/2,-74,w,104,q[3]?'#16a04f':Y);T(q[2],0,6,78,{f:'B',c:q[3]?'#fff':'#0a0f1e',sh:0})})}},
 score:{F(s,t,d){let n=0,f=9;for(const[,q]of s.goals)if(t>q*d){n++;f=t-q*d}const A=s.goals[0][1]*d,B=s.goals[1][1]*d,m=t<A?Math.floor(mix(1,86,io(t/A))):t<B?Math.floor(mix(86,90,(t-A)/(B-A))):90;
  box(90,300,900,150,'rgba(8,12,24,.88)');box(90,300,14,150,M.home.c1);box(976,300,14,150,M.away.c1);T(M.home.name,130,405,78,{f:'B',al:'left',sh:0,max:270});T(M.away.name,950,405,78,{f:'B',al:'right',sh:0,max:270});at(540,415,hit(f),()=>T(`${s.home} - ${n}`,0,0,108,{sh:0,c:n?Y:'#fff'}));T(s.title,540,275,52,{f:'B',ls:8});at(540,860,hit(f),()=>T(m+"'",0,0,330,{c:n?Y:'#fff'}))}},
 year:{F(s,t){const y=t<1.5?s.a:Math.round(mix(s.a,s.b,io((t-1.5)/1)));at(540,760,1+.012*t,()=>T(y,0,0,470,{c:Y,max:960}));T(s.title,540,900,86,{f:'B',max:940})}},
 predict:{F(s,t){at(540,430,hit(t),()=>T(s.title,0,0,165,{c:Y}));if(t>1){T(M.home.name,300,640,96,{max:420});T(M.away.name,790,640,96,{max:400})}const u=out((t-2.4)/.4);if(u>0){g.globalAlpha=u;const y=mix(1130,980,u);g.fillStyle='#fff';g.beginPath();g.roundRect(110,y,860,130,65);g.fill();const m='Mi marcador:  _ - _',n=Math.floor(cl((t-2.8)/1.1)*m.length);T(m.slice(0,n)+(t*2%1<.5?'|':''),165,y+88,64,{f:'B',c:'#0a1024',al:'left',sh:0});g.globalAlpha=1}}}};
const U=x=>x.replace(/[.,:]$/,'').toUpperCase();
function caps(q,t){const w=q.cap.split(' '),wt=w.map(x=>x.replace(/\d+/g,m=>'x'.repeat(m.length*5)).length+1+(/[.,:?]$/.test(x)?4:0)),tot=wt.reduce((a,b)=>a+b);let a=q.vs;const tm=wt.map(x=>{const s=a;a+=x/tot*(q.ve-q.vs);return s}),gr=[];let c=[],n=0;w.forEach((x,i)=>{c.push(i);n+=x.length+1;if(n>15||/[.,:?]$/.test(x)){gr.push(c);c=[];n=0}});if(c.length)gr.push(c);
 const k=gr.findIndex((r,i)=>t<(gr[i+1]?tm[gr[i+1][0]]:1e9)),G=gr[k];if(t<q.vs-.05)return;let z=88;g.font=`${z}px A`;const ws=()=>G.map(i=>g.measureText(U(w[i])).width),sum=x=>x.reduce((a,b)=>a+b+24,-24);let m=ws();if(sum(m)>920){z*=920/sum(m);g.font=`${z}px A`;m=ws()}let x=540-sum(m)/2;
 G.forEach((i,j)=>{const on=t>=tm[i]&&(j===G.length-1||t<tm[G[j+1]]);g.font=`${z}px A`;g.textAlign='left';g.lineJoin='round';g.strokeStyle='rgba(0,0,0,.9)';g.lineWidth=14;g.strokeText(U(w[i]),x,1390);g.fillStyle=on?Y:'#fff';g.fillText(U(w[i]),x,1390);x+=m[j]+24})}
const lg=g.createLinearGradient(0,0,0,H);[[0,.55],[.2,.2],[.5,.12],[.66,.45],[.8,.5],[1,.75]].forEach(([p,a])=>lg.addColorStop(p,`rgba(4,8,18,${a})`));
window.duration=D.duration;
window.renderAt=async t=>{let i=TL.findIndex(q=>t<q.end);if(i<0)i=TL.length-1;const q=TL[i],lt=t-q.start,d=q.end-q.start,S=q.s,sh=S.shots.filter(s=>s.at*d<=lt+1e-6).pop(),n=S.shots.indexOf(sh),end=(S.shots[n+1]?.at??1)*d,st=lt-sh.at*d,p=st/(end-sh.at*d);
 const punch=.10*Math.exp(-st*11),z=mix(sh.z0??1.05,sh.z1??1.15,p)+punch,jx=Math.sin(t*2.1)*5,jy=Math.cos(t*1.7)*5;let src=sh.src;if(src.endsWith('/'))src+=String(Math.min(sh.n,1+Math.floor((sh.from??0)*30+st*30*(sh.speed??1)))).padStart(4,'0')+'.jpg';
 const I=await img(src);g.setTransform(1,0,0,1,0,0);g.filter=sh.cut?'blur(14px) brightness(.5) saturate(.9)':`contrast(1.1) saturate(${sh.sat??1.12}) brightness(${sh.br??.86})`;cover(I,sh.fx??.5,sh.fy??.5,sh.cut?z*1.06:z+.01,jx,jy);g.filter='none';
 if(!sh.cut){g.fillStyle=lg;g.fillRect(0,0,W,H)}
 const L=X[S.type];L.B?.(S,lt,d);
 if(sh.cut){const C=await img(sh.cut);g.filter='contrast(1.08) saturate(1.1)';cover(C,sh.fx??.5,sh.fy??.5,z+(sh.par??.05)*p,-jx+(sh.dx??0),jy,sh.dy??0);g.filter='none';g.fillStyle=lg;g.fillRect(0,0,W,H)}
 L.F?.(S,lt,d);caps(q,t);if(sh.credit){g.globalAlpha=.75;T(sh.credit,540,1482,26,{f:'B',sh:.3,max:900});g.globalAlpha=1}
 g.globalCompositeOperation='overlay';g.globalAlpha=.10;g.drawImage(grain[Math.floor(t*24)%6],0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
 if(t>.1){const f=Math.exp(-st*22)*.6;if(f>.02){g.fillStyle=`rgba(255,250,240,${f})`;g.fillRect(0,0,W,H)}}};
window.ready=1;
