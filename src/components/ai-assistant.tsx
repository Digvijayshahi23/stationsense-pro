'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Mic, Send, Sparkles, Loader2, StopCircle, Settings2, Brain } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from '@/i18n/routing';
import { useStationSenseStore, type ChatMessage } from '@/lib/store';
import { startContinuousRecognition, speakText, type LanguageCode, type Intent, SUPPORTED_LANGUAGES } from '@/lib/voice-engine';
import { startClapDetection } from '@/lib/audio-triggers';
import ReactMarkdown from 'react-markdown';
import { useLocale, useTranslations } from 'next-intl';

export function AIAssistant() {
  const router = useRouter();
  const locale = useLocale();
  const tAI = useTranslations('AI');
  const {
    isAssistantOpen,
    setAssistantOpen,
    chatHistory,
    addChatMessage,
    preferredLanguage,
    setPreferredLanguage,
    currentStationCode,
    voiceConfig,
    setVoiceConfig
  } = useStationSenseStore();

  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [interimText, setInterimText] = useState('');

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const voiceControlRef = useRef<{ stop: () => void; isActive: () => boolean } | null>(null);
  const synthControlRef = useRef<{ stop: () => void } | null>(null);
  const clapControlRef = useRef<{ stop: () => void } | null>(null);

  // Sync store preferredLanguage with current route locale if applicable
  useEffect(() => {
    if (locale) {
      setPreferredLanguage(locale);
    }
  }, [locale, setPreferredLanguage]);

  // Auto-scroll chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, interimText]);

  // Continuous Listening Hook
  useEffect(() => {
    if (voiceConfig.continuousListening && !isListening) {
      startListening();
    } else if (!voiceConfig.continuousListening && isListening && !isAssistantOpen) {
      stopListening();
    }
  }, [voiceConfig.continuousListening]);

  // Clap Detection Hook
  useEffect(() => {
    if (voiceConfig.accessibilityVoiceMode && !isAssistantOpen) {
      clapControlRef.current = startClapDetection({
        onDoubleClap: () => {
          setAssistantOpen(true);
          speakResponse("I'm here! How can I help?", true);
        }
      });
    } else {
      if (clapControlRef.current) {
        clapControlRef.current.stop();
        clapControlRef.current = null;
      }
    }

    return () => {
      if (clapControlRef.current) {
        clapControlRef.current.stop();
      }
    };
  }, [voiceConfig.accessibilityVoiceMode, isAssistantOpen]);

  const stopSpeaking = () => {
    if (synthControlRef.current) {
      synthControlRef.current.stop();
      synthControlRef.current = null;
    }
    setIsSpeaking(false);
  };

  const handleIntent = (intent: Intent, transcript: string) => {
    if (intent.type === 'WAKE_WORD') {
      setAssistantOpen(true);
      speakResponse('I am listening.', true);
      return true;
    }
    if (intent.type === 'NAVIGATE') {
      setAssistantOpen(false);
      speakResponse(`Navigating to ${transcript}`, true);
      router.push(intent.path);
      return true;
    }
    return false;
  };

  const startListening = () => {
    stopSpeaking();
    setInterimText('');

    voiceControlRef.current = startContinuousRecognition(
      preferredLanguage as LanguageCode,
      (interim) => {
        setInterimText(interim);
      },
      (finalTranscript, intent) => {
        setInterimText('');
        // Intercept Intents immediately
        const intercepted = handleIntent(intent, finalTranscript);
        if (!intercepted) {
          // If not an intent, treat as normal chat
          if (isAssistantOpen) {
            handleSend(finalTranscript);
          }
        }
      },
      () => setIsListening(true),
      () => {
        setIsListening(false);
        // Auto-restart if continuous mode is enabled
        if (voiceConfig.continuousListening) {
          setTimeout(startListening, 500); // slight delay to prevent crash loop
        }
      },
      (err) => {
        // Handle specific voice errors gracefully without triggering dev overlays
        if (err === 'not-allowed') {
          setInterimText('Microphone access denied. Please enable permissions in your browser settings.');
        } else if (err === 'no-speech') {
          // Ignore no-speech errors to avoid annoying the user
          setInterimText('');
        } else {
          setInterimText('Voice assistant error. Please try again.');
        }
        setIsListening(false);
      }
    );
  };

  const stopListening = () => {
    if (voiceControlRef.current) {
      voiceControlRef.current.stop();
      voiceControlRef.current = null;
    }
    setIsListening(false);
    setInterimText('');
  };

  const speakResponse = (text: string, forceStart = false) => {
    // Only speak if panel is open or forced (like wake word response)
    if (!isAssistantOpen && !forceStart && !voiceConfig.continuousListening) return;

    setIsSpeaking(true);
    synthControlRef.current = speakText(
      text,
      preferredLanguage as LanguageCode,
      voiceConfig.speechRate,
      () => setIsSpeaking(false)
    );
  };

  const handleSend = async (overrideText?: string) => {
    const text = overrideText || input;
    if (!text.trim()) return;

    if (!overrideText) setInput('');
    stopListening();
    stopSpeaking();

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };
    addChatMessage(userMessage);
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: text,
          stationCode: currentStationCode,
          language: preferredLanguage
        }),
      });

      if (!res.ok) throw new Error('API Error');
      const data = await res.json();

      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.text,
        timestamp: Date.now(),
      };

      addChatMessage(aiMessage);
      speakResponse(data.text);

    } catch (error) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I am having trouble connecting to the network right now.',
        timestamp: Date.now(),
      };
      addChatMessage(errorMessage);
    } finally {
      setIsLoading(false);
      if (voiceConfig.continuousListening) startListening();
    }
  };

  return (
    <>
      {/* Floating Panda Button with breathing, blinking and hover glow */}
      <AnimatePresence>
        {!isAssistantOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: [1, 1.05, 1],
              opacity: 1
            }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{
              scale: {
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut'
              }
            }}
            whileHover={{ 
              scale: 1.1, 
              rotate: -5,
              boxShadow: "0 0 25px rgba(16,185,129,0.5)"
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setAssistantOpen(true);
              if (voiceConfig.continuousListening) speakResponse("How can I help?", true);
            }}
            className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full flex items-center justify-center group overflow-visible transition-all duration-300 border-2 border-emerald-500/20 bg-stone-950/80 backdrop-blur-md shadow-2xl`}
            aria-label="Open AI Assistant"
          >
            {/* Emerald breathing pulse indicator */}
            <div className="absolute inset-0 rounded-full bg-emerald-500/10 blur-sm group-hover:bg-emerald-500/20 transition-all" />

            {/* Listening / Speaking ping */}
            {(isListening || isSpeaking) && (
              <div className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-30" />
            )}

            {/* Compact circular panda avatar */}
            <div className="relative z-10 w-full h-full rounded-full overflow-hidden flex items-center justify-center p-1.5">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-white/5 flex items-center justify-center">
                <Image
                  src="/panda-mascot.png"
                  alt="Sensei AI"
                  fill
                  className="object-contain p-1"
                />
              </div>
              
              {/* Blinking Status light */}
              <div className="absolute top-1 right-1 h-3.5 w-3.5 bg-emerald-500 rounded-full border-2 border-stone-950 shadow-lg shadow-emerald-500/50 flex items-center justify-center">
                <div className="h-1 w-1 bg-white rounded-full animate-pulse" />
              </div>
            </div>

            {/* Continuous voice active tooltip icon */}
            {voiceConfig.continuousListening && (
              <span className="absolute -top-1 -left-1 w-5 h-5 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full border-2 border-stone-950 flex items-center justify-center z-20 shadow-lg" title="Continuous Voice Active">
                <Mic className="h-2.5 w-2.5 text-white animate-pulse" />
              </span>
            )}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Modern Compact Opened Glassmorphism Chat Panel */}
      <AnimatePresence>
        {isAssistantOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-6 right-6 z-50 w-[92vw] sm:w-[400px] h-[600px] max-h-[85vh] bg-stone-950/90 backdrop-blur-2xl rounded-2xl shadow-3xl shadow-black/50 border border-emerald-500/20 flex flex-col overflow-hidden"
          >
            {/* Compact Header */}
            <div className="p-4 border-b border-emerald-500/10 flex items-center justify-between bg-gradient-to-r from-emerald-500/5 to-transparent">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-xl bg-stone-900 border border-emerald-500/20 overflow-hidden flex items-center justify-center">
                  <Image src="/panda-mascot.png" alt="Sensei AI" fill className="object-contain p-0.5" />
                </div>
                <div>
                  <h3 className="font-heading font-black text-sm text-white tracking-tight flex items-center gap-1.5">
                    SENSEI AI <Sparkles className="h-3 w-3 text-emerald-400 drop-shadow-[0_0_6px_rgba(52,211,153,0.4)]" />
                  </h3>
                  <div className="flex items-center gap-1">
                    <div className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">
                      {isSpeaking ? 'Speaking' : isListening ? 'Listening' : 'Core Active'}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setVoiceConfig({ accessibilityVoiceMode: !voiceConfig.accessibilityVoiceMode })}
                  className={`p-2 rounded-xl transition-all border border-emerald-500/10 hover:border-emerald-500/30 ${voiceConfig.accessibilityVoiceMode ? 'bg-emerald-500/10 text-emerald-400' : 'bg-stone-900 text-stone-500'}`}
                  title="Clap to Open (Beta)"
                >
                  <Sparkles className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => setVoiceConfig({ continuousListening: !voiceConfig.continuousListening })} 
                  className={`p-2 rounded-xl transition-all border border-emerald-500/10 hover:border-emerald-500/30 ${voiceConfig.continuousListening ? 'bg-emerald-500/10 text-emerald-400 animate-pulse' : 'bg-stone-900 text-stone-500'}`} 
                  title="Continuous Voice"
                >
                  <Mic className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => setAssistantOpen(false)} 
                  className="p-2 bg-stone-900 border border-white/5 hover:border-emerald-500/20 text-stone-400 hover:text-white rounded-xl transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Chat Area - Clean, Empty initial state, zero fake/static messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
              {chatHistory.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center px-6">
                  {/* Small circular panda avatar inside initial state */}
                  <motion.div 
                    animate={{ scale: [1, 1.03, 1] }}
                    transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                    className="relative w-16 h-16 mb-4 rounded-full bg-stone-900 border border-emerald-500/20 shadow-xl shadow-emerald-500/10 p-2 flex items-center justify-center"
                  >
                    <Image src="/panda-mascot.png" alt="Sensei AI" fill className="object-contain p-1" />
                    <div className="absolute inset-0 rounded-full border border-emerald-500/20 animate-ping opacity-25" style={{ animationDuration: '4s' }} />
                  </motion.div>
                  <p className="text-stone-200 text-base font-bold mb-2 tracking-tight">
                    {tAI('welcome')}
                  </p>
                </div>
              )}
              
              {/* Actual Chat History Bubbles */}
              {chatHistory.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-xl font-medium ${msg.role === 'user'
                    ? 'bg-emerald-600 text-white rounded-tr-none'
                    : 'bg-stone-900/90 text-stone-200 border border-emerald-500/10 rounded-tl-none'
                    }`}>
                    {msg.role === 'assistant' ? (
                      <div className="prose prose-sm dark:prose-invert prose-p:leading-relaxed prose-pre:bg-stone-800">
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>
                    ) : (
                      msg.content
                    )}
                  </div>
                </div>
              ))}

              {/* Streaming Indicator & Interim speech transcript */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-stone-900/90 border border-emerald-500/10 rounded-2xl rounded-tl-none px-4 py-3.5 shadow-xl">
                    <Loader2 className="h-4 w-4 text-emerald-400 animate-spin" />
                  </div>
                </div>
              )}
              {interimText && (
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-tr-none px-4 py-3 text-sm shadow-xl bg-emerald-600/50 text-white italic animate-pulse">
                    {interimText}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Dynamic Waveform Visualizer */}
            {(isListening || isSpeaking) && (
              <div className="px-4 py-2 flex justify-center items-center gap-1.5 h-8 bg-emerald-500/5 border-t border-emerald-500/5">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: isSpeaking ? [4, 18, 4] : [4, 10, 4] }}
                    transition={{ repeat: Infinity, duration: 0.4 + i * 0.1, ease: 'easeInOut' }}
                    className={`w-1 rounded-full ${isSpeaking ? 'bg-emerald-400' : 'bg-emerald-500'}`}
                  />
                ))}
              </div>
            )}

            {/* Input Area */}
            <div className="p-3 border-t border-emerald-500/10 bg-stone-950/80 backdrop-blur-2xl">
              <form
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="flex items-center gap-2 bg-stone-900 border border-emerald-500/10 rounded-xl p-1 focus-within:border-emerald-500/30 transition-all shadow-inner"
              >
                <button
                  type="button"
                  onClick={isListening ? stopListening : startListening}
                  className={`p-3 rounded-lg transition-all ${isListening
                    ? 'bg-red-500/20 text-red-400 animate-pulse'
                    : 'bg-transparent text-stone-400 hover:text-white'
                    }`}
                >
                  {isListening ? <StopCircle className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                </button>
                
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={tAI('placeholder')}
                  className="flex-1 bg-transparent border-0 focus:ring-0 text-sm py-2 text-white placeholder:text-stone-500 focus:outline-none"
                />
                
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="p-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg disabled:opacity-40 transition-all shadow-md shadow-emerald-600/20"
                >
                  <Send className="h-5 w-5" />
                </button>
              </form>

              {/* Tooltip settings footer */}
              <div className="flex justify-between items-center mt-2.5 px-1.5">
                <select
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value)}
                  className="text-[9px] uppercase font-black tracking-widest bg-transparent text-stone-500 border-none outline-none cursor-pointer focus:ring-0"
                >
                  {SUPPORTED_LANGUAGES.map(lang => (
                    <option key={lang.code} value={lang.code} className="bg-stone-900 text-stone-300">{lang.name}</option>
                  ))}
                </select>
                {isSpeaking && (
                  <button onClick={stopSpeaking} className="text-[9px] text-red-400 font-black uppercase tracking-wider flex items-center gap-1.5 hover:underline">
                    <StopCircle className="h-3 w-3" /> {tAI('stopVoice')}
                  </button>
                )}
                <span className="text-[9px] text-stone-600 font-black uppercase tracking-widest">
                  {tAI('encrypted')}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
