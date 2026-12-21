import wave, numpy as np, subprocess as sp
sr=48000
rng=np.random.default_rng(36)
n=26*sr
t=np.arange(n)/sr
def read(f,af):
    b=sp.check_output(['ffmpeg','-loglevel','error','-i','audio/'+f+'.wav','-af',af,'-ac','2','-ar',str(sr),'-f','f32le','-'])
    return np.frombuffer(b,dtype='<f4').reshape(-1,2).T.copy()
def env(*points):
    return np.interp(t,*zip(*points))
def g(x,w):
    return np.exp(-.5*((t-x)/w)**2)
def texture(lo,hi):
    f=np.fft.rfftfreq(n,1/sr)
    b=np.fft.irfft(np.fft.rfft(rng.standard_normal((2,n))) /np.sqrt((1+(lo/np.maximum(f,.01))**6)*(1+(f/hi)**4)))
    return b/b.std()
def tone(f):
    return np.sin(2*np.pi*f*t)
def place(buf,offset):
    a=round(offset*sr)
    mix[:,a:a+buf.shape[1]]+=buf
wind=texture(140,1200)
rail=texture(42,120)
air=texture(600,5300)
mix=(wind*.003+rail*.006+air*.00065)*env((0,.8),(4,1),(10,.75),(14,.4),(16,.8),(18.8,.24),(23,.48),(25,.8),(26,0))
pan=np.clip((t-1.75)*1.45,0,1)
sweep=np.stack([.56+.52*pan,1-.51*pan])
mix+=sweep*(wind*.028+rail*.067+air*.008+tone(65)*.018)*g(2.26,.37)
mix+=sweep*(wind*.019+air*.005)*g(2.54,.14)
mix+=(wind*.012+rail*.023)*g(7.95,1.17)
mix+=(rail*.013+wind*.004)*g(11.2,1.9)
for start in (1.944,2.38,2.75,*np.arange(9.62,14.77,.59),23.56,24.18,24.8):
    for u in (start,start+.135):
        x=np.maximum(0,t-u)
        hit=(t>u)*np.exp(-x*34)
        mix+=(tone(105)*.021+tone(415)*.009+air*.013+wind*.026)*hit
# Far two-note rail horn, with a pitch fall and a second faint reflection
for start,level in ((5.06,.010),(5.4,.003),(16,.0035)):
    x=t-start
    h=env((start,0),(start+.22,1),(start+.63,.83),(start+1.35,0))
    for j in [220,277.18,330]:
        phase=np.pi*2*j*(x-.008*np.logaddexp(0,x*8)/8)
        mix+=h*(np.sin(phase)+.29*np.sin(phase*2)+.14*np.sin(phase*3))*level
for a,f in [(18.94,1950),(19.14,2300),(20.12,1630),(22.82,1890),(23.05,2410)]:
    x=t-a
    mix+=g(a,.045)*np.sin(6.283185*(x*f+x*x*1780+np.sin(x*83)*.4))*.0019
score=read('score','lowpass=f=4800')
echo=texture(110,2800)[:,:sr*2]
echo*=np.exp(-np.arange(sr*2)/(sr*.39))
echo/=np.sqrt((echo**2).sum(axis=1))[:,None]
reverb=np.fft.irfft(np.fft.rfft(score,2**21)*np.fft.rfft(echo,2**21),2**21)[:,:n]
mix+=(score+.24*reverb)*env((0,.24),(3.8,.18),(5.5,.31),(6.7,.33),(7.7,.19),(11,.21),(13,.14),(16,.15),(18.5,.18),(20,.225),(23.5,.185),(24.5,.36),(26,0))
for name,offset,gain in [('daughter',.30,.91),('father',16.45,2.71)]:
    vox=read(name,'highpass=f=78,equalizer=f=2600:t=q:w=1.2:g=1.6,acompressor=threshold=0.1:ratio=2.6:attack=5:release=115')*gain
    vox[:,-1440:]*=np.linspace(1,0,1440)
    place(vox,offset)
    for i,v in [(0.031,.045),(0.049,.032),(.068,.026),(.112,.023),(.157,.015)]:
        place(vox*v,offset+i)
mix*=env((0,0),(.03,1),(25.35,1),(26,0))
with wave.open('audio/mix.wav','wb') as w:
    w.setparams((2,2,sr,0,'NONE',''))
    w.writeframes((.94*np.tanh(1.43*mix.T)*32767).astype('<i2').tobytes())
