// Voice engine using Web Speech API with Continuous Listening & Intent Routing
export const SUPPORTED_LANGUAGES = [
  { code: 'en-IN', name: 'English', label: 'EN' },
  { code: 'hi-IN', name: 'Hindi', label: 'हि' },
  { code: 'bn-IN', name: 'Bengali', label: 'বা' },
  { code: 'ta-IN', name: 'Tamil', label: 'த' },
  { code: 'te-IN', name: 'Telugu', label: 'తె' },
  { code: 'mr-IN', name: 'Marathi', label: 'म' },
  { code: 'gu-IN', name: 'Gujarati', label: 'ગુ' },
  { code: 'pa-IN', name: 'Punjabi', label: 'ਪੰ' },
  { code: 'ml-IN', name: 'Malayalam', label: 'മല' },
  { code: 'kn-IN', name: 'Kannada', label: 'ಕನ್ನಡ' },
  { code: 'ur-IN', name: 'Urdu', label: 'اردو' },
] as const;

export type LanguageCode = (typeof SUPPORTED_LANGUAGES)[number]['code'];

export type Intent =
  | { type: 'NAVIGATE'; path: string }
  | { type: 'WAKE_WORD' }
  | { type: 'UNKNOWN'; query: string };

/**
 * Parses raw voice transcripts and instantly maps them to navigation/action intents.
 */
function parseIntent(transcript: string): Intent {
  const lower = transcript.toLowerCase();

  // 1. Wake Words
  if (/(hey|hello) sense|sense ai|sensei|rail assistant/.test(lower)) {
    return { type: 'WAKE_WORD' };
  }

  // 2. Navigation Routing
  if (lower.includes('maps') || lower.includes('map')) return { type: 'NAVIGATE', path: '/station/ndls?tab=maps' };
  if (lower.includes('hubs') || lower.includes('top stations')) return { type: 'NAVIGATE', path: '/hubs' };
  if (lower.includes('live') || lower.includes('pnr') || lower.includes('delay')) return { type: 'NAVIGATE', path: '/live' };
  if (lower.includes('wheelchair') || lower.includes('accessibility')) return { type: 'NAVIGATE', path: '/accessibility' };
  if (lower.includes('hotel') || lower.includes('stay') || lower.includes('retiring')) return { type: 'NAVIGATE', path: '/station/ndls' }; // Assuming default to NDLS for demo, usually we'd extract the station name

  // Specific station interception (Basic NLP fallback for demo)
  if (lower.includes('new delhi')) return { type: 'NAVIGATE', path: '/station/ndls' };
  if (lower.includes('bangalore') || lower.includes('bengaluru')) return { type: 'NAVIGATE', path: '/station/sbc' };

  return { type: 'UNKNOWN', query: transcript };
}

export function startContinuousRecognition(
  language: LanguageCode = 'en-IN',
  onInterimResult: (transcript: string) => void,
  onFinalResult: (transcript: string, intent: Intent) => void,
  onStart: () => void,
  onEnd: () => void,
  onError: (error: string) => void
): { stop: () => void; isActive: () => boolean } | null {
  if (typeof window === 'undefined') return null;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  if (!SpeechRecognition) {
    onError('Speech recognition is not supported in this browser.');
    return null;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = language;
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  let active = false;

  recognition.onstart = () => {
    active = true;
    onStart();
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  recognition.onresult = (event: any) => {
    let interimTranscript = '';
    let finalTranscript = '';

    for (let i = event.resultIndex; i < event.results.length; ++i) {
      if (event.results[i].isFinal) {
        finalTranscript += event.results[i][0].transcript;
      } else {
        interimTranscript += event.results[i][0].transcript;
      }
    }

    if (interimTranscript) onInterimResult(interimTranscript);

    if (finalTranscript) {
      const intent = parseIntent(finalTranscript);
      onFinalResult(finalTranscript.trim(), intent);
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  recognition.onerror = (event: any) => {
    onError(event.error || 'Unknown error');
    active = false;
  };

  recognition.onend = () => {
    active = false;
    onEnd();
    // In a true continuous setup, we would auto-restart here if `continuousListening` state is true.
    // However, to prevent infinite loops on error, we handle restarts via the React component state.
  };

  try {
    recognition.start();
  } catch (e) {
    console.error('[Voice Engine] Start error:', e);
  }

  return {
    stop: () => {
      active = false;
      try { recognition.stop(); } catch (e) { }
    },
    isActive: () => active
  };
}

export function speakText(
  text: string,
  language: LanguageCode = 'en-IN',
  speed: number = 1.0,
  onEnd?: () => void
): { stop: () => void } | null {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null;

  // Clean text
  const cleanText = text
    .replace(/[*#_~`]/g, '')
    .replace(/\[.*?\]\(.*?\)/g, '')
    .replace(/[🔌⚡🚻🍽️🧳🛋️🏨♿👷🚗🆘👥📶🏥📦🚆📞📍⚠️✅❌]/g, '')
    .replace(/\n+/g, '. ')
    .trim();

  window.speechSynthesis.cancel(); // Interrupt current speech

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = language;
  utterance.rate = speed;
  utterance.pitch = 1.0;

  if (onEnd) utterance.onend = onEnd;

  const voices = window.speechSynthesis.getVoices();
  const matchingVoice = voices.find(v => v.lang === language) || voices.find(v => v.lang.startsWith(language.split('-')[0]));
  if (matchingVoice) utterance.voice = matchingVoice;

  window.speechSynthesis.speak(utterance);

  return {
    stop: () => window.speechSynthesis.cancel()
  };
}
