import numpy as np, wave,json,subprocess as sp
S=48000
length=32
t=np.arange(S*length)/S
def read(name,af='anull'):
 return np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',name+'.wav','-af',af,'-ar',str(S),'-ac','2','-f','f32le','-']),'<f4').reshape(-1,2).astype('float64')
def env(*p):return np.interp(t,*zip(*p))[:,None]
rng=np.random.default_rng(1)
def rain(lo,hi):
 f=np.fft.rfftfreq(len(t),1/S)
 a=np.fft.irfft(np.fft.rfft(rng.normal(size=(2,len(t))))/np.sqrt((1+(f/hi)**4)*(1+(lo/(f+.1))**6)))
 return a.T/a.std()
mix=(rain(510,5600)*.006+rain(58,720)*.009)*env((0,1.3),(4,1),(7,1.14),(11,.66),(13,.36),(25,.25),(29,.56),(32,0))
def place(v,a):
 j=round(a*S);n=min(len(v),len(mix)-j);mix[j:j+n]+=v[:n]
def hit(a,f,amp,dur,pan=0):
 x=np.arange(int(S*dur))/S
 sig=np.sin(2*np.pi*x*f*(1+.13*np.exp(-x*34)))*np.exp(-x*7/dur)
 place(sig[:,None]*amp*np.array([1-pan,1+pan]),a)
for _ in range(420):
 a=rng.uniform(0,31)
 hit(a,rng.uniform(540,3330),rng.uniform(.001,.010)*(1 if a<12 else .3),rng.uniform(.012,.07),rng.uniform(-.88,.88))
for i in range(7):
 a=.31+.53*i
 x=np.arange(7800)/S
 place((np.sin(2*np.pi*x*89)*.052+rng.normal(size=len(x))*.023)[:,None]*np.exp(-31*x[:,None]),a)
for a in [9.42,10.43,11.61,22.42]:
 for f in (362,1480,2280):hit(a,f,.033,.069)
p=read('piano')
p*=.019/p.std()
# Hold the piano's last phrase while the child finishes speaking.
p=np.pad(p,((0,2*S),(0,0)))
p*=env((0,.86),(6,1.05),(8,.81),(12,.56),(18,.55),(22,.88),(25,.98),(27,.71),(29.38,.5),(30,0))
place(p,0)
for a,amp in [(0.24,.18),(.47,.12),(.71,.08)]:place(p*amp,a)
for a,f in [(29.35,293.66),(29.62,440),(29.92,554.37),(30.24,880)]:hit(a,f,.033,2.45)
levels={}
for n,a in [('start',.26),('mom',13.28),('kid',19.76),('end',26.82)]:
 v=read(n,'highpass=f=78,acompressor=threshold=0.060:ratio=3:attack=4:release=98')
 rms=np.sqrt(np.mean(v[:,0]**2));v*=.101/rms
 v[-780:]*=np.linspace(1,0,780)[:,None];place(v,a)
 for dt,k in [(.035,.048),(.065,.034),(.104,.02)]:place(v*k,a+dt)
 levels[n]=[a,[round(min(1,float(v[i:i+2000].std())*5.9),3) for i in range(0,len(v),2000)]]
json.dump(levels,open('levels.json','w'))
mix*=env((0,0),(.08,1),(31.05,1),(32,0))
with wave.open('mix.wav','wb') as w:
 w.setparams((2,2,S,0,'NONE',''));w.writeframes((.85*np.tanh(mix*1.2)*32767).astype('<i2').tobytes())
