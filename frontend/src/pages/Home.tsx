import MessageContainer from "../components/messages/MessageContainer.tsx";
import Sidebar from "../components/sidebar/Sidebar.tsx";
import useConversation from "../zustand/useConversation.ts";

export default function Home() {
  const selectedConversation = useConversation((state) => state.selectedConversation);

  return (
    <div className="min-h-screen flex items-center justify-center p-2.5 sm:p-5 lg:p-7">
      <div className="app-shell flex h-[calc(100vh-1.25rem)] sm:h-[calc(100vh-2.5rem)] lg:h-[calc(100vh-3.5rem)] w-full max-w-6xl overflow-hidden rounded-[28px] border border-white/75 p-2 shadow-shell">
        <div className="flex h-full w-full overflow-hidden rounded-[22px] border border-hairline bg-white">
          <div className={`${selectedConversation ? "hidden md:flex" : "flex"} w-full md:w-auto`}>
            <Sidebar />
          </div>
          <div className={`${selectedConversation ? "flex" : "hidden md:flex"} flex-1 min-w-0`}>
            <MessageContainer />
          </div>
        </div>
      </div>
    </div>
  );
}
