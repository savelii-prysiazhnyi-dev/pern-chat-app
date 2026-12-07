import { create } from "zustand";
import { ChatMessage, ConversationUser } from "../types/chat.ts";

interface ConversationState {
  selectedConversation: ConversationUser | null;
  setSelectedConversation: (conversation: ConversationUser | null) => void;
  messages: ChatMessage[];
  setMessages: (messages: ChatMessage[]) => void;
  appendMessage: (message: ChatMessage) => void;
  reset: () => void;
}

const useConversation = create<ConversationState>((set) => ({
  selectedConversation: null,
  setSelectedConversation: (selectedConversation) => set({ selectedConversation }),
  messages: [],
  setMessages: (messages) => set({ messages }),
  appendMessage: (message) =>
    set((state) => {
      if (state.messages.some((m) => m.id === message.id)) {
        return state;
      }
      return { messages: [...state.messages, message] };
    }),
  reset: () => set({ selectedConversation: null, messages: [] }),
}));

export default useConversation;
