import { useState } from "react";
import toast from "react-hot-toast";
import { apiFetch } from "../lib/api.ts";
import { ChatMessage } from "../types/chat.ts";
import useConversation from "../zustand/useConversation.ts";

export function useSendMessage() {
  const [loading, setLoading] = useState(false);
  const appendMessage = useConversation((state) => state.appendMessage);
  const selectedConversation = useConversation((state) => state.selectedConversation);

  const sendMessage = async (message: string) => {
    if (!selectedConversation?.id || !message.trim()) return;

    setLoading(true);
    try {
      const data = await apiFetch<ChatMessage>(`/api/messages/send/${selectedConversation.id}`, {
        method: "POST",
        body: JSON.stringify({ message }),
      });
      appendMessage({ ...data, shouldAnimate: true });
    } catch (error: unknown) {
      const errMessage = error instanceof Error ? error.message : "Failed to send message";
      toast.error(errMessage);
    } finally {
      setLoading(false);
    }
  };

  return { sendMessage, loading };
}
