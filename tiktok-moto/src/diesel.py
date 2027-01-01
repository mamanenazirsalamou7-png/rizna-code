# Son des vieux camions + mixage avec la moto, 100 % synthétique. usage: diesel.py camions.json moto.wav sortie.wav camions.wav
import sys,json,numpy as np,scipy.signal as sg,scipy.io.wavfile as w
R=48000;D=60;N=R*D;ta=np.arange(N)/R;J=json.load(open(sys.argv[1]));tf=np.arange(D*60)/60
bw=lambda u,a,b,o=2:sg.sosfilt(sg.butter(o,[a,b],'band',fs=R,output='sos'),u); pk=lambda u,f,q:sg.lfilter(*sg.iirpeak(f,q,fs=R),u); up=lambda v:np.interp(ta,tf,v)
liss=lambda v,n:np.convolve(np.pad(v,n,'edge'),np.hanning(2*n+1)/np.hanning(2*n+1).sum(),'valid')
# r0/r1: cadence d'explosion ralenti/plein gaz, claq: claquement diesel, turbo: sifflement, notes: klaxon
PAR={'bleu':dict(r0=31,r1=62,claq=1.25,turbo=.0,corps=(118,245,470),notes=(392,494),trem=0,g=11),'gris':dict(r0=27,r1=54,claq=.8,turbo=1,corps=(96,190,380),notes=(185,233,277),trem=0,g=22),'blanc':dict(r0=35,r1=70,claq=1.05,turbo=.45,corps=(135,275,540),notes=(587,740),trem=9,g=33),
 'citadine':dict(r0=58,r1=118,claq=.75,turbo=.25,corps=(150,300,640),notes=(466,587),trem=0,g=44),'fourgon':dict(r0=50,r1=104,claq=.7,turbo=.3,corps=(118,250,560),notes=(392,466),trem=0,g=55)}
