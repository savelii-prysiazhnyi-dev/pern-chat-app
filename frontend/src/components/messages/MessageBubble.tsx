import { useAuthContext } from "../../context/AuthContext.tsx";
import { ChatMessage } from "../../types/chat.ts";
import { formatMessageTime } from "../../utils/extractTime.ts";
import useConversation from "../../zustand/useConversation.ts";

interface MessageBubbleProps {
  message: ChatMessage;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const { authUser } = useAuthContext();
  const selectedConversation = useConversation((state) => state.selectedConversation);

  const isFromMe = message.senderId === authUser?.id;
  const avatarSrc = isFromMe ? authUser?.profilePic : selectedConversation?.profilePic;
  const timeLabel = formatMessageTime(message.createdAt);

  return (
    <div
      className={`flex items-end gap-2.5 ${isFromMe ? "justify-end" : "justify-start"} ${
        message.shouldAnimate ? "animate-message-in" : ""
      }`}
    >
      {!isFromMe && (
        <img
          src={avatarSrc}
          alt={selectedConversation?.fullName ?? "Contact"}
          className="mb-5 h-7 w-7 flex-shrink-0 rounded-full border border-hairline bg-white object-cover"
        />
      )}

      <div
        className={`flex max-w-[78%] flex-col sm:max-w-[68%] ${
          isFromMe ? "items-end" : "items-start"
        }`}
      >
        <div
          className={`break-words px-4 py-2.5 text-sm leading-relaxed ${
            isFromMe
              ? "rounded-2xl rounded-br-md border border-hairline bg-white text-ink shadow-bubble"
              : "rounded-2xl rounded-bl-md bg-obsidian text-white shadow-bubble"
          }`}
        >
          {message.body}
        </div>
        <span className="mt-1 px-1 text-[11px] text-muted">{timeLabel}</span>
      </div>
    </div>
  );
}
