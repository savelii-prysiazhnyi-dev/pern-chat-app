import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { apiFetch } from "../lib/api.ts";
import { ChatMessage } from "../types/chat.ts";
import useConversation from "../zustand/useConversation.ts";

export function useGetMessages() {
  const [loading, setLoading] = useState(false);
  const messages = useConversation((state) => state.messages);
  const setMessages = useConversation((state) => state.setMessages);
  const selectedConversation = useConversation((state) => state.selectedConversation);

  useEffect(() => {
    if (!selectedConversation?.id) return;

    let active = true;
    const fetchMessages = async () => {
      setLoading(true);
      setMessages([]);
      try {
        const data = await apiFetch<ChatMessage[]>(`/api/messages/${selectedConversation.id}`);
        if (active) setMessages(data);
      } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Failed to load messages";
        if (active) toast.error(message);
      } finally {
        if (active) setLoading(false);
      }
    };

    void fetchMessages();
    return () => {
      active = false;
    };
  }, [selectedConversation?.id, setMessages]);

  return { messages, loading };
}
