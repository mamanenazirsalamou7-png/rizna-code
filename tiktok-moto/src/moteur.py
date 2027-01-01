# Moteur 100 % synthétique, piloté par les figures. usage: moteur.py ev.json sortie.wav rythme.json
import sys,json,numpy as np,scipy.signal as sg,scipy.io.wavfile as w
R=48000;D=60;N=R*D;rg=np.random.default_rng(7);EV=json.load(open(sys.argv[1]));C=200;n=D*C;tc=np.arange(n)/C
gaz=np.full(n,.34);vol=np.zeros(n);coup=np.zeros(n);pops=[];chocs=[];frott=np.zeros(n);vent=np.zeros(n)   # gaz 0..1, coup = régime libre
def pose(a,b,v): i,j=max(0,int(a*C)),min(n,int(b*C)); gaz[i:j]=v if np.isscalar(v) else np.interp(np.linspace(0,1,max(1,j-i)),*v)
def hache(a,b,hz,lo,hi): # coups de gaz rapides, un peu irréguliers
    t=a
    while t<b-.03:
        p=rg.uniform(.86,1.16)/hz; m=rg.uniform(.9,1.05); pose(t,min(b,t+p),([0,.1,.4,.56,1],[lo,hi*m,hi*m*.97,lo,lo*.85])); t+=p
for k,e in enumerate(EV):
    a=max(0,e['t']);d=e['d'];o=e['o'];nx=EV[k+1]['t'] if k+1<len(EV) else D;b=min(D,nx);p=e['p'];A=o.get('a',.15)
    if b<=a: continue
    if o.get('H'):
        tr=abs(o.get('tours',0))+o.get('plat',0); pose(a,a+.34,([0,.5,1],[.5,1,1.12])); z=a+.34; q=max(1,tr) ; L=(a+d-z)/q
        for i in range(int(q)): pose(z+i*L,z+(i+1)*L,([0,.3,.55,.75,1],[1.1,.8,.45,.5,1.15 if i<q-1 else .42])) # un coup de gaz par tour
        for i in range(int(q)): pops.append(z+i*L+L*.5)
        chocs.append((a+d,min(1.2,o['H']/430))); pose(a+d,b,([0,.25,1],[.25,.8,.55])); vent[int(a*C):int((a+d)*C)]=np.sin(np.linspace(0,np.pi,int((a+d)*C)-int(a*C)))
    elif p=='sol': pose(a,a+.24,([0,1],[.55,1.15])); hache(a+.24,b,10.5,.55,1.1); frott[int((a+.2)*C):int(b*C)]=1
    elif A<0: pose(a,a+.12,([0,1],[.9,.2])); pose(a+.12,b-.15,([0,1],[.26,.12])); pops+=[a+.16+i*rg.uniform(.11,.17) for i in range(int((b-a-.4)/.14))]; pose(b-.15,b,([0,1],[.3,.9])); frott[int((a+.05)*C):int((b-.25)*C)]=.45
    elif p in('surf','equilibre','sieste','envers','mains','ski','court'):
        pose(a,a+.3,([0,.6,1],[.5,1.05,.85])); hz={'surf':6.5,'equilibre':5.5,'sieste':4,'envers':7,'mains':7.5,'ski':9.5,'court':6.7}[p]; hache(a+.3,b,hz,.4,.82 if p!='ski' else .98)
        if p=='ski': frott[int((a+.2)*C):int(b*C)]=1
    elif p=='salto': pose(a,a+.16,([0,1],[.5,1.15])); pose(a+.16,a+.9,([0,.5,1],[1.1,.55,.36])); pops+=[a+.45,a+.62]; pose(a+.9,b,([0,1],[.4,1]));chocs.append((a+1.08,.45))
    else: pose(a,a+.2,([0,1],[.5,1.1])); hache(a+.2,b,8.5,.5,.98)
g=np.clip(gaz,.1,1.2)
# inertie du moteur : monte vite, retombe plus lentement
r=np.zeros(n);v=.4
for i in range(n): v+=(g[i]-v)*(1-np.exp(-1/C/(.045 if g[i]>v else .11))); r[i]=v
f0=70+92*r**1.25; f0*=1+.012*np.convolve(rg.standard_normal(n),np.ones(12)/12,'same')*1.2
ta=np.arange(N)/R; up=lambda x:np.interp(ta,tc,x); F=up(f0);G=up(np.convolve(g,np.ones(5)/5,'same')); ph=np.cumsum(F)/R; tir=np.flatnonzero(np.diff(np.floor(ph)))
# explosions : détente + souffle, chaque cycle différent
x=np.zeros(N+4000);s=np.zeros(N+4000);pl=900;t=np.arange(pl)/R;nb=[rg.standard_normal(pl) for _ in range(64)]
for k,i in enumerate(tir):
    q=G[i];am=(.35+.75*q)*rg.uniform(.9,1.07)*(1.07 if k%2 else .95)
    if q<.3 and rg.random()<.14: am*=.35      # ratés au ralenti
    tau=.0016+.0012*(1-q); x[i:i+pl]+=am*((t/.00016).clip(0,1)*np.exp(-t/tau)-.42*np.exp(-t/(tau*2.6))+(.25+.9*q)*np.exp(-t/.00022)-(.2+.7*q)*np.exp(-((t-.00085)/.00016)**2))
    s[i:i+pl]+=am*(.02+.075*q**1.6)*nb[rg.integers(64)]*np.exp(-t/.0028)*(t/.0003).clip(0,1)
