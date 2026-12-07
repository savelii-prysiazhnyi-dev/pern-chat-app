import { FormEvent, useEffect, useRef, useState } from "react";
import { Loader2, Send } from "lucide-react";
import { useSocketContext } from "../../context/SocketContext.tsx";
import { useSendMessage } from "../../hooks/useSendMessage.ts";
import useConversation from "../../zustand/useConversation.ts";

export default function MessageInput() {
  const [message, setMessage] = useState("");
  const { loading, sendMessage } = useSendMessage();
  const { socket } = useSocketContext();
  const selectedConversation = useConversation((state) => state.selectedConversation);
  const typingTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        window.clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []);

  const emitTyping = () => {
    if (!socket || !selectedConversation?.id) return;
    socket.emit("typing", { receiverId: selectedConversation.id });

    if (typingTimeoutRef.current) {
      window.clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = window.setTimeout(() => {
      socket.emit("stopTyping", { receiverId: selectedConversation.id });
    }, 1500);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    if (socket && selectedConversation?.id) {
      socket.emit("stopTyping", { receiverId: selectedConversation.id });
    }

    const toSend = message;
    setMessage("");
    await sendMessage(toSend);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-canvas px-4 pb-4 pt-2 sm:px-6">
      <div className="flex items-center gap-2 rounded-full border border-hairline bg-white py-1.5 pl-5 pr-1.5 shadow-composer transition focus-within:border-obsidian/25">
        <input
          type="text"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            emitTyping();
          }}
          placeholder="Write a message..."
          className="w-full bg-transparent py-2 text-sm text-ink placeholder:text-muted/75 focus:outline-none"
        />

        <button
          type="submit"
          disabled={loading || !message.trim()}
          aria-label="Send message"
          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-obsidian text-white transition hover:bg-obsidian/85 active:scale-95 disabled:opacity-40"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4 -translate-x-[1px]" />
          )}
        </button>
      </div>
    </form>
  );
}
