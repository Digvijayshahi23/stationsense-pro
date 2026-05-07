'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  language?: string;
}

interface StationSenseStore {
  // Favorites
  favoriteStations: string[];
  addFavorite: (code: string) => void;
  removeFavorite: (code: string) => void;
  isFavorite: (code: string) => boolean;

  // Recent searches
  recentSearches: string[];
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;

  // Accessibility preferences
  accessibilityNeeds: {
    wheelchair: boolean;
    visualImpaired: boolean;
    hearingImpaired: boolean;
    seniorCitizen: boolean;
  };
  setAccessibilityNeed: (key: keyof StationSenseStore['accessibilityNeeds'], value: boolean) => void;

  // Language
  preferredLanguage: string;
  setPreferredLanguage: (lang: string) => void;

  // AI Chat
  chatHistory: ChatMessage[];
  addChatMessage: (message: ChatMessage) => void;
  clearChatHistory: () => void;

  // AI Assistant
  isAssistantOpen: boolean;
  setAssistantOpen: (open: boolean) => void;

  // Current station context
  currentStationCode: string | null;
  setCurrentStation: (code: string | null) => void;

  // Voice System
  voiceConfig: {
    continuousListening: boolean;
    speechRate: number;
    accessibilityVoiceMode: boolean;
  };
  setVoiceConfig: (config: Partial<StationSenseStore['voiceConfig']>) => void;
}

export const useStationSenseStore = create<StationSenseStore>()(
  persist(
    (set, get) => ({
      // Favorites
      favoriteStations: [],
      addFavorite: (code) =>
        set((state) => ({
          favoriteStations: [...new Set([...state.favoriteStations, code.toUpperCase()])],
        })),
      removeFavorite: (code) =>
        set((state) => ({
          favoriteStations: state.favoriteStations.filter((c) => c !== code.toUpperCase()),
        })),
      isFavorite: (code) => get().favoriteStations.includes(code.toUpperCase()),

      // Recent searches
      recentSearches: [],
      addRecentSearch: (query) =>
        set((state) => ({
          recentSearches: [query, ...state.recentSearches.filter((q) => q !== query)].slice(0, 10),
        })),
      clearRecentSearches: () => set({ recentSearches: [] }),

      // Accessibility
      accessibilityNeeds: {
        wheelchair: false,
        visualImpaired: false,
        hearingImpaired: false,
        seniorCitizen: false,
      },
      setAccessibilityNeed: (key, value) =>
        set((state) => ({
          accessibilityNeeds: { ...state.accessibilityNeeds, [key]: value },
        })),

      // Language
      preferredLanguage: 'en',
      setPreferredLanguage: (lang) => set({ preferredLanguage: lang }),

      // AI Chat
      chatHistory: [],
      addChatMessage: (message) =>
        set((state) => ({
          chatHistory: [...state.chatHistory, message].slice(-50), // Keep last 50 messages
        })),
      clearChatHistory: () => set({ chatHistory: [] }),

      // Assistant
      isAssistantOpen: false,
      setAssistantOpen: (open) => set({ isAssistantOpen: open }),

      // Current station
      currentStationCode: null,
      setCurrentStation: (code) => set({ currentStationCode: code }),

      // Voice System
      voiceConfig: {
        continuousListening: false,
        speechRate: 1.0,
        accessibilityVoiceMode: false,
      },
      setVoiceConfig: (config) =>
        set((state) => ({
          voiceConfig: { ...state.voiceConfig, ...config },
        })),
    }),
    {
      name: 'stationsense-storage',
      partialize: (state) => ({
        favoriteStations: state.favoriteStations,
        recentSearches: state.recentSearches,
        accessibilityNeeds: state.accessibilityNeeds,
        preferredLanguage: state.preferredLanguage,
        chatHistory: state.chatHistory,
        voiceConfig: state.voiceConfig,
      }),
    }
  )
);
