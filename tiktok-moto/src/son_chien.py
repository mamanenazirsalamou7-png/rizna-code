# Son de l'épisode du chien, 100 % synthétique : musique de poursuite, pattes, aboiements, glissades, cris. usage: son_chien.py ev.json sortie.wav moteur.wav
import sys,json,numpy as np,scipy.signal as sg,scipy.io.wavfile as w
R=48000;D=60;N=R*D;J=json.load(open(sys.argv[1]));EV=J['EV'];rg=np.random.default_rng(5);ta=np.arange(N)/R;tf=np.arange(D*60)/60;PI2=2*np.pi
bp=lambda u,a,b,o=2:sg.sosfilt(sg.butter(o,[a,b],'band',fs=R,output='sos'),u); up=lambda v:np.interp(ta,tf,v)
mus=np.zeros(N);fx=np.zeros(N)
def add(buf,t,x,g=1.):
    i=int(t*R)
    if i<0 or i>=N: return
    n=min(len(x),N-i); buf[i:i+n]+=g*x[:n]
T=lambda d:np.arange(int(d*R))/R
# --- batterie et instruments
k=T(.16);KICK=np.sin(PI2*(48*k+3.2*(1-np.exp(-k/.018))))*np.exp(-k/.06);k=T(.14);SN=.7*bp(rg.standard_normal(len(k)),900,7000)*np.exp(-k/.045)+.5*np.sin(PI2*195*k)*np.exp(-k/.03);k=T(.04);HH=sg.sosfilt(sg.butter(2,7000,'high',fs=R,output='sos'),rg.standard_normal(len(k)))*np.exp(-k/.012)
mid=lambda m:440*2**((m-69)/12)
def tuba(m,d): t=T(d);f=mid(m);x=sum(np.sin(PI2*f*h*t)*a for h,a in((1,1),(2,.6),(3,.35),(4,.18)));return np.tanh(1.5*x)*(t/.008).clip(0,1)*np.exp(-t/(d*.5))
def pizz(m,d=.16): t=T(d);f=mid(m);return sum(np.sin(PI2*f*h*t)/h*np.exp(-t*h/.07) for h in(1,2,3,4,5))*(t/.002).clip(0,1)
def clar(m,d,gl=0): # clarinette de dessin animé
    t=T(d);f=mid(m)*(1+gl*np.exp(-t/.03))*(1+.007*np.sin(PI2*6.2*t)*(t/.12).clip(0,1));p=np.cumsum(f)/R;x=np.sin(PI2*p)+.42*np.sin(3*PI2*p)+.2*np.sin(5*PI2*p)+.1*np.sin(2*PI2*p);return x*(t/.012).clip(0,1)*((d-t)/.03).clip(0,1)
