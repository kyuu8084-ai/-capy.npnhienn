// Zero-dependency Web Audio synthesizer for bamboo fortune-stick shaking + reveal chime

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;

  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function triggerWoodStickClick(
  ctx: AudioContext,
  when: number,
  pitchHz: number,
  volume: number
) {
  // 1. Short crisp bamboo/wood knock
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(pitchHz, when);
  osc.frequency.exponentialRampToValueAtTime(pitchHz * 0.58, when + 0.045);

  gain.gain.setValueAtTime(0.001, when);
  gain.gain.linearRampToValueAtTime(volume, when + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0008, when + 0.055);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(when);
  osc.stop(when + 0.06);

  // 2. Subtle dry rattle texture (short filtered noise burst)
  const bufferSize = Math.floor(ctx.sampleRate * 0.04);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(pitchHz * 1.6, when);
  filter.Q.setValueAtTime(2.6, when);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(volume * 0.48, when);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, when + 0.04);

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noise.start(when);
}

function triggerChimeNote(ctx: AudioContext, when: number, freq: number, volume: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, when);

  gain.gain.setValueAtTime(0.001, when);
  gain.gain.linearRampToValueAtTime(volume, when + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0008, when + 0.42);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(when);
  osc.stop(when + 0.45);
}

export function playShakeFortuneSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const base = ctx.currentTime + 0.02;

  // Rhythm of shaking a bamboo fortune tube ("lạch cạch lạch cạch")
  const hitSchedule = [
    { offset: 0.0, pitch: 860, vol: 0.22 },
    { offset: 0.08, pitch: 1120, vol: 0.19 },
    { offset: 0.16, pitch: 940, vol: 0.24 },
    { offset: 0.25, pitch: 1280, vol: 0.21 },
    { offset: 0.34, pitch: 880, vol: 0.25 },
    { offset: 0.43, pitch: 1190, vol: 0.22 },
    { offset: 0.53, pitch: 980, vol: 0.24 },
    { offset: 0.63, pitch: 1320, vol: 0.2 },
    { offset: 0.74, pitch: 910, vol: 0.26 },
    { offset: 0.83, pitch: 1210, vol: 0.16 },
  ];

  for (const hit of hitSchedule) {
    triggerWoodStickClick(ctx, base + hit.offset, hit.pitch, hit.vol);
  }

  // Soft sparkling reveal chime right when the fortune pops out
  const chimeStart = base + 0.92;
  triggerChimeNote(ctx, chimeStart, 1046.5, 0.12); // C6
  triggerChimeNote(ctx, chimeStart + 0.08, 1318.5, 0.11); // E6
  triggerChimeNote(ctx, chimeStart + 0.16, 1568.0, 0.12); // G6
}
