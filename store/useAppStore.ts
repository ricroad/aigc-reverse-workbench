import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { PromptArchive, PromptPayload } from '@/types';

type AppState = 'idle' | 'selecting_ratio' | 'analyzing' | 'generating' | 'review';

interface ApiConfig {
  analysisKey: string;
  visualBaseUrl?: string;
  visualModel?: string;
  generationKey: string;
  inviteCode?: string;
  remainingUsage?: number;
}

interface AppStore {
  currentState: AppState;
  currentImage: File | null;
  targetRatio: number | null; // Null means "Original"
  currentPayload: PromptPayload | null;
  currentResultUrl: string | null;
  archives: PromptArchive[];
  apiConfig: ApiConfig;
  
  // Actions
  setState: (state: AppState) => void;
  setCurrentImage: (file: File | null) => void;
  setTargetRatio: (ratio: number | null) => void;
  setCurrentPayload: (payload: PromptPayload | null) => void;
  setCurrentResultUrl: (url: string | null) => void;
  addArchive: (archive: PromptArchive) => void;
  setApiConfig: (config: ApiConfig) => void;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      currentState: 'idle',
      currentImage: null,
      targetRatio: null,
      currentPayload: null,
      currentResultUrl: null,
      archives: [],
      apiConfig: {
        analysisKey: '',
        generationKey: ''
      },

      setState: (state) => set({ currentState: state }),
      setCurrentImage: (file) => set({ currentImage: file }),
      setTargetRatio: (ratio) => set({ targetRatio: ratio }),
      setCurrentPayload: (payload) => set({ currentPayload: payload }),
      setCurrentResultUrl: (url) => set({ currentResultUrl: url }),
      addArchive: (archive) => set((state) => ({ archives: [archive, ...state.archives] })),
      setApiConfig: (config) => set({ apiConfig: config }),
    }),
    {
      name: 'app-storage', // unique name
      storage: createJSONStorage(() => localStorage),
      // Only persist archives and apiConfig
      partialize: (state) => ({ 
        archives: state.archives,
        apiConfig: state.apiConfig 
      }),
    }
  )
);