# --- musique originale, polka de poursuite
BPM=172;q=60/BPM
ACC=[(48,(60,63,67)),(48,(60,63,67)),(43,(59,62,67)),(43,(59,62,65)),(44,(60,63,68)),(46,(58,62,65)),(43,(59,62,67)),(48,(60,63,67))]
ME=[[72,0,75,72,79,0,75,0],[72,74,75,77,79,0,84,0],[83,0,79,0,74,0,71,0],[74,77,74,71,67,0,0,0],[80,0,79,80,84,0,80,0],[82,80,77,74,70,0,74,0],[79,0,78,79,83,0,86,0],[84,0,79,0,72,0,0,0]]
ME2=[[79,79,0,75,0,75,72,0],[75,77,79,0,79,0,82,0],[83,0,0,83,86,83,79,0],[77,0,74,0,71,74,77,0],[84,0,84,80,0,80,75,0],[82,0,77,0,74,77,82,0],[83,86,83,79,77,74,71,74],[72,0,84,0,72,0,0,0]]
t0=0.;bar=0;BAR=4*q;segs=[(0,32.85,0),(36.0,50.65,2),(50.7,59.3,5)]
for a,b,tr in segs:
    t=a;n=0
    while t<b-.1:
        root,ch=ACC[n%8];mel=(ME2 if (n//8)%2 else ME)[n%8];fort=22.4<t<32.85 or t>50
        for s in range(8):
            u=t+s*q/2
            if u>=b: break
            if s%2==0: add(mus,u,KICK,.95 if s%4==0 else .55); add(mus,u,tuba(root-12+tr+(7 if s%4==2 else 0),q*.5),.34)
            else: add(mus,u,SN,.42); [add(mus,u,pizz(c+tr),.13) for c in ch]
            add(mus,u,HH,.16); add(mus,u+q/4,HH,.09+.08*fort)
            if fort and s%2: add(mus,u+q/4,SN,.16)
            if mel[s]: L=q/2*(1.7 if s<7 and mel[s+1]==0 else .85); add(mus,u,clar(mel[s]+tr,L,-.03),.15); fort and add(mus,u,pizz(mel[s]+12+tr,.12),.1)
        t+=BAR;n+=1
# arrêt net : disque rayé + grillons, puis final
k=T(.5);add(mus,32.85,bp(np.sign(np.sin(PI2*np.cumsum(900*np.exp(-k/.16)+70*np.sin(PI2*17*k))/R)),200,3000)*np.exp(-k/.22),.5)
for a in np.arange(34.3,35.8,.42): k=T(.2);add(fx,a,np.sin(PI2*4300*k)*(.5+.5*np.sign(np.sin(PI2*34*k)))*np.sin(np.pi*k/.2),.07)
for m in(48,60,64,67,72): add(mus,59.3,clar(m+5,.45),.13)
add(mus,59.3,KICK,1)
# --- pattes : tapis rapide sur la terre
for p in J['pattes']: k=T(.05);g=rg.uniform(.6,1.1);add(fx,p,np.sin(PI2*(95*k+.9*(1-np.exp(-k/.006))))*np.exp(-k/.014)+.35*bp(rg.standard_normal(len(k)),900,4200)*np.exp(-k/.009),.34*g)
# pas de l'homme
for e in EV:
    if e['p'] in('court','tire') and not e['o'].get('H'):
        for u in np.arange(e['t'],min(60,e['t']+e['d']),np.pi/31): k=T(.06);add(fx,u,np.sin(PI2*(75*k+.8*(1-np.exp(-k/.008))))*np.exp(-k/.018)+.25*bp(rg.standard_normal(len(k)),600,2600)*np.exp(-k/.012),.5)
# souffle du chien
for i,u in enumerate(np.arange(.1,50.5,.155)):
    if J['v'][int(u*60)]>.3 or u>33.7: k=T(.1);add(fx,u,bp(rg.standard_normal(len(k)),*((900,2600) if i%2 else (1500,3900)))*np.sin(np.pi*k/.1)**1.5,.1)
# vent et glissades
v=up(np.array(J['v']));fx+=bp(rg.standard_normal(N),250,1100)*.045*v**2*(1+.4*np.sin(PI2*.9*ta))
gl=up(np.convolve(np.array(J['glisse']),np.ones(5)/5,'same'));fx+=gl*(.34*bp(rg.standard_normal(N),700,5200)*(.7+.3*np.sign(np.sin(PI2*23*ta)))+.18*bp(rg.standard_normal(N),90,420))
# aboiements : source vocale qui monte puis tombe, formants du chien
def ouaf(h=1.):
    d=.17;k=T(d);f=h*(330+330*np.sin(np.pi*(k/d)**.7));p=np.cumsum(f*(1+.03*np.sin(PI2*70*k)))/R;x=sg.sawtooth(PI2*p)+.5*rg.standard_normal(len(k))
    y=1.3*bp(x,550,1000)+1.1*bp(x,1300,2000)+.5*bp(x,2700,3800)+.5*bp(x,250,500);return np.tanh(2.2*y*(k/.008).clip(0,1)*np.exp(-np.clip(k-.06,0,1)/.035))
for i,b in enumerate(J['OUAF']): add(fx,b,ouaf(1+.06*(i%3)),.95)
# cris de l'homme : voyelle « a », vibrato comique
def cri(d,f0,f1):
    k=T(d);f=f0+(f1-f0)*np.sin(np.pi*np.clip(k/d,0,1)**.8);f*=1+.045*np.sin(PI2*9*k);p=np.cumsum(f)/R;x=sg.sawtooth(PI2*p)*.8+.12*rg.standard_normal(len(k))
    return np.tanh(1.6*(1.2*bp(x,620,960)+.9*bp(x,1050,1450)+.35*bp(x,2400,3000)))*(k/.04).clip(0,1)*((d-k)/.12).clip(0,1)
for a,d,f0,f1 in((2.5,1.3,290,410),(6.2,1.0,320,520),(24.2,1.7,330,520),(26.3,1.4,350,600),(32.95,1.1,330,560),(36.25,.8,360,540),(40.8,1.,320,520),(47.9,.8,320,450)): add(fx,a,cri(d,f0,f1),.42)
for i in range(3): k=T(.5);add(fx,38.9+i*.62,bp(sg.sawtooth(PI2*np.cumsum(68+(14*k if i%2 else -14*k))/R),180,1300)*np.sin(np.pi*k/.5)*(1+.7*np.sign(np.sin(PI2*26*k))),.5) # ronflement
# sauts, atterrissages, frein, miaou, pipi, planche, photo
def sifflet(d,a,b): k=T(d);return np.sin(PI2*np.cumsum(a+(b-a)*k/d+12*np.sin(PI2*8*k))/R)*np.sin(np.pi*k/d)**.5
for e in EV:
    if e['o'].get('H'):
        add(fx,e['t'],sifflet(e['d']*.45,500,1500),.16);add(fx,e['t']+e['d']*.5,sifflet(e['d']*.45,1500,420),.16);add(fx,e['t'],bp(rg.standard_normal(int(.3*R)),400,2400)*np.exp(-T(.3)/.09),.4)
        k=T(.3);add(fx,e['t']+e['d'],np.sin(PI2*(55*k+1.6*(1-np.exp(-k/.03))))*np.exp(-k/.08)+.35*bp(rg.standard_normal(len(k)),300,2600)*np.exp(-k/.05),1.)
k=T(.75);add(fx,32.9,np.sin(PI2*np.cumsum(1500-500*k+60*np.sin(PI2*27*k))/R)*np.sin(np.pi*k/.75)**.6+.6*bp(rg.standard_normal(len(k)),800,3600)*np.exp(-k/.3),.3)
k=T(.5);add(fx,34.15,np.sin(PI2*(150*k+14*np.sin(PI2*11*k)*np.exp(-k/.15)))*np.exp(-k/.16),.5) # boing
k=T(1.5);add(fx,34.3,bp(rg.standard_normal(len(k)),2600,7000)*(.6+.4*np.sin(PI2*19*k))*((1.5-k)/.3).clip(0,1)*(k/.05).clip(0,1),.12)
for a,h in((23.0,1),(25.3,1.15),(30.6,1.25)): k=T(.5);f=h*(520+420*np.sin(np.pi*k/.5));x=sg.sawtooth(PI2*np.cumsum(f)/R);add(fx,a,(1.1*bp(x,800,1700)+.5*bp(x,2200,3600))*np.sin(np.pi*k/.5)**.7,.42)
for a in(12.45,42.15): k=T(.09);add(fx,a,sum(np.sin(PI2*f*k) for f in(410,870,1390))*np.exp(-k/.018),.3)
for a in np.arange(43.9,45.4,.55): k=T(.05);add(fx,a,bp(rg.standard_normal(len(k)),2500,8000)*np.exp(-k/.008),.5)
for a,f in((51.4,0),(56.5,2)): [add(fx,a+i*.06,pizz(m+f,.3),.22) for i,m in enumerate((84,88,91,96))]
env=np.sqrt(sg.sosfilt(sg.butter(1,7,fs=R,output='sos'),fx**2).clip(0));env/=np.percentile(env,99.5)
mus/=np.sqrt((mus**2).mean());fx/=np.sqrt((fx**2).mean());_,mo=w.read(sys.argv[3]);mo=mo[:N].mean(1)/32768;mo/=np.sqrt((mo**2).mean());y=mus*.5*(1-.28*np.clip(env,0,1))+fx*.68+mo*.95
def rev(u,sd): r=np.random.default_rng(sd);m=int(.2*R);h=r.standard_normal(m)*np.exp(-np.arange(m)/R/.05)*.014;h[0]=1;return sg.fftconvolve(u,h)[:N]
st=np.stack([rev(y,1),rev(y,2)],1);st=sg.sosfilt(sg.butter(2,45,'high',fs=R,output='sos'),st,0);st/=np.percentile(np.abs(st),99.3);st=np.tanh(st*1.15);st[-int(.15*R):]*=np.linspace(1,0,int(.15*R))[:,None]
w.write(sys.argv[2],R,(st*31000).astype(np.int16))
e=lambda x,a,b:20*np.log10(np.sqrt((x[int(a*R):int(b*R)]**2).mean())+1e-6)
for n,a,b in(('debut',0,2),('glissade',4.3,5.8),('chat',24,26),('pause',34.5,35.8),('inversion',51,54),('fin',57,59)): print(n,'musique %.1f bruitages %.1f moteur %.1f mix %.1f'%(e(mus*.5,a,b),e(fx*.68,a,b),e(mo*.95,a,b),e(st[:,0],a,b)))