L=np.zeros(N);Rr=np.zeros(N);KL=np.zeros(N)
for k,p in PAR.items():
    if k not in J: continue
    rg=np.random.default_rng(p['g']);g=np.array(J[k]['g']);v=np.clip((1080-g)/820,0,1)**1.3;v=liss(v,9);dg=-np.gradient(liss(np.minimum(g,1100),8))*60
    thr=np.clip(.62+dg/700,.12,1.15);
    for f in J[k]['frein']: thr[(tf>f)&(tf<f+.5)]=.1; thr[(tf>=f+.5)&(tf<f+1.1)]=1.1
    thr=liss(thr,4);V=up(v);T=up(thr);rpm=up(liss(thr,11));f0=p['r0']+(p['r1']-p['r0'])*np.clip(rpm,0,1.1);f0*=1+.02*np.sin(2*np.pi*1.7*ta+p['g'])*(1-np.clip(rpm,0,1)*.6)
    # montée de vitesses : le régime retombe d'un coup toutes les ~1,3 s
    sc=(ta*.78+p['g']*.13)%1; f0*=.8+.34*sc; ph=np.cumsum(f0)/R;tir=np.flatnonzero(np.diff(np.floor(ph)));x=np.zeros(N+6000);c=np.zeros(N+6000);m=2600;t=np.arange(m)/R;cyl=[1,.86,1.1,.72,1.05,.93]
    for i,q in enumerate(tir):
        a=cyl[i%6]*rg.uniform(.85,1.12)*(.5+.6*T[q]); a*=.3 if rg.random()<.035 else 1 # ratés d'un vieux moteur
        x[q:q+m]+=a*((t/.0009).clip(0,1)*np.exp(-t/.0055)-.38*np.exp(-t/.014)); z=q+int(rg.uniform(0,.0012)*R); c[z:z+m]+=a*rg.standard_normal(m)*np.exp(-t/.0017)+.5*a*np.exp(-t/.0035)*np.sin(2*np.pi*rg.uniform(1250,1750)*t)
    x=x[:N];c=c[:N];A,B,C=p['corps'];y=1.5*pk(x,A,1.6)+1.5*pk(x,B,2)+1.1*pk(x,C,2.2)+.35*x; y/=np.percentile(np.abs(y),98);y=np.tanh(y*(1.8+2.6*T));y=.75*y+.55*bw(y,260,900,1)
    cl=bw(c,900,4800);cl/=np.percentile(np.abs(cl),99);y+=p['claq']*.62*cl*(.55+.5*T)
    y+=.16*bw(rg.standard_normal(N),220,1500)*(.3+T)*(1+.5*np.sin(2*np.pi*ph)) # échappement percé
    if p['turbo']: tu=np.cumsum(1900+2100*np.clip(up(liss(thr,20)),0,1.1)*(.86+.2*sc))/R; y+=p['turbo']*.1*np.sin(2*np.pi*tu)*np.clip(T,0,1)**2
    # ferraille : portes, chaînes, ridelles
    fe=np.zeros(N+9000);tt=np.arange(7000)/R
    for q in np.cumsum(rg.exponential(.085,900)):
        i=int(q*R)
        if i>=N: break
        b=rg.uniform(.25,1);fr=rg.choice([610,930,1480,2130,2870,3640])*rg.uniform(.96,1.05);fe[i:i+7000]+=b*(np.sin(2*np.pi*fr*tt)+.6*np.sin(2*np.pi*fr*1.52*tt)+.4*np.sin(2*np.pi*fr*2.31*tt))*np.exp(-tt/rg.uniform(.008,.035))
    y+=.2*fe[:N]
    for f in J[k]['frein']: # crissement + air comprimé
        i=int(f*R);n=int(.75*R);u=np.arange(n)/R
        if i+n+R>N: continue
        en=np.sin(np.pi*np.clip(u/.75,0,1))**.6;fq=np.cumsum(1950-520*u/.75+40*np.sin(2*np.pi*23*u)+p['g']*9)/R
        y[i:i+n]+=en*(.34*np.sign(np.sin(2*np.pi*fq))*.5+.3*np.sin(2*np.pi*fq*1.49))*.9+en*.4*bw(rg.standard_normal(n),700,3800)
        h=int(.42*R);uh=np.arange(h)/R;j=i+n-int(.05*R);y[j:j+h]+=.75*bw(rg.standard_normal(h),1800,9000)*np.exp(-uh/.13)*(uh/.006).clip(0,1)
    y*=V
    kl=np.zeros(N)
    for a,d in J[k]['klax']: # vieux klaxon pneumatique, un peu faux
        i=int(a*R);n=min(N-i,int((d+.08)*R));u=np.arange(n)/R;en=(u/.018).clip(0,1)*((d+.08-u)/.07).clip(0,1);be=1-.06*np.exp(-u/.04)-.035*np.clip((u-d+.1)/.1,0,1);s=np.zeros(n)
        for q,f in enumerate(p['notes']): pp=np.cumsum(f*be*(1+.004*np.sin(2*np.pi*(5.3+q)*u)))/R; s+=np.tanh(3.2*np.sin(2*np.pi*pp)+1.4*np.sin(4*np.pi*pp+.6))
        s=bw(s,f*.5,4200,1)/len(p['notes']);s*=(1+.55*np.sign(np.sin(2*np.pi*p['trem']*u)) if p['trem'] else 1);kl[i:i+n]+=en*s*1.35
    pan=up(np.clip(.5-liss(np.minimum(g,1000),9)/2400,.15,.5)); ech=np.zeros(N);d0=int(.19*R);ech[d0:]=kl[:-d0]*.22 # écho lointain
    KL+=kl; L+=(y+kl+ech)*np.sqrt(1-pan)*1.3; Rr+=(y+kl+ech)*np.sqrt(pan)*1.3
c=np.stack([L,Rr],1);c=sg.sosfilt(sg.butter(2,62,'high',fs=R,output='sos'),c,0);c/=np.percentile(np.abs(c),99.5);c=np.tanh(c*1.25)
w.write(sys.argv[4],R,(c*30000).astype(np.int16))
r,mo=w.read(sys.argv[2]);mo=mo[:N]/32768;mo=mo/np.sqrt((mo**2).mean());c2=c/np.sqrt((c[np.abs(c).max(1)>.05]**2).mean())
pres=np.clip(sum(up(np.clip((700-np.array(J[k]['g']))/600,0,1)) for k in J),0,1);duc=1-.3*np.clip(np.abs(sg.sosfilt(sg.butter(1,6,fs=R,output='sos'),np.abs(KL)))*2.5,0,1)
mix=mo*(1.0-.12*pres)[:,None]*duc[:,None]+c2*.56;mix/=np.percentile(np.abs(mix),99.3);mix=np.tanh(mix*1.25);mix[-int(.25*R):]*=np.linspace(1,0,int(.25*R))[:,None]
w.write(sys.argv[3],R,(mix*31000).astype(np.int16))
def e(x,a,b): x=x[int(a*R):int(b*R)];return 20*np.log10(np.sqrt((x**2).mean())+1e-6)
for n,a,b in(('bleu a cote',.8,2),('moto seule',8.3,9.2),('gris a cote',10.9,11.9),('3 camions',41,42),('fin seule',56,59)): print(n,'| camions %.1f'%e(c2*.56,a,b),'moto %.1f'%e(mo*(1.0-.12*pres)[:,None]*duc[:,None],a,b),'| mix %.1f'%e(mix,a,b))
