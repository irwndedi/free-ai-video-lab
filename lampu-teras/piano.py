import numpy as np, wave
SR=48000; DUR=30; N=SR*DUR
rng=np.random.default_rng(1221)
L=np.zeros(N); R=np.zeros(N)

def add(sig,t,pan=0.0):
    i=int(t*SR)
    if i>=N: return
    n=min(len(sig),N-i)
    if n<=0: return
    gl=np.sqrt((1-pan)*0.5); gr=np.sqrt((1+pan)*0.5)
    L[i:i+n]+=sig[:n]*gl; R[i:i+n]+=sig[:n]*gr

def piano(m,t,dur,vel=0.5,pan=0.0,bright=0.0):
    f=440*2**((m-69)/12); n=int((dur+1.4)*SR); tt=np.arange(n)/SR
    env=(1-np.exp(-tt*160))*np.exp(-tt*(1.2+0.03*(60-m)))
    sig=np.zeros(n)
    for h in range(1,11):
        det=1+0.0006*np.sin(h*1.7+m)
        fh=f*h*det*np.sqrt(1+0.00035*h*h)
        amp=(1/h**1.45)*(0.5+0.5*np.exp(-h*0.2))*(1+bright*0.12*h)
        sig+=amp*np.sin(2*np.pi*fh*tt+rng.uniform(0,6.283))*np.exp(-tt*(0.45+h*0.2))
    sig*=env*vel
    sig+=0.06*vel*np.exp(-tt*70)*np.sin(2*np.pi*f*0.5*tt)
    add(sig,t,pan)

def pad(notes,t,dur,vel=0.2,pan=0.0):
    n=int(dur*SR); tt=np.arange(n)/SR
    env=np.minimum(tt/1.7,1)*np.minimum((dur-tt)/2.0,1)
    sig=np.zeros(n)
    for m in notes:
        f=440*2**((m-69)/12)
        for h in range(1,7):
            for d in (-0.0018,0.0018):
                sig+=np.sin(2*np.pi*f*h*(1+d)*tt+rng.uniform(0,6.283))/(h**1.25)
    add(sig*env*vel/max(1,len(notes)),t,pan)

def box(m,t,vel=0.25,pan=0.0):
    f=440*2**((m-69)/12); n=int(1.8*SR); tt=np.arange(n)/SR
    sig=(np.sin(2*np.pi*f*tt)+0.33*np.sin(2*np.pi*f*2.01*tt)+0.11*np.sin(2*np.pi*f*4.03*tt))
    sig*=np.exp(-tt*3.2)*(1-np.exp(-tt*600))*vel
    add(sig,t,pan)

def chord(notes,t,dur,vel=0.25,spread=0.035):
    for k,m in enumerate(notes):
        piano(m,t+k*spread,dur,vel,-0.55+1.1*k/max(1,len(notes)-1),0.1)

chord([38,45,50,57],0.0,3.8,0.20,0.05)
piano(38,0.2,2.5,0.18,-0.3)
piano(45,1.7,2.0,0.15,0.15)
piano(43,3.0,2.0,0.14,-0.2)
piano(38,4.6,2.5,0.16,0.1)
for i in range(16):
    box(rng.choice([86,88,90,93,95,98]),0.15+i*0.4+rng.uniform(0,0.12),0.045,float(rng.uniform(-0.85,0.85)))
for m,t in [(62,3.2),(66,3.7),(69,4.2),(71,4.8),(74,5.3),(76,5.9),(74,6.4)]:
    piano(m,t,1.2,0.20,float(rng.uniform(-0.3,0.3)),0.2)
chord([50,57,62,64,66],7.0,2.4,0.28)
for m,t in [(74,7.15),(76,7.55),(78,7.95),(81,8.35),(78,8.9),(76,9.35),(74,9.8)]:
    piano(m,t,1.1,0.36,float(rng.uniform(-0.45,0.45)),0.3)
chord([47,54,57,62,64],9.2,2.0,0.26)
chord([43,50,55,59,62],11.0,2.0,0.28)
for m,t in [(83,10.9),(81,11.3),(78,11.7),(76,12.1)]:
    piano(m,t,0.9,0.30,float(rng.uniform(-0.4,0.4)),0.35)
chord([45,52,57,61,64],12.2,1.4,0.24)
for i,t in enumerate([7.8,8.8,9.8,10.8,11.8]):
    box([81,83,86,88,86][i],t,0.10,0.5-0.25*(i%2))
chord([47,54,62,64,66],13.0,4.5,0.10,0.06)
piano(50,13.2,3.2,0.13,-0.25)
piano(57,14.9,2.0,0.09,0.2)
piano(54,16.6,2.2,0.08,-0.1)
box(86,13.8,0.07,0.5); box(81,16.2,0.06,-0.4)
pad([47,54,62,66],15.0,3.0,0.07,-0.2)
chord([43,50,54,59,61],19.0,3.2,0.18,0.05)
for m,t in [(86,19.15),(83,19.55),(81,19.95),(78,20.35),(76,20.8),(74,21.3)]:
    box(m,t,0.13,float(rng.uniform(-0.6,0.6)))
pad([43,50,59,62],19.0,4.0,0.10,0.15)
chord([38,45,50,57,62,64,66],22.0,3.0,0.22,0.05)
for m,t in [(74,22.2),(76,22.6),(78,23.0),(81,23.5),(83,24.0),(81,24.5)]:
    piano(m,t,1.2,0.34,float(rng.uniform(-0.4,0.4)),0.35)
pad([38,50,57,62,66],22.0,4.0,0.12,-0.15)
chord([35,47,54,57,62,64],25.0,2.4,0.21,0.05)
for m,t in [(81,25.2),(78,25.7),(76,26.2),(74,26.7)]:
    piano(m,t,1.0,0.30,float(rng.uniform(-0.35,0.35)),0.3)
pad([47,54,57,62,64],25.0,3.0,0.12,0.15)
chord([43,50,55,59,62],27.0,1.8,0.19,0.05)
for m,t in [(74,27.15),(71,27.65),(69,28.0)]:
    piano(m,t,0.9,0.26,float(rng.uniform(-0.3,0.3)),0.25)
pad([43,50,55,59,62],27.0,2.5,0.09,-0.1)
chord([38,45,50,57,61,64,66],28.0,2.9,0.24,0.06)
box(86,28.1,0.12,0.4); box(81,28.7,0.09,-0.3)
pad([38,45,50,57,62,66],28.0,2.0,0.08,0.0)

def reverb(x):
    n=int(2.4*SR); tt=np.arange(n)/SR
    ir=np.exp(-tt*2.6)*rng.standard_normal(n)
    ir[:int(0.01*SR)]*=np.linspace(0,1,int(0.01*SR))
    ir/=np.sqrt(np.sum(ir*ir))
    m=len(x)+n-1; nf=1<<(m-1).bit_length()
    return np.fft.irfft(np.fft.rfft(x,nf)*np.fft.rfft(ir,nf),nf)[:len(x)]

l=0.72*L+0.28*reverb(L); r=0.72*R+0.28*reverb(R)
pk=max(np.max(np.abs(l)),np.max(np.abs(r))); g=0.92/pk
pcm=(np.stack([l*g,r*g],1)*32767).astype('<i2')
with wave.open('piano.wav','wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
