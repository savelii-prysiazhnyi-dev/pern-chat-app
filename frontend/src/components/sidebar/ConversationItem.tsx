import { useSocketContext } from "../../context/SocketContext.tsx";
import { ConversationUser } from "../../types/chat.ts";
import useConversation from "../../zustand/useConversation.ts";

interface ConversationItemProps {
  conversation: ConversationUser;
}

export default function ConversationItem({ conversation }: ConversationItemProps) {
  const selectedConversation = useConversation((state) => state.selectedConversation);
  const setSelectedConversation = useConversation((state) => state.setSelectedConversation);
  const { onlineUsers, typingUsers } = useSocketContext();

  const isSelected = selectedConversation?.id === conversation.id;
  const isOnline = onlineUsers.includes(conversation.id);
  const isTyping = typingUsers.includes(conversation.id);

  return (
    <button
      type="button"
      onClick={() => setSelectedConversation(conversation)}
      className={`group flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-all ${
        isSelected
          ? "bg-canvas border border-hairline/90 shadow-bubble"
          : "border border-transparent hover:bg-canvas/60"
      }`}
    >
      <div className="relative flex-shrink-0">
        <img
          src={conversation.profilePic}
          alt={conversation.fullName}
          className="h-11 w-11 rounded-full border border-hairline bg-canvas object-cover"
        />
        {isOnline && (
          <span
            title="Online"
            className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-white"
          />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-sm font-semibold text-ink">{conversation.fullName}</p>
          {isOnline && (
            <span className="text-[11px] font-medium text-emerald-600 flex-shrink-0">Online</span>
          )}
        </div>
        {isTyping ? (
          <p className="truncate text-xs font-medium text-emerald-600">... is typing</p>
        ) : (
          <p className="truncate text-xs text-muted">@{conversation.username}</p>
        )}
      </div>
    </button>
  );
}
