/**
 * Audio Triggers - Clap Detection for StationSense
 * Detects double-clap gestures to trigger AI Assistant
 */

export interface ClapDetectionOptions {
  threshold?: number;      // Sensitivity (higher = less sensitive)
  debounceTime?: number;  // Minimum time between claps (ms)
  windowTime?: number;    // Maximum time for the second clap (ms)
  onDoubleClap: () => void;
}

export function startClapDetection(options: ClapDetectionOptions): { stop: () => void } {
  const {
    threshold = 40,
    debounceTime = 150,
    windowTime = 1000,
    onDoubleClap
  } = options;

  let audioContext: AudioContext | null = null;
  let analyser: AnalyserNode | null = null;
  let microphone: MediaStreamAudioSourceNode | null = null;
  let stream: MediaStream | null = null;
  let animationFrameId: number | null = null;

  let lastClapTime = 0;
  let clapCount = 0;
  let previousVolume = 0;

  async function init() {
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
      audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Handle the "User Gesture" requirement
      if (audioContext.state === 'suspended') {
        const resume = async () => {
          if (audioContext?.state === 'suspended') {
            await audioContext.resume();
          }
          window.removeEventListener('click', resume);
        };
        window.addEventListener('click', resume);
      }

      analyser = audioContext.createAnalyser();
      microphone = audioContext.createMediaStreamSource(stream);

      analyser.fftSize = 256;
      microphone.connect(analyser);

      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      function detect() {
        if (!analyser) return;

        analyser.getByteFrequencyData(dataArray);
        
        // Calculate average volume (RMS-like)
        let sum = 0;
        for (let i = 0; i < bufferLength; i++) {
          sum += dataArray[i];
        }
        const currentVolume = sum / bufferLength;

        // Detect "spike" - sharp increase in volume
        const delta = currentVolume - previousVolume;
        const now = Date.now();

        if (delta > threshold && currentVolume > 20 && (now - lastClapTime) > debounceTime) {
          // Clap detected!
          if (now - lastClapTime < windowTime) {
            clapCount++;
          } else {
            clapCount = 1;
          }

          lastClapTime = now;

          if (clapCount === 2) {
            onDoubleClap();
            clapCount = 0; // Reset
          }
        }

        previousVolume = currentVolume;
        animationFrameId = requestAnimationFrame(detect);
      }

      detect();
    } catch (err) {
      console.error('Clap detection error:', err);
    }
  }

  init();

  return {
    stop: () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (stream) stream.getTracks().forEach(track => track.stop());
      if (audioContext) audioContext.close();
    }
  };
}
