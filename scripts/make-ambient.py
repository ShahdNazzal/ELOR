"""
Generates ELOR's original ambient background loop (public/audio/elor-ambient.mp3).
The track is synthesized from scratch (sine/FM tones + convolution reverb),
so it carries no third-party copyright. It is seamless-loop friendly: the reverb
is circular, so the tail wraps into the beginning.

Run:  python3 scripts/make-ambient.py
Needs: numpy, ffmpeg.
"""
import subprocess, wave, numpy as np, os

SR = 44100
BAR = 12.0                     # seconds per chord
CHORDS = [                     # Dmaj9 - Bm9 - Gmaj9 - Asus2/6  (soft, bright-warm, unresolved)
    [50, 57, 61, 66, 69],      # D3 A3 C#4 F#4 A4  (+ E5 colour below)
    [47, 54, 57, 62, 66],      # B2 F#3 A3 D4 F#4
    [43, 50, 59, 62, 66],      # G2 D3 B3 D4 F#4
    [45, 52, 59, 64, 69],      # A2 E3 B3 E4 A4
]
N = int(SR * BAR * len(CHORDS))
t = np.arange(N) / SR
rng = np.random.default_rng(7)

def f(m): return 440.0 * 2 ** ((m - 69) / 12)

def pad(midi, start, dur, detune=0.0):
    """Warm pad voice with slow raised-cosine envelope; wraps around the loop end."""
    out = np.zeros(N)
    n = int(dur * SR)
    tt = np.arange(n) / SR
    env = np.sin(np.pi * tt / dur) ** 2          # slow swell in / out
    fr = f(midi) * (1 + detune)
    lfo = 1 + 0.0025 * np.sin(2 * np.pi * (0.11 + rng.random() * 0.08) * tt + rng.random() * 6)
    sig = (np.sin(2 * np.pi * fr * tt * lfo)
           + 0.38 * np.sin(2 * np.pi * 2 * fr * tt + 0.7)
           + 0.16 * np.sin(2 * np.pi * 3 * fr * tt + 1.9)
           + 0.06 * np.sin(2 * np.pi * 4 * fr * tt))
    sig *= env
    i0 = int(start * SR)
    idx = (np.arange(n) + i0) % N
    np.add.at(out, idx, sig)
    return out

def bell(midi, start, amp=1.0, decay=3.2):
    out = np.zeros(N)
    n = int(7.0 * SR)
    tt = np.arange(n) / SR
    fr = f(midi)
    mod = np.sin(2 * np.pi * fr * 2.0 * tt) * 1.4 * np.exp(-tt * 2.5)
    sig = np.sin(2 * np.pi * fr * tt + mod) * np.exp(-tt / decay * 1.6)
    sig += 0.25 * np.sin(2 * np.pi * fr * 2.001 * tt) * np.exp(-tt * 1.8)
    sig *= np.minimum(1, tt / 0.006) * amp
    i0 = int(start * SR)
    idx = (np.arange(n) + i0) % N
    np.add.at(out, idx, sig)
    return out

dry = np.zeros(N)
for ci, ch in enumerate(CHORDS):
    for k, m in enumerate(ch):
        for d in (-0.0035, 0.0035):
            amp = 0.20 if k == 0 else 0.13
            dry += amp * pad(m, ci * BAR - 1.4, BAR + 2.8, d)

# sparse pentatonic bells (D major pentatonic), fixed seed => same result every run
scale = [74, 76, 78, 81, 83, 86, 88]
for ci in range(len(CHORDS)):
    for _ in range(3):
        dry += bell(int(rng.choice(scale)), ci * BAR + rng.uniform(0.5, BAR - 1.5), amp=rng.uniform(0.05, 0.11))

def reverb(x, seed, secs=5.5):
    r = np.random.default_rng(seed)
    n = int(SR * secs)
    ir = r.standard_normal(n) * np.exp(-np.arange(n) / SR * 1.25)
    ir[: int(0.02 * SR)] *= np.linspace(0, 1, int(0.02 * SR))
    ir = np.convolve(ir, np.ones(40) / 40, mode="same")      # darker tail
    X = np.fft.rfft(x, N); H = np.fft.rfft(ir, N)             # circular => seamless loop
    return np.fft.irfft(X * H, N)

L = 0.55 * dry + 0.9 * reverb(dry, 1) / 40
R = 0.55 * dry + 0.9 * reverb(dry, 2) / 40
st = np.stack([L, R], axis=1)

# gentle low-pass (one-pole, applied circularly twice) to soften highs
def lp(x, a=0.32):
    y = np.zeros_like(x); acc = x[-1].copy()
    for _ in range(2):
        for i in range(len(x)):
            acc = acc + a * (x[i] - acc); y[i] = acc
    return y
st = lp(st)

st /= np.max(np.abs(st)) / 0.62
pcm = (st * 32767).astype("<i2")
os.makedirs("public/audio", exist_ok=True)
wav = "public/audio/_tmp.wav"
with wave.open(wav, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-codec:a", "libmp3lame", "-b:a", "112k",
                "-metadata", "title=ELOR Ambient", "-metadata", "artist=ELOR (original, synthesized)",
                "public/audio/elor-ambient.mp3"], check=True)
os.remove(wav)
print("done", os.path.getsize("public/audio/elor-ambient.mp3") // 1024, "KB,", N / SR, "s")
