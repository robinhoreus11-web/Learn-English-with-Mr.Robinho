"""Synthesized Foley for The Hired Killer. Every sound is generated in code; no recordings."""
import numpy as np
SR=24000
rng=np.random.default_rng(7)
def t(d): return np.arange(int(SR*d))/SR
def noise(d): return rng.standard_normal(int(SR*d)).astype(np.float32)
def lp(x,fc):
    from scipy.signal import butter,sosfilt
    return sosfilt(butter(2,fc,'low',fs=SR,output='sos'),x).astype(np.float32)
def hp(x,fc):
    from scipy.signal import butter,sosfilt
    return sosfilt(butter(2,fc,'high',fs=SR,output='sos'),x).astype(np.float32)
def bp(x,lo,hi):
    from scipy.signal import butter,sosfilt
    return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x).astype(np.float32)
def env(n,a,r):
    e=np.ones(n,np.float32); ai=int(SR*a); ri=int(SR*r)
    if ai: e[:ai]=np.linspace(0,1,ai)
    if ri: e[-ri:]*=np.linspace(1,0,ri)
    return e
def norm(x,peak=1.0): return (x/max(1e-6,np.abs(x).max())*peak).astype(np.float32)
def dec(d,tau): return np.exp(-t(d)/tau).astype(np.float32)

def wind(d,strength=1.0):
    n=noise(d); x=bp(n,180,900)
    tt=t(d); m=0.55+0.45*np.sin(2*np.pi*0.07*tt+1.3)*np.sin(2*np.pi*0.031*tt)
    g=lp(rng.standard_normal(len(tt)).astype(np.float32),0.6); g=g/max(1e-6,np.abs(g).max())
    y=x*(m+0.35*g)*env(len(x),1.5,1.5)
    return norm(y,0.5*strength)
def rain(d):
    y=hp(noise(d),2500)*0.25
    for _ in range(int(d*45)):
        i=rng.integers(0,len(y)-400); y[i:i+300]+=np.sin(2*np.pi*rng.uniform(2500,5000)*t(300/SR))*dec(300/SR,0.004)*rng.uniform(0.2,0.8)
    return norm(y*env(len(y),1.2,1.2),0.35)
def drone(d,f=55):
    tt=t(d); y=np.sin(2*np.pi*f*tt)+0.6*np.sin(2*np.pi*f*1.5*tt+0.3)+0.4*np.sin(2*np.pi*f*2.01*tt)
    y*=0.7+0.3*np.sin(2*np.pi*0.11*tt); y+=0.15*lp(noise(d),200)
    return norm(y*env(len(y),3,3),0.35)
def hum(d,f=48,breath=0.35):
    tt=t(d); y=np.sin(2*np.pi*f*tt)+0.5*np.sin(2*np.pi*2*f*tt)+0.25*np.sign(np.sin(2*np.pi*3*f*tt))*0.3
    y*=0.55+0.45*np.sin(2*np.pi*breath*tt)
    return norm(y*env(len(y),1.5,1.5),0.4)
def fire(d,roar=0.3):
    y=lp(noise(d),600)*roar
    for _ in range(int(d*14)):
        i=rng.integers(0,len(y)-600); y[i:i+500]+=hp(noise(500/SR),1500)*dec(500/SR,0.003)*rng.uniform(0.3,1.2)
    return norm(y*env(len(y),1,1),0.4)
def creak(d=1.6,base=38):
    tt=t(d); rate=base*(1+0.6*np.sin(2*np.pi*0.9*tt)+0.3*rng.standard_normal(1))
    ph=np.cumsum(rate)/SR; pulses=((ph%1)<0.04).astype(np.float32)
    y=bp(pulses+0.02*noise(d),500,1800)+0.5*bp(pulses,1800,3200)
    return norm(y*env(len(y),0.08,0.35),0.8)
def ironstep():
    d=0.45; y=np.sin(2*np.pi*62*t(d))*dec(d,0.05)
    for f,a in ((1830,.5),(2930,.35),(4310,.25)): y+=a*np.sin(2*np.pi*f*t(d))*dec(d,0.06)
    y+=0.4*lp(noise(d),900)*dec(d,0.02)
    return norm(y,0.9)
