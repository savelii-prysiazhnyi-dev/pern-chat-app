import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { apiFetch } from "../lib/api.ts";
import { ConversationUser } from "../types/chat.ts";

export function useGetConversations() {
  const [loading, setLoading] = useState(false);
  const [conversations, setConversations] = useState<ConversationUser[]>([]);

  useEffect(() => {
    let active = true;
    const fetchConversations = async () => {
      setLoading(true);
      try {
        const data = await apiFetch<ConversationUser[]>("/api/messages/conversations");
        if (active) setConversations(data);
      } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Failed to load conversations";
        if (active) toast.error(message);
      } finally {
        if (active) setLoading(false);
      }
    };

    void fetchConversations();
    return () => {
      active = false;
    };
  }, []);

  return { loading, conversations };
}
