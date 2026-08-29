// Web Audio API ambient coastal sound synthesizer (Waves & Wind)
let audioCtx: AudioContext | null = null;
let isPlaying = false;
let waveGainNode: GainNode | null = null;
let noiseBuffer: AudioBuffer | null = null;
let noiseSource: AudioBufferSourceNode | null = null;
let lfoNode: OscillatorNode | null = null;

export function toggleAmbientAudio(onStateChange?: (playing: boolean) => void): boolean {
  if (isPlaying) {
    if (audioCtx) {
      audioCtx.suspend();
    }
    isPlaying = false;
    if (onStateChange) onStateChange(false);
    return false;
  }

  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      audioCtx = new AudioContextClass();
    } else if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    // Generate brown/pink noise buffer for ocean wave surge
    const bufferSize = audioCtx.sampleRate * 5;
    noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.02 * white) / 1.02; // Brown noise filter
      lastOut = output[i];
      output[i] *= 3.5; // Gain adjustment
    }

    noiseSource = audioCtx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    // Filter for underwater/coastal muffling
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 450;

    // LFO for periodic wave swelling (4 seconds period)
    lfoNode = audioCtx.createOscillator();
    lfoNode.frequency.value = 0.22; // 0.22 Hz swell cycles

    const lfoGain = audioCtx.createGain();
    lfoGain.gain.value = 300; // Modulation depth
    lfoNode.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    waveGainNode = audioCtx.createGain();
    waveGainNode.gain.value = 0.15; // Soft volume

    noiseSource.connect(filter);
    filter.connect(waveGainNode);
    waveGainNode.connect(audioCtx.destination);

    noiseSource.start();
    lfoNode.start();

    isPlaying = true;
    if (onStateChange) onStateChange(true);
    return true;
  } catch (err) {
    console.error('Audio synthesizer error:', err);
    isPlaying = false;
    if (onStateChange) onStateChange(false);
    return false;
  }
}

export function stopAmbientAudio(): void {
  if (isPlaying && audioCtx) {
    audioCtx.suspend();
    isPlaying = false;
  }
}
