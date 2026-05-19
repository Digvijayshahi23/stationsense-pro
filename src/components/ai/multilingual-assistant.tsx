'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, X, MessageSquare, Send, Sparkles, Terminal, Brain, ChevronRight, Zap } from 'lucide-react';
import { startContinuousRecognition, speakText, SUPPORTED_LANGUAGES, LanguageCode } from '@/lib/voice-engine';
import { useLocale } from 'next-intl';
import Image from 'next/image';

// Widgets
import { StationWidget } from './widgets/StationWidget';
import { TrainStatusWidget } from './widgets/TrainStatusWidget';
import { FacilityWidget } from './widgets/FacilityWidget';
import { NearbyWidget } from './widgets/NearbyWidget';
import { PNRWidget } from './widgets/PNRWidget';
import { MapWidget } from './widgets/MapWidget';

interface ChatMessage {
  id: string;
  type: 'user' | 'bot';
  content: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  response?: any; // Structured AI Response
  timestamp: Date;
}

export function MultilingualAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [selectedLang, setSelectedLang] = useState<LanguageCode>('en-IN');
  const locale = useLocale();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isThinking]);

  useEffect(() => {
    const langMap: Record<string, LanguageCode> = {
      en: 'en-IN', hi: 'hi-IN', bn: 'bn-IN', ta: 'ta-IN', te: 'te-IN', mr: 'mr-IN', gu: 'gu-IN', pa: 'pa-IN', ml: 'ml-IN', kn: 'kn-IN', ur: 'ur-IN'
    };
    setSelectedLang(langMap[locale] || 'en-IN');
  }, [locale]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      recognitionRef.current = startContinuousRecognition(
        selectedLang,
        (text) => setInputText(text),
        (text) => {
          handleUserQuery(text);
          setIsListening(false);
        },
        () => setIsListening(true),
        () => setIsListening(false),
        (err) => {
          console.error(err);
          setIsListening(false);
        }
      );
    }
  };

  const handleUserQuery = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      type: 'user',
      content: text,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsThinking(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: text, locale })
      });
      const response = await res.json();

      const botMsg: ChatMessage = {
        id: crypto.randomUUID(),
        type: 'bot',
        content: response.text,
        response: response,
        timestamp: new Date()
      };

      setTimeout(() => {
        setIsThinking(false);
        setMessages(prev => [...prev, botMsg]);
        speakText(response.text, selectedLang);
      }, 1000);
    } catch (error) {
      setIsThinking(false);
      console.error(error);
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderWidget = (response: any) => {
    switch (response.intent) {
      case 'STATION_INFO':
        return <StationWidget station={response.data.station} crowd={response.data.crowd} />;
      case 'LIVE_STATUS':
        return <TrainStatusWidget trains={response.data.trains} stationName={response.data.station.name} />;
      case 'FACILITY':
        return <FacilityWidget station={response.data.station} />;
      case 'NEARBY':
        return <NearbyWidget hotels={response.data.hotels} stationCode={response.data.station.code} />;
      case 'PNR_STATUS':
        return <PNRWidget status={response.data} />;
      case 'MAP':
        return <MapWidget lat={response.data.station.lat} lng={response.data.station.lng} name={response.data.station.name} />;
      default:
        return null;
    }
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-8 z-[60] bg-stone-950 p-1.5 rounded-3xl shadow-2xl shadow-primary/30 text-white flex items-center gap-3 border border-white/10 backdrop-blur-md"
      >
        <div className="relative w-12 h-12 bg-white rounded-2xl overflow-hidden shadow-lg border border-white/50">
          <Image src="/images/sensei-panda.png" alt="Sensei" fill className="object-contain p-1" />
          <div className="absolute -top-1 -right-1 h-3 w-3 bg-green-400 rounded-full border-2 border-white animate-pulse" />
        </div>
        <span className="font-black text-sm pr-4 hidden md:block">Sensei AI</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-[70] w-[95vw] sm:w-[500px] h-[80vh] max-h-[800px] bg-stone-950/98 backdrop-blur-3xl rounded-[32px] sm:rounded-[40px] shadow-3xl border border-white/10 overflow-hidden flex flex-col"
          >
            <div className="p-8 bg-gradient-to-b from-primary/10 to-transparent border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 bg-white rounded-2xl overflow-hidden border-2 border-primary/30 shadow-xl shadow-primary/20">
                  <Image src="/images/sensei-panda.png" alt="Sensei" fill className="object-contain p-1.5" />
                </div>
                <div>
                  <h2 className="text-white font-black text-xl tracking-tight leading-none mb-1">Sensei Intelligence</h2>
                  <div className="flex items-center gap-1.5">
                    <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-[10px] text-green-500 uppercase tracking-[0.2em] font-black">Core Network Active</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-all text-stone-400 hover:text-white border border-white/10">
                <X className="h-6 w-6" />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 p-6 overflow-y-auto space-y-8 scroll-smooth scrollbar-hide">
              {messages.length === 0 && !isThinking && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="relative w-48 h-48 mb-8">
                    <div className="absolute inset-0 bg-primary/20 blur-[60px] rounded-full" />
                    <Image src="/images/sensei-panda.png" alt="Sensei" fill className="object-contain" />
                  </div>
                  <h3 className="text-3xl font-black text-white mb-3 tracking-tighter">Namaste! I&apos;m Sensei.</h3>
                  <p className="text-stone-400 text-lg font-medium px-8 leading-relaxed">
                    India&apos;s most advanced railway AI concierge. How can I facilitate your journey?
                  </p>

                  <div className="mt-10 grid grid-cols-1 gap-3 w-full px-4">
                    {['Delhi station facilities', 'Check PNR 1234567890', 'Mumbai live status'].map((suggestion) => (
                      <button
                        key={suggestion}
                        onClick={() => handleUserQuery(suggestion)}
                        className="bg-white/5 hover:bg-white/10 border border-white/10 p-4 rounded-2xl text-stone-300 text-sm font-bold flex justify-between items-center group transition-all"
                      >
                        {suggestion}
                        <ChevronRight className="h-4 w-4 text-primary group-hover:translate-x-1 transition-transform" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {messages.map((msg) => (
                <div key={msg.id} className={`flex flex-col ${msg.type === 'user' ? 'items-end' : 'items-start'} gap-3`}>
                  <div className={`px-6 py-4 rounded-[28px] text-sm font-bold max-w-[85%] shadow-2xl ${msg.type === 'user'
                      ? 'bg-primary text-white rounded-tr-none'
                      : 'bg-white/10 text-stone-200 rounded-tl-none border border-white/10'
                    }`}>
                    {msg.content}
                  </div>
                  {msg.response && (
                    <div className="w-full mt-2">
                      {renderWidget(msg.response)}
                      {msg.response.suggestions && (
                        <div className="flex flex-wrap gap-2 mt-4">
                          {msg.response.suggestions.map((s: string, i: number) => (
                            <button
                              key={i}
                              onClick={() => handleUserQuery(s)}
                              className="text-[10px] font-black uppercase tracking-widest bg-white/5 hover:bg-primary/20 text-stone-400 hover:text-primary px-4 py-2 rounded-full border border-white/10 transition-all"
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {isThinking && (
                <div className="flex justify-start items-center gap-3">
                  <div className="bg-white/5 backdrop-blur-xl rounded-[28px] rounded-tl-none px-6 py-5 border border-white/10 shadow-2xl">
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => { e.preventDefault(); handleUserQuery(inputText); }}
              className="p-8 bg-stone-900/95 backdrop-blur-3xl border-t border-white/10"
            >
              <div className="flex items-center gap-4 bg-white/5 rounded-[32px] p-2.5 border border-white/10 focus-within:border-primary/50 transition-all shadow-2xl">
                <select
                  value={selectedLang}
                  onChange={(e) => setSelectedLang(e.target.value as LanguageCode)}
                  className="bg-transparent text-[10px] font-black uppercase text-stone-500 border-0 focus:ring-0 ml-4 cursor-pointer"
                >
                  {SUPPORTED_LANGUAGES.map(lang => (
                    <option key={lang.code} value={lang.code} className="bg-stone-900">{lang.label.split(' ')[0]}</option>
                  ))}
                </select>
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Query Sensei Intelligence..."
                  className="flex-1 bg-transparent border-0 focus:ring-0 text-base font-bold text-white placeholder:text-stone-600 px-4"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleListening}
                    className={`p-4 rounded-2xl transition-all ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-stone-800 text-stone-400 hover:text-white'}`}
                  >
                    <Mic className="h-6 w-6" />
                  </button>
                  <button
                    type="submit"
                    className="p-4 rounded-2xl bg-primary text-white hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/30"
                  >
                    <Send className="h-6 w-6" />
                  </button>
                </div>
              </div>
              <p className="mt-4 text-[10px] text-stone-600 font-black uppercase tracking-[0.3em] text-center">
                Encrypted & Verified Railway Intelligence
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
