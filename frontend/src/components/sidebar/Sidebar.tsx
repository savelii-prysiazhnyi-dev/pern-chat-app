import { useMemo, useState } from "react";
import { useAuthContext } from "../../context/AuthContext.tsx";
import { useGetConversations } from "../../hooks/useGetConversations.ts";
import ConversationItem from "./ConversationItem.tsx";
import LogoutButton from "./LogoutButton.tsx";
import SearchInput from "./SearchInput.tsx";

export default function Sidebar() {
  const [search, setSearch] = useState("");
  const { authUser } = useAuthContext();
  const { loading, conversations } = useGetConversations();

  const filteredConversations = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return conversations;
    return conversations.filter(
      (c) => c.fullName.toLowerCase().includes(q) || c.username.toLowerCase().includes(q)
    );
  }, [conversations, search]);

  return (
    <aside className="flex h-full w-full flex-col border-r border-hairline bg-white md:w-80 lg:w-[340px]">
      <div className="space-y-3.5 border-b border-hairline px-4 py-4">
        <SearchInput value={search} onChange={setSearch} />
        <div className="flex items-center justify-between px-1">
          <h2 className="text-lg font-semibold tracking-tight text-ink">Messages</h2>
          <span className="rounded-full bg-canvas px-2.5 py-0.5 text-xs font-medium text-muted">
            {filteredConversations.length}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2.5 py-2.5 space-y-1">
        {loading ? (
          <div className="space-y-2 px-1 py-2">
            {Array.from({ length: 5 }).map((_, idx) => (
              <div key={idx} className="flex items-center gap-3 rounded-2xl p-2.5">
                <div className="h-11 w-11 animate-pulse rounded-full bg-canvas" />
                <div className="flex-1 space-y-2">
                  <div className="h-3.5 w-28 animate-pulse rounded-full bg-canvas" />
                  <div className="h-3 w-20 animate-pulse rounded-full bg-canvas" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredConversations.length === 0 ? (
          <div className="flex h-40 flex-col items-center justify-center px-4 text-center">
            <p className="text-sm font-medium text-ink">No conversations found</p>
            <p className="mt-1 text-xs text-muted">
              {search ? "Try a different name or username." : "Other registered users appear here."}
            </p>
          </div>
        ) : (
          filteredConversations.map((conversation) => (
            <ConversationItem key={conversation.id} conversation={conversation} />
          ))
        )}
      </div>

      {authUser && (
        <div className="flex items-center justify-between gap-3 border-t border-hairline bg-canvas/40 px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src={authUser.profilePic}
              alt={authUser.fullName}
              className="h-9 w-9 rounded-full border border-hairline bg-white object-cover"
            />
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-ink">{authUser.fullName}</p>
              <p className="truncate text-[11px] text-muted">@{authUser.username}</p>
            </div>
          </div>
          <LogoutButton />
        </div>
      )}
    </aside>
  );
}
