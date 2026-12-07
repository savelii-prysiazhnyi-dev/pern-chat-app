import { ArrowLeft, MessageSquareText } from "lucide-react";
import { useAuthContext } from "../../context/AuthContext.tsx";
import { useSocketContext } from "../../context/SocketContext.tsx";
import { useChatScroll } from "../../hooks/useChatScroll.ts";
import { useGetMessages } from "../../hooks/useGetMessages.ts";
import { useListenMessages } from "../../hooks/useListenMessages.ts";
import useConversation from "../../zustand/useConversation.ts";
import MessageBubble from "./MessageBubble.tsx";
import MessageInput from "./MessageInput.tsx";
import MessageSkeleton from "./MessageSkeleton.tsx";

export default function MessageContainer() {
  const { authUser } = useAuthContext();
  const { onlineUsers, typingUsers } = useSocketContext();
  const selectedConversation = useConversation((state) => state.selectedConversation);
  const setSelectedConversation = useConversation((state) => state.setSelectedConversation);

  const { messages, loading } = useGetMessages();
  useListenMessages();
  const scrollRef = useChatScroll(messages);

  if (!selectedConversation) {
    return (
      <section className="hidden flex-1 flex-col items-center justify-center bg-canvas px-6 text-center md:flex">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white border border-hairline shadow-bubble text-obsidian">
          <MessageSquareText className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">
          Welcome, {authUser?.fullName}
        </h3>
        <p className="mt-1 max-w-xs text-sm text-muted">
          Select a conversation from the sidebar to start messaging in real time.
        </p>
      </section>
    );
  }

  const isOnline = onlineUsers.includes(selectedConversation.id);
  const isTyping = typingUsers.includes(selectedConversation.id);

  return (
    <section className="flex h-full flex-1 flex-col bg-canvas">
      <header className="flex items-center gap-3 border-b border-hairline bg-white px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => setSelectedConversation(null)}
          aria-label="Back to conversations"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-ink hover:bg-canvas md:hidden"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <div className="relative flex-shrink-0">
          <img
            src={selectedConversation.profilePic}
            alt={selectedConversation.fullName}
            className="h-10 w-10 rounded-full border border-hairline bg-canvas object-cover"
          />
          {isOnline && (
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="truncate text-base font-semibold tracking-tight text-ink">
            {selectedConversation.fullName}
          </h2>
          <p className="flex items-center gap-1.5 text-xs text-muted">
            {isTyping ? (
              <span className="font-medium text-emerald-600">typing...</span>
            ) : isOnline ? (
              <>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span>Online</span>
              </>
            ) : (
              <span>Offline</span>
            )}
          </p>
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-5 space-y-3 sm:px-6">
        {loading ? (
          <MessageSkeleton />
        ) : messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <p className="rounded-full border border-hairline bg-white px-4 py-1.5 text-xs font-medium text-muted shadow-bubble">
              Say hello to {selectedConversation.fullName} to start the thread
            </p>
          </div>
        ) : (
          messages.map((msg) => <MessageBubble key={msg.id} message={msg} />)
        )}
      </div>

      <MessageInput />
    </section>
  );
}
