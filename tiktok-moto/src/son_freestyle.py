# Son moto de la vidéo de référence, remonté à 60 s. usage: son_freestyle.py ref.wav dossier
import sys,json,numpy as np,scipy.io.wavfile as w
r,x=w.read(sys.argv[1]);x=x.astype(float)/32768;D=60.0
B={'A':(0,1.72),'B':(1.72,2.74),'C':(2.74,4.55),'D':(4.55,7.35),'E':(7.35,9.5),'F':(9.5,12.3),'G':(12.3,15.45),'H':(15.45,18.72)}
def low(t): # coupe au point le plus calme autour de t
    if t<=0: return 0
    i=np.arange(int((t-.12)*r),int((t+.12)*r),240);return i[np.argmin([np.abs(x[k-480:k+480]).mean() for k in i])]
O=[(c,1) for c in 'ACDEFG']+[('H',1.03),('C',.97),('F',1.04),('A',1.03),('E',.96),('G',1.05),('C',1.05),('D',.97),('A',.96),('F',.98),('H',.98),('C',1),('E',1.04),('A',1.02),('D',1.03),('F',1),('C',1.03),('E',1),('G',1.02),('A',1)]
fx=int(.05*r);y=np.zeros((int(D*r)+r*6,2));p=0
for c,s in O:
    a,b=low(B[c][0]),low(B[c][1]);g=x[a:b+fx];n=int(len(g)/s);q=np.stack([np.interp(np.arange(n)*s,np.arange(len(g)),g[:,k]) for k in(0,1)],1)
    e=np.ones(n);e[:fx]=np.sin(np.linspace(0,np.pi/2,fx));e[-fx:]=np.cos(np.linspace(0,np.pi/2,fx));q*=e[:,None];y[p:p+n]+=q;p+=n-fx
    if p>D*r: break
print('longueur montee',p/r);y=y[:int(D*r)]
# compression douce : les passages calmes restent audibles
h=int(.01*r);e=np.sqrt(np.convolve((y**2).mean(1),np.ones(h*4)/(h*4),'same'))+1e-5;y*=((np.maximum(e,.008)/.1)**-.38)[:,None];y[-int(.15*r):]*=np.linspace(1,0,int(.15*r))[:,None];y*=.8/np.abs(y).max()
w.write(sys.argv[2]+'/son.wav',r,(y*32767).astype(np.int16))
f=r//60;E=np.array([20*np.log10(np.sqrt((y[i*f:(i+1)*f]**2).mean())+1e-5) for i in range(int(D*60))]);lo,hi=np.percentile(E,8),np.percentile(E,97);N=np.clip((E-lo)/(hi-lo),0,1)
sm=np.convolve(N,np.ones(5)/5,'same');on=[]
for i in range(4,len(sm)-9):
    up=sm[i:i+9].mean()-sm[max(0,i-9):i].mean()
    if up>.16 and (not on or i/60-on[-1][0]>.25): 
        j=i+int(np.argmax([sm[k+2]-sm[k-2] for k in range(i,min(i+10,len(sm)-3))]));on.append((round(j/60,3),round(float(up),2)))
json.dump({'env':[round(float(v),3) for v in sm],'on':on},open(sys.argv[2]+'/son.json','w'));print(len(on),on)
