"""Original upbeat track + sfx, ducked under the voice. usage: music.py build_dir"""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
B=sys.argv[1]; d=json.load(open(B+"/timeline.json")); SR=44100; D=d["duration"]; N=int(D*SR); rng=np.random.default_rng(3)
L=np.zeros((N+SR*4,2)); beat=60/118; st=beat/4
F=lambda x,f,k:sosfilt(butter(2,f,k,fs=SR,output="sos"),x)
def put(a,t,g=1,p=0):
    i=int(t*SR)
    if i<0 or i>=N: return
    L[i:i+len(a),0]+=a*g*np.sqrt((1-p)/2)*1.41; L[i:i+len(a),1]+=a*g*np.sqrt((1+p)/2)*1.41
T=lambda s:np.arange(int(s*SR))/SR
def kick(): t=T(.35); return np.tanh(2*np.sin(2*np.pi*(48*t+ 22*(1-np.exp(-t*28))/6))*np.exp(-t*9))
def conga(f,s=.22): t=T(s); return np.sin(2*np.pi*(f*t+f*.012*(1-np.exp(-t*60))))*np.exp(-t*17)+.25*F(rng.normal(size=len(t)),[900,4000],"band")*np.exp(-t*90)
def shaker(): t=T(.07); return F(rng.normal(size=len(t)),6500,"high")*np.sin(np.pi*t/.07)**2
def clap(): t=T(.25); return F(rng.normal(size=len(t)),[900,5200],"band")*(np.exp(-t*22)+.7*np.exp(-np.abs(t-.012)*400))
def marimba(f): t=T(.5); return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*25))*np.exp(-t*8)
def bass(f,s): t=T(s); x=np.tanh(1.8*np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)); return x*np.minimum(1,t*200)*np.exp(-t*3.2)
def brass(fs,s):
    t=T(s); x=sum(sum(np.sin(2*np.pi*f*k*t*(1+.0015*v)+v)/k for k in range(1,9)) for f in fs for v in(-1,0,1)); return F(x,2600,"low")*np.minimum(1,t*70)*np.exp(-t*4.5)/len(fs)
m=lambda n:440*2**((n-69)/12)
ch=[(45,[57,60,64]),(41,[57,60,65]),(48,[55,60,64]),(43,[55,59,62])]   # Am F C G
mel=[[76,0,79,76,0,74,72,0],[77,0,76,72,0,69,72,0],[79,0,76,79,0,84,79,0],[74,0,79,74,0,71,74,76]]
bars=int(D/(4*beat))+1
for b in range(bars):
    t0=b*4*beat; r,c=ch[b%4]; brk=(b%8==7)
    for i in range(16):
        t=t0+i*st+(st*.12 if i%2 else 0)
        put(shaker(),t,.22+.12*(i%4==2),.35)
        if i%4==0 and not(brk and i>7): put(kick(),t,.85)
        if i in(4,12): put(clap(),t,.42)
        if i in(3,6,10,11,14): put(conga([190,250,210,320,250][(3,6,10,11,14).index(i)]),t,.38,-.4)
        if i in(0,3,6,10,12): put(bass(m(r-12+(12 if i==10 else 0)),st*2.6),t,.5)
        if i%2==0 and b%8>1 and mel[b%4][i//2]: f=m(mel[b%4][i//2]); put(marimba(f),t,.26,.3); put(marimba(f),t+st*3,.09,-.6)
        if brk and i>7: put(conga(160+i*14),t,.45)
    if b%2==0:
        for i in(0,3,6): put(brass([m(x) for x in c],.4),t0+i*st,.085)
w=T(.5); 
for x in d["timeline"]:   # whoosh into each cut + impact
    put(F(rng.normal(size=len(w)),[500,7000],"band")*(w/.5)**3,x["start"]-.5,.5); t=T(.9); put(np.sin(2*np.pi*(42*t+3*(1-np.exp(-t*20))))*np.exp(-t*5),x["start"],.7)
cr=F(rng.normal(size=N),[350,1500],"band"); env=np.full(N,.10); tt=np.arange(N)/SR
goals=[.62]+[x["start"]+q[1]*(x["end"]-x["start"]) for x in d["timeline"] for q in x["s"].get("goals",[])]
for q in goals: env+=np.where(tt>q-.1,.55*np.minimum(1,(tt-q+.1)*7)*np.exp(-np.maximum(0,tt-q)*1.4),0); put(clap(),q,.8)
L=(L[:N] if len(sys.argv)<3 else 0*L[:N])+(cr*env*(1+.3*np.sin(2*np.pi*.6*tt)))[:,None]
v,sr=sf.read(B+"/voice.wav"); v=np.interp(np.arange(N)/SR,np.arange(len(v))/sr,v); v=F(v,85,"high"); v=v+.28*F(v,3200,"high"); a=np.abs(v); 
k=int(.09*SR); e=np.convolve(a,np.ones(k)/k,"same"); v=v/(e+.05)**.35; v/=np.abs(v).max()
du=np.convolve((e>.012).astype(float),np.ones(int(.25*SR))/int(.25*SR),"same")
L=L/np.abs(L).max()*(.62-.36*du)[:,None]*np.minimum(1,(D-tt)/.6)[:,None]
x=np.tanh(1.15*(L+.8*v[:,None])); sf.write(B+("/mix.wav" if len(sys.argv)<3 else "/nomusic.wav"),x/np.abs(x).max()*.95,SR)
