import { useEffect } from "react";
import { useSocketContext } from "../context/SocketContext.tsx";
import { ChatMessage } from "../types/chat.ts";
import useConversation from "../zustand/useConversation.ts";

export function useListenMessages() {
  const { socket } = useSocketContext();
  const appendMessage = useConversation((state) => state.appendMessage);
  const selectedConversationId = useConversation((state) => state.selectedConversation?.id);

  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (newMessage: ChatMessage) => {
      if (selectedConversationId && newMessage.senderId === selectedConversationId) {
        appendMessage({ ...newMessage, shouldAnimate: true });
      }
    };

    socket.on("newMessage", handleNewMessage);
    return () => {
      socket.off("newMessage", handleNewMessage);
    };
  }, [socket, appendMessage, selectedConversationId]);
}