for p0 in pops: # pétarades à la décélération
    i=int((p0+rg.uniform(-.02,.02))*R)
    if i<N-3000: m=3000;tt=np.arange(m)/R;a=rg.uniform(.9,1.6);x[i:i+m]+=a*1.5*np.exp(-tt/.004)*np.cos(2*np.pi*115*tt);s[i:i+m]+=a*.9*rg.standard_normal(m)*np.exp(-tt/.009)
x=x[:N];s=s[:N]
def echo(u,ms,fb): d=int(ms*R/1000);a=np.zeros(d+1);a[0]=1;a[d]=-fb;return sg.lfilter([1],a,u) # pot d'échappement
bp=lambda u,f,q:sg.lfilter(*sg.iirpeak(f,q,fs=R),u)
e=echo(x,3.05,-.46)+.5*echo(x,1.31,.35)
corps=1.1*bp(e,168,2.2)+1.25*bp(e,262,3)+.95*bp(e,405,3.5)+.35*e
clac=.9*bp(e,1230,2)+1.0*bp(e,1900,1.7)+1.3*bp(e,2850,1.6)+1.7*bp(s,1500,1)+2.1*bp(s,2900,1.1)+.5*sg.sosfilt(sg.butter(2,4200,'high',fs=R,output='sos'),s)
O=up(np.convolve(1/(1+np.exp(-(g-.66)/.055)),np.ones(3)/3,'same')); y=corps*(.5+.5*O)+clac*(.1+1.75*O); y=np.tanh(y*1.5*(.55+.6*O))
# souffle d'admission, chaîne
adm=sg.sosfilt(sg.butter(2,[500,2400],'band',fs=R,output='sos'),rg.standard_normal(N))*.035*G**2; y+=adm*(1+.6*np.sin(2*np.pi*ph))
ch=sg.sosfilt(sg.butter(2,[2600,7000],'band',fs=R,output='sos'),rg.standard_normal(N))*.012; y+=ch*(.5+.5*np.sign(np.sin(2*np.pi*ph*2)))
L=lambda f,a,b:sg.sosfilt(sg.butter(2,[a,b],'band',fs=R,output='sos'),rg.standard_normal(N))*f
sm=lambda c:up(np.convolve(c,np.hanning(13)/np.hanning(13).sum(),'same'))
fx=L(sm(frott)*.16,1900,6500)*(1+.5*np.sin(2*np.pi*31*ta))+L(sm(vent)*.07,250,900)
for c0,a in chocs: # atterrissage : amortisseurs + pneus
    i=int(c0*R);m=min(N-i,12000)
    if m>100: tt=np.arange(m)/R;fx[i:i+m]+=a*.42*(.75*np.sin(2*np.pi*(48*tt+1.1*(1-np.exp(-tt/.03))))*np.exp(-tt/.075)+.22*sg.sosfilt(sg.butter(2,[300,2600],'band',fs=R,output='sos'),rg.standard_normal(m))*np.exp(-tt/.04))
y=sg.sosfilt(sg.butter(2,55,'high',fs=R,output='sos'),y)
# couleur générale (dB par bande), réglée à la mesure
BD=[63,80,100,125,160,200,250,315,400,500,630,800,1000,1250,1600,2000,2500,3150,4000,5000,6300,8000,10000];GN=json.load(open(sys.argv[0].rsplit('/',1)[0]+'/couleur.json'));GN=[min(v,16-3.2*max(0,i-17)) for i,v in enumerate(GN)]
y=sg.fftconvolve(y,sg.firwin2(2049,[0]+BD+[R/2],10**(np.array([-20]+GN+[GN[-1]-6])/20),fs=R),'same')/3
def rev(u,sd): # plein air : rebond court sur la route + légère traîne
    q=np.random.default_rng(sd);m=int(.22*R);h=q.standard_normal(m)*np.exp(-np.arange(m)/R/.045)*.018;h[0]=1;h[int((.011+.003*sd)*R)]+=.22;return sg.fftconvolve(u,h)[:N]
st=np.stack([rev(y,1)+fx,rev(y,2)+fx],1);st*=.85/np.abs(st).max();st=np.tanh(st*1.5)/1.06;st[-int(.12*R):]*=np.linspace(1,0,int(.12*R))[:,None]
w.write(sys.argv[2],R,(st*32000).astype(np.int16))
f=R//60;E=np.array([20*np.log10(np.sqrt((st[i*f:i*f+f]**2).mean())+1e-5) for i in range(D*60)]);lo,hi=np.percentile(E,6),np.percentile(E,96);d=json.load(open(sys.argv[3]));d['env']=[round(float(v),3) for v in np.convolve(np.clip((E-lo)/(hi-lo),0,1),np.ones(5)/5,'same')];json.dump(d,open(sys.argv[3],'w'))
