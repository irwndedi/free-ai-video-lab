import math
import wave
import numpy as np

SR = 48000
DUR = 26.0
N = int(SR * DUR)
rng = np.random.default_rng(1220)
buf = np.zeros((2, N), dtype=np.float64)
SEM = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}


def freq(note):
    sh = 1 if len(note) > 1 and note[1] == '#' else 0
    octv = int(note[1 + sh:])
    midi = (octv + 1) * 12 + SEM[note[0]] + sh
    return 440.0 * 2.0 ** ((midi - 69) / 12.0)


def place(sig, start, pan=0.0, gain=1.0):
    i = int(round(start * SR))
    if i < 0:
        sig = sig[-i:]
        i = 0
    j = min(N, i + len(sig))
    if j <= i:
        return
    seg = sig[:j - i]
    buf[0, i:j] += seg * math.cos((pan + 1) * math.pi / 4) * gain
    buf[1, i:j] += seg * math.sin((pan + 1) * math.pi / 4) * gain


def fade(sig, sec=0.12):
    n = min(len(sig), int(sec * SR))
    if n > 1:
        sig[-n:] *= np.linspace(1, 0, n) ** 2
    return sig


def swell(t, dur, a, r):
    e = np.minimum(np.minimum(t / a, 1.0), np.maximum((dur - t) / r, 0.0))
    return e * e * (3 - 2 * e)


def piano(note, start, vel, dur=5.0, pan=0.0):
    f = freq(note)
    t = np.arange(int(min(dur, 5.0) * SR)) / SR
    sig = np.zeros_like(t)
    t60 = min(6.0, max(1.2, 5.5 * (220.0 / f) ** 0.5))
    alpha = 6.9078 / t60
    nmax = int(min(10, 3200 / f + 2))
    strings = [0.0, 2.5, -3.0] if f < 300 else [0.0, 2.3]
    for k, cents in enumerate(strings):
        sc = 2.0 ** (cents / 1200.0)
        asc = 1.0 if k == 0 else (0.72 if k == 1 else 0.55)
        for n in range(1, nmax + 1):
            fn = n * f * sc * math.sqrt(1.0 + 0.00025 * n * n)
            an = asc * vel / n ** 1.15 * (0.55 + 0.45 * vel) ** (n / nmax)
            ad = alpha * (1.0 + 0.30 * (n - 1) ** 1.3)
            sig += an * np.exp(-ad * t) * np.sin(2 * math.pi * fn * t + rng.random() * 6.2831853)
    sig *= 1.0 - np.exp(-t / 0.004)
    hn = np.convolve(rng.standard_normal(len(t)), np.ones(5) / 5, mode='same')
    sig += 0.045 * vel * hn * np.exp(-t / 0.009)
    place(fade(sig) * 0.17, start, pan)


def cello(note, start, dur, vel=0.4, pan=0.0):
    f = freq(note)
    t = np.arange(int(dur * SR)) / SR
    vr = 4.9 + rng.random() * 0.8
    ph = 2 * math.pi * f * t - (f * 0.004 / vr) * np.cos(2 * math.pi * vr * t) + rng.random() * 6.2831853
    sig = np.zeros_like(t)
    for n in range(1, 17):
        sig += vel / n ** 1.35 * math.exp(-n / 11.0) * np.sin(n * ph + rng.random() * 6.2831853)
    env = swell(t, dur, min(0.3, dur * 0.25), min(0.5, dur * 0.3))
    place(fade(sig * env * (1.0 + 0.025 * np.sin(2 * math.pi * 1.6 * t))) * 0.16, start, pan)


def harmonic(note, start, dur, vel=0.15, pan=0.0):
    f = freq(note)
    t = np.arange(int(dur * SR)) / SR
    vr = 4.3 + rng.random() * 1.4
    ph = 2 * math.pi * f * t - (f * 0.003 / vr) * np.cos(2 * math.pi * vr * t) + rng.random() * 6.2831853
    sig = np.sin(ph) + 0.10 * np.sin(2 * ph)
    env = swell(t, dur, min(0.6, dur * 0.3), min(0.9, dur * 0.4))
    place(fade(sig) * vel * 0.09 * env, start, pan)


MOTIF = [("A4", 0.00, 0.9, 0.62), ("C#5", 0.42, 0.6, 0.50),
         ("E5", 0.86, 0.7, 0.55), ("B4", 1.42, 1.3, 0.45)]


def motif(t0, gain=1.0, pan=0.0):
    for name, off, dur, vel in MOTIF:
        jit = (rng.random() - 0.5) * 0.04
        v = vel * gain * (0.93 + 0.14 * rng.random())
        piano(name, t0 + off + jit, v, dur + 2.0, pan + (rng.random() - 0.5) * 0.18)


