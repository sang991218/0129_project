import { create } from 'zustand';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  recipe?: any; // 파싱된 레시피 데이터 (있으면)
}

interface ChatStore {
  messages: Message[];
  isLoading: boolean;
  addMessage: (message: Message) => void;
  setLoading: (loading: boolean) => void;
  clearHistory: () => void;
}

export const useChatStore = create<ChatStore>((set) => ({
  messages: [{
    id: '1',
    role: 'assistant',
    content: '안녕하세요! 어떤 레시피를 찾으시나요? 재료를 알려주시면 레시피를 추천해드릴게요.',
    timestamp: new Date(),
  }],
  isLoading: false,
  addMessage: (message) => set((state) => ({
    messages: [...state.messages, message]
  })),
  setLoading: (loading) => set({ isLoading: loading }),
  clearHistory: () => set({ messages: [] }),
}));
