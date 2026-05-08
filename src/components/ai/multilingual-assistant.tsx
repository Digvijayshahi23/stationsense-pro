'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, X, MessageSquare, Volume2, Globe, Sparkles, Send, Brain } from 'lucide-react';
import { startContinuousRecognition, speakText, SUPPORTED_LANGUAGES, LanguageCode } from '@/lib/voice-engine';
import { useTranslations, useLocale } from 'next-intl';

export function MultilingualAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [selectedLang, setSelectedLang] = useState<LanguageCode>('en-IN');
  const locale = useLocale();
  const recognitionRef = useRef<any>(null);
  const t = useTranslations('Home');

  useEffect(() => {
    // Map current locale to voice engine language
    const langMap: Record<string, LanguageCode> = {
      en: 'en-IN',
      hi: 'hi-IN',
      bn: 'bn-IN',
      ta: 'ta-IN',
      te: 'te-IN',
      mr: 'mr-IN',
      gu: 'gu-IN',
      pa: 'pa-IN',
      ml: 'ml-IN',
      kn: 'kn-IN',
      ur: 'ur-IN'
    };
    setSelectedLang(langMap[locale] || 'en-IN');
  }, [locale]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      setTranscript('');
      setResponse('');
      recognitionRef.current = startContinuousRecognition(
        selectedLang,
        (text) => setTranscript(text),
        (text, intent) => {
          setTranscript(text);
          handleVoiceResponse(text, intent);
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

  const handleVoiceResponse = async (text: string, intent: any) => {
    setResponse('Thinking...');
    
    // Simulate AI response logic (In production, this calls a multilingual LLM)
    setTimeout(() => {
      let reply = '';
      if (text.toLowerCase().includes('charging')) {
        reply = selectedLang.startsWith('hi') 
          ? 'प्लेटफॉर्म 1 और 16 पर चार्जिंग पॉइंट उपलब्ध हैं।' 
          : 'Charging points are available on Platform 1 and 16.';
      } else if (text.toLowerCase().includes('wheelchair')) {
        reply = selectedLang.startsWith('hi')
          ? 'व्हीलचेयर सहायता के लिए कृपया प्लेटफॉर्म 1 के हेल्प डेस्क से संपर्क करें।'
          : 'For wheelchair assistance, please contact the help desk at Platform 1.';
      } else {
        reply = selectedLang.startsWith('hi')
          ? `आपका सवाल "${text}" है। मैं इसकी जांच कर रहा हूँ।`
          : `I am looking into your query: "${text}".`;
      }
      
      setResponse(reply);
      speakText(reply, selectedLang);
    }, 1000);
  };

  return (
    <>
      {/* Floating Trigger */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-8 z-[60] bg-gradient-to-br from-green-500 via-emerald-600 to-teal-600 p-4 rounded-3xl shadow-2xl shadow-green-600/30 text-white flex items-center gap-3 border border-white/20 backdrop-blur-md"
      >
        <div className="relative">
          <Brain className="h-6 w-6" />
          <div className="absolute -top-1 -right-1 h-2.5 w-2.5 bg-amber-400 rounded-full border-2 border-white animate-pulse" />
        </div>
        <span className="font-bold text-sm hidden md:block">Sense AI</span>
      </motion.button>

      {/* Assistant Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-8 right-8 z-[70] w-[90vw] sm:w-[400px] h-[550px] glass-dark rounded-[40px] shadow-3xl border border-white/10 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-6 bg-gradient-to-b from-green-500/10 to-transparent border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-green-500/20 p-2.5 rounded-2xl">
                  <Sparkles className="h-5 w-5 text-green-400" />
                </div>
                <div>
                  <h2 className="text-white font-bold text-lg">StationSense AI</h2>
                  <div className="flex items-center gap-1.5">
                    <div className="h-1.5 w-1.5 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-[10px] text-stone-400 uppercase tracking-widest font-bold">Multilingual Ready</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-stone-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Conversation Area */}
            <div className="flex-1 p-6 overflow-y-auto space-y-6">
              {transcript && (
                <div className="flex justify-end">
                  <div className="bg-green-600 text-white rounded-3xl rounded-tr-none px-5 py-3 text-sm max-w-[85%] shadow-lg shadow-green-900/20">
                    {transcript}
                  </div>
                </div>
              )}
              {response && (
                <div className="flex justify-start">
                  <div className="glass rounded-3xl rounded-tl-none px-5 py-3 text-sm text-stone-200 max-w-[85%] border border-white/10">
                    {response}
                  </div>
                </div>
              )}
              {!transcript && !response && (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                  <div className="p-4 rounded-full bg-white/5 mb-4">
                    <MessageSquare className="h-8 w-8 text-stone-400" />
                  </div>
                  <p className="text-stone-300 font-medium">How can I help you today?</p>
                  <p className="text-stone-500 text-xs mt-1">Try asking about charging, washrooms, or accessibility.</p>
                </div>
              )}
            </div>

            {/* Input Bar */}
            <div className="p-6 bg-stone-900/50 backdrop-blur-xl border-t border-white/5">
              <div className="flex items-center gap-3 bg-white/5 rounded-3xl p-1.5 border border-white/10 group focus-within:border-green-500/50 transition-all">
                <select 
                  value={selectedLang}
                  onChange={(e) => setSelectedLang(e.target.value as LanguageCode)}
                  className="bg-transparent text-xs text-stone-400 border-0 focus:ring-0 ml-2"
                >
                  {SUPPORTED_LANGUAGES.map(lang => (
                    <option key={lang.code} value={lang.code}>{lang.label}</option>
                  ))}
                </select>
                <input 
                  type="text" 
                  placeholder="Ask sense..."
                  className="flex-1 bg-transparent border-0 focus:ring-0 text-sm text-white placeholder:text-stone-600 px-3"
                />
                <button 
                  onClick={toggleListening}
                  className={`p-3 rounded-2xl transition-all ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-green-500/20 text-green-400 hover:bg-green-500 hover:text-white'}`}
                >
                  <Mic className="h-5 w-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