def softstep():
    d=0.3; y=lp(noise(d),500)*dec(d,0.03)+0.6*np.sin(2*np.pi*80*t(d))*dec(d,0.04); return norm(y,0.6)
def clang(big=1.0):
    d=2.2; y=np.zeros(int(SR*d),np.float32)
    for f,a,tau in ((523,1,.8),(1386,.7,.6),(2211,.5,.4),(3471,.35,.3),(4790,.2,.2)):
        y+=a*np.sin(2*np.pi*f*t(d)+rng.uniform(0,6))*dec(d,tau*big)
    y+=1.2*hp(noise(d),1200)*dec(d,0.006)
    return norm(y,0.9)
def knock():
    d=0.25; y=bp(noise(d),150,900)*dec(d,0.015)+np.sin(2*np.pi*190*t(d))*dec(d,0.03)
    return norm(y,0.9)
def thud(d=0.9):
    y=np.sin(2*np.pi*48*t(d))*dec(d,0.12)+lp(noise(d),300)*dec(d,0.05); return norm(y,1.0)
def slam():
    y=thud(1.2); y[:int(SR*0.4)]+=0.6*bp(noise(0.4),300,2500)*dec(0.4,0.03); return norm(y,1.0)
def glass():
    d=1.2; y=hp(noise(d),3000)*dec(d,0.05)
    for _ in range(14):
        i=rng.integers(0,int(SR*0.6)); f=rng.uniform(3000,7000); n=int(SR*0.3)
        y[i:i+n]+=0.4*np.sin(2*np.pi*f*t(0.3))*dec(0.3,0.05)
    return norm(y,0.8)
def match():
    d=1.4; y=hp(noise(0.25),1800)*dec(0.25,0.06); y=np.concatenate([y,0.5*lp(noise(d-0.25),1500)*dec(d-0.25,0.4)])
    return norm(y,0.7)
def coin():
    d=1.0; y=np.zeros(int(SR*d),np.float32)
    for k,off in enumerate((0,0.12,0.2,0.26)):
        i=int(SR*off); n=len(y)-i
        for f,a in ((3150,1),(5230,.6),(7400,.3)): y[i:]+=a*(0.8**k)*np.sin(2*np.pi*f*t(n/SR))*dec(n/SR,0.09)
    return norm(y,0.7)
def ring():
    d=2.0; tt=t(d); y=(np.sin(2*np.pi*440*tt)+np.sin(2*np.pi*480*tt))*0.5; y*=(tt<1.6); return norm(lp(y,2500)*env(len(y),0.02,0.05),0.35)
def steam(d=3.5):
    y=hp(noise(d),1800); return norm(y*env(len(y),0.05,2.5),0.9)
def water(d=6):
    y=lp(noise(d),900)+0.4*bp(noise(d),900,2500); return norm(y*env(len(y),0.4,2.5),0.8)
def roar(d=2.5):
    tt=t(d); f=70+40*np.sin(2*np.pi*3*tt); y=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*0.5+bp(noise(d),200,1600)
    for m in (1.0,1.5,2.3): y+=0.3*np.sin(2*np.pi*np.cumsum(f*m*3)/SR)
    return norm(lp(y,2500)*env(len(y),0.1,1.2),0.9)
def scrape(d=1.5):
    tt=t(d); y=bp(noise(d),800,3000)*(0.6+0.4*np.sin(2*np.pi*13*tt)); return norm(y*env(len(y),0.1,0.4),0.6)
def heartbeat(n=4):
    one=np.concatenate([thud(0.25)*0.8,np.zeros(int(SR*0.12),np.float32),thud(0.25)*0.6,np.zeros(int(SR*0.55),np.float32)])
    return np.tile(one,n)
def pour(d=3):
    y=lp(noise(d),400)*0.8+0.3*bp(noise(d),400,1200); return norm(y*env(len(y),0.3,1),0.6)
def hit():  # dark impact
    d=3; y=np.sin(2*np.pi*36*t(d))*dec(d,0.9)+0.5*lp(noise(d),150)*dec(d,0.6); return norm(y,0.9)