piano("A2", 0.00, 0.55, 6.0, -0.10)
piano("A5", 0.20, 0.42, 3.0, 0.35)
piano("E3", 0.95, 0.30, 4.0, 0.15)
piano("C#4", 1.45, 0.26, 3.5, -0.20)
cello("A2", 0.55, 4.4, 0.35, 0.0)
harmonic("E5", 1.30, 3.5, 0.16, 0.40)

cello("F#2", 4.10, 3.3, 0.40, -0.05)
piano("C#3", 4.20, 0.30, 3.0, -0.30)
piano("A3", 4.45, 0.26, 3.0, 0.25)
harmonic("F#5", 4.60, 3.0, 0.14, -0.40)
motif(4.25, 1.00)

cello("D3", 7.15, 4.2, 0.38, 0.05)
piano("A3", 7.30, 0.28, 3.0, 0.30)
piano("F#4", 7.50, 0.24, 3.0, -0.25)
harmonic("A5", 7.80, 3.5, 0.12, 0.45)
motif(6.75, 0.90)
motif(9.25, 0.82)

cello("E2", 11.40, 3.0, 0.32, -0.05)
piano("B3", 11.50, 0.24, 2.5, 0.20)
piano("G#3", 11.70, 0.22, 2.5, -0.20)
piano("C#5", 11.15, 0.34, 2.2, -0.10)
piano("A3", 13.00, 0.18, 2.0, 0.0)
harmonic("A5", 16.50, 2.0, 0.12, 0.50)

cello("A2", 16.90, 3.0, 0.30, 0.0)
piano("E3", 17.00, 0.25, 2.5, -0.20)
piano("A4", 17.30, 0.30, 2.5, 0.15)
harmonic("E5", 17.20, 2.0, 0.12, -0.40)

cello("C#3", 18.50, 2.5, 0.42, -0.05)
piano("G#3", 18.55, 0.30, 2.5, -0.30)
piano("E4", 18.70, 0.28, 2.5, 0.30)
piano("C#5", 18.90, 0.24, 2.2, -0.10)
harmonic("G#5", 18.80, 2.8, 0.16, 0.45)

motif(19.90, 1.22)
cello("A2", 19.85, 4.0, 0.50, 0.0)
piano("E3", 19.90, 0.36, 3.5, 0.35)
piano("C#4", 20.00, 0.32, 3.5, -0.35)
harmonic("A5", 20.10, 3.6, 0.20, 0.60)
harmonic("E5", 20.20, 3.5, 0.16, -0.60)
motif(22.20, 1.12)
cello("E3", 22.20, 2.6, 0.35, 0.10)
piano("D4", 22.30, 0.24, 2.0, -0.30)

cello("A2", 23.00, 3.0, 0.32, 0.0)
piano("A2", 23.20, 0.50, 2.8, 0.0)
piano("A3", 23.25, 0.32, 2.6, -0.20)
piano("C#4", 23.30, 0.28, 2.5, 0.25)
piano("E4", 23.40, 0.26, 2.4, -0.25)
harmonic("A5", 23.00, 3.0, 0.18, 0.55)


def make_ir():
    length = int(2.4 * SR)
    ir = np.zeros((2, length))
    for d, a in [(0.007, 0.55), (0.011, 0.40), (0.019, 0.31), (0.023, 0.23),
                 (0.031, 0.17), (0.043, 0.11), (0.061, 0.07)]:
        i = int(d * SR)
        ir[0, i] += a * (0.9 + 0.2 * rng.random())
        ir[1, i] += a * (0.9 + 0.2 * rng.random())
    start = int(0.04 * SR)
    tl = length - start
    nz = rng.standard_normal((2, tl))
    kern = np.ones(26) / 26
    nz = np.array([np.convolve(nz[c], kern, mode='same') for c in range(2)])
    t = np.arange(tl) / SR
    env = np.exp(-t / 0.75) * (1.0 - np.exp(-t / 0.015))
    ir[:, start:] += nz * env * 0.045
    return ir / np.sum(np.abs(ir))


def fftconv(x, h):
    length = 1 << (len(x) + len(h) - 2).bit_length()
    return np.fft.irfft(np.fft.rfft(x, length) * np.fft.rfft(h, length), length)[:len(x)]


ir = make_ir()
wet = np.stack([fftconv(buf[c], ir[c]) for c in range(2)])
mix = buf * 0.85 + wet * 0.28
env = np.ones(N)
fi = int(0.05 * SR)
env[:fi] = np.linspace(0, 1, fi)
a, b, c, d = [int(v * SR) for v in (14.3, 14.8, 16.6, 17.3)]
env[a:b] = np.linspace(1, 0.015, b - a)
env[b:c] = 0.015
env[c:d] = np.linspace(0.015, 1, d - c)
o = int(22.7 * SR)
env[o:] = np.cos(np.linspace(0, np.pi / 2, N - o)) ** 2
mix *= env
mix = np.tanh(mix * 1.25)
mix *= 0.89 / np.max(np.abs(mix))
pcm = np.clip(mix * 32767, -32768, 32767).astype('<i2')
with wave.open('score.wav', 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.T.tobytes())
