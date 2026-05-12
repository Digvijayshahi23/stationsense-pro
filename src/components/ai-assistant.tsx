'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Mic, Send, Sparkles, Loader2, StopCircle, Settings2 } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from '@/i18n/routing';
import { useStationSenseStore, type ChatMessage } from '@/lib/store';
import { startContinuousRecognition, speakText, type LanguageCode, type Intent, SUPPORTED_LANGUAGES } from '@/lib/voice-engine';
import { startClapDetection } from '@/lib/audio-triggers';
import ReactMarkdown from 'react-markdown';

export function AIAssistant() {
  const router = useRouter();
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
      {/* Floating Panda Button / Continuous Listening UI */}
      <AnimatePresence>
        {!isAssistantOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1, rotate: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setAssistantOpen(true);
              if (voiceConfig.continuousListening) speakResponse("How can I help?", true);
            }}
            className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full flex items-center justify-center animate-float group overflow-visible transition-all duration-300 ${isListening ? 'shadow-[0_0_30px_rgba(34,197,94,0.6)]' : 'shadow-[0_0_20px_rgba(0,0,0,0.2)] dark:shadow-[0_0_20px_rgba(255,255,255,0.1)]'
              }`}
            aria-label="Open AI Assistant"
          >
            {/* Soft Glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 opacity-80 blur-md group-hover:opacity-100 transition-opacity" />

            {/* Listening Pulse */}
            {isListening && (
              <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-50" />
            )}

            {/* Clap Listening Indicator */}
            {voiceConfig.accessibilityVoiceMode && !isListening && (
              <div className="absolute inset-0 rounded-full bg-amber-400 animate-pulse opacity-30" />
            )}

            {/* Panda Avatar */}
            <div className={`relative z-10 w-full h-full rounded-full border-2 border-white/20 overflow-hidden bg-stone-900 ${isSpeaking ? 'animate-[bounce_0.5s_infinite]' : ''
              }`}>
              <Image
                src="/panda-mascot.png"
                alt="AI Assistant"
                fill
                className={`object-cover transition-transform duration-300 group-hover:scale-110 ${isSpeaking ? 'scale-105' : ''
                  }`}
              />
            </div>

            {/* Notification spark */}
            {voiceConfig.continuousListening && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full border-2 border-[#fdfbf7] dark:border-[#0c0a09] flex items-center justify-center z-20 shadow-lg" title="Continuous Voice Active">
                <Mic className="h-2.5 w-2.5 text-white animate-pulse" />
              </span>
            )}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Main Chat Panel */}
      <AnimatePresence>
        {isAssistantOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 w-[90vw] sm:w-[400px] h-[600px] max-h-[85vh] bg-white/90 dark:bg-stone-950/90 backdrop-blur-xl rounded-3xl shadow-2xl shadow-stone-900/20 dark:shadow-black/40 border border-stone-200/50 dark:border-stone-800/50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-stone-200/50 dark:border-stone-800/50 flex items-center justify-between bg-gradient-to-r from-green-500/10 to-emerald-500/10">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full border-2 border-green-500 overflow-hidden bg-stone-900">
                  <Image src="/panda-mascot.png" alt="Sense AI" fill className={`object-cover ${isSpeaking ? 'scale-110 animate-pulse' : ''}`} />
                </div>
                <div>
                  <h3 className="font-bold text-stone-900 dark:text-white flex items-center gap-1">
                    SENSE AI <Sparkles className="h-3 w-3 text-amber-500" />
                  </h3>
                  <p className="text-[10px] font-medium text-stone-500 uppercase tracking-wider">
                    {isSpeaking ? 'Speaking...' : isListening ? 'Listening...' : 'Online'}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setVoiceConfig({ accessibilityVoiceMode: !voiceConfig.accessibilityVoiceMode })} 
                  className={`p-2 rounded-full transition-colors ${voiceConfig.accessibilityVoiceMode ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30' : 'bg-stone-100 text-stone-500 dark:bg-stone-800'}`} 
                  title="Clap to Open (Beta)"
                >
                  <Sparkles className="h-4 w-4" />
                </button>
                <button onClick={() => setVoiceConfig({ continuousListening: !voiceConfig.continuousListening })} className={`p-2 rounded-full transition-colors ${voiceConfig.continuousListening ? 'bg-green-100 text-green-600 dark:bg-green-900/30' : 'bg-stone-100 text-stone-500 dark:bg-stone-800'}`} title="Continuous Voice">
                  <Mic className="h-4 w-4" />
                </button>
                <button onClick={() => setAssistantOpen(false)} className="p-2 bg-stone-100 dark:bg-stone-800 text-stone-500 rounded-full hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {chatHistory.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center px-4 opacity-60">
                  <MessageSquare className="h-10 w-10 text-stone-400 mb-3" />
                  <p className="text-sm font-medium text-stone-600 dark:text-stone-300">Say &quot;Hey Sense&quot; or tap the microphone to start.</p>
                </div>
              )}
              {chatHistory.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl p-3 text-sm shadow-sm ${msg.role === 'user'
                    ? 'bg-green-600 text-white rounded-tr-sm'
                    : 'bg-white dark:bg-stone-900 text-stone-800 dark:text-stone-200 border border-stone-100 dark:border-stone-800 rounded-tl-sm'
                    }`}>
                    {msg.role === 'assistant' ? (
                      <div className="prose prose-sm dark:prose-invert prose-p:leading-relaxed prose-pre:bg-stone-100 dark:prose-pre:bg-stone-800">
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>
                    ) : (
                      msg.content
                    )}
                  </div>
                </div>
              ))}

              {/* Interim Text & Loaders */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 rounded-2xl rounded-tl-sm p-3 shadow-sm">
                    <Loader2 className="h-4 w-4 text-green-500 animate-spin" />
                  </div>
                </div>
              )}
              {interimText && (
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-tr-sm p-3 text-sm shadow-sm bg-green-600/50 text-white italic animate-pulse">
                    {interimText}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Realtime Waveform Visualization */}
            {(isListening || isSpeaking) && (
              <div className="px-4 py-2 flex justify-center items-center gap-1 h-8">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: isSpeaking ? [4, 16, 4] : [4, 8, 4] }}
                    transition={{ repeat: Infinity, duration: 0.5 + i * 0.1, ease: 'easeInOut' }}
                    className={`w-1 rounded-full ${isSpeaking ? 'bg-amber-500' : 'bg-green-500'}`}
                  />
                ))}
              </div>
            )}

            {/* Input Area */}
            <div className="p-3 border-t border-stone-200/50 dark:border-stone-800/50 bg-stone-50/50 dark:bg-stone-950/50">
              <form
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="flex items-center gap-2"
              >
                <button
                  type="button"
                  onClick={isListening ? stopListening : startListening}
                  className={`p-3 rounded-xl transition-all shadow-sm ${isListening
                    ? 'bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30'
                    : 'bg-white dark:bg-stone-900 text-stone-500 hover:text-green-600 border border-stone-200 dark:border-stone-800'
                    }`}
                >
                  {isListening ? <StopCircle className="h-5 w-5 animate-pulse" /> : <Mic className="h-5 w-5" />}
                </button>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask StationSense..."
                  className="flex-1 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 text-stone-900 dark:text-white"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="p-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl disabled:opacity-50 transition-opacity shadow-sm shadow-green-500/20"
                >
                  <Send className="h-5 w-5" />
                </button>
              </form>

              <div className="flex justify-between items-center mt-2 px-1">
                <select
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value)}
                  className="text-[10px] bg-transparent text-stone-500 font-medium outline-none cursor-pointer"
                >
                  {SUPPORTED_LANGUAGES.map(lang => (
                    <option key={lang.code} value={lang.code}>{lang.name}</option>
                  ))}
                </select>
                {isSpeaking && (
                  <button onClick={stopSpeaking} className="text-[10px] text-red-500 font-bold uppercase tracking-wider flex items-center gap-1 hover:underline">
                    <StopCircle className="h-3 w-3" /> Stop Voice
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
