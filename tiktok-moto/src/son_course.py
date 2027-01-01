# Son de la grande course : les 3 bandes-son se suivent ; à la sortie, le moteur monte en régime puis s'éloigne, le suivant arrive.
# python3 son_course.py info.json v1.wav v2.wav v3.wav sortie.wav
import sys,json,numpy as np,scipy.io.wavfile as w
I=json.load(open(sys.argv[1]));R=48000;out=np.zeros((int(I['FIN']*R)+1,2))
for i,(p,f,g) in enumerate(zip(I['P'],sys.argv[2:5],(1,10**(3.4/20),1))):
    r,x=w.read(f);assert r==R;x=x.astype(float)/32768;x=x if x.ndim==2 else np.stack([x,x],1)
    n=int(round((p['l1']-p['l0'])*R));t=p['l0']+np.arange(n)/R
    rate=1+.32*np.clip((t-p['sM'])/1.6,0,1);pos=(p['l0']+np.cumsum(rate)/R)*R      # montée en régime
    pos=np.where(pos>len(x)-2,2*(len(x)-2)-pos,pos);k=pos.astype(int);q=(pos-k)[:,None];y=x[k]*(1-q)+x[k+1]*q
    e=np.ones(n)
    if i: e*=np.sin(np.pi/2*np.clip((t-p['l0']+.05)/1.1,0,1))                         # arrivée
    d=p['sC']+(1.05 if i==0 else .7);e*=np.cos(np.pi/2*np.clip((t-d)/(p['l1']-d),0,1))**1.3              # éloignement
    a=np.clip((t-p['sM']-.4)/(p['l1']-p['sM']-.4),0,1)*.45;y=y*(e*(1+.5*np.clip((t-p['sM'])/.8,0,1)))[:,None]*g;y[:,0]*=1-a;y[:,1]*=1+.3*a  # part vers la droite
    o=int(round(p['g0']*R));m=min(n,len(out)-o);out[o:o+m]+=y[:m]
out=np.tanh(out*.8)/.8;out*=.93/abs(out).max();w.write(sys.argv[5],R,(out*32767).astype(np.int16))
for a,b in((50,56),(56,57),(57,58),(58,59),(59,60),(60,61),(61,63),(80,110),(115,116),(116,117),(117,118),(118,119),(119,121),(125,170),(173,174),(174,175),(175,175.6)):
    print(a,b,round(20*np.log10(np.sqrt((out[int(a*R):int(b*R)]**2).mean())),1))
