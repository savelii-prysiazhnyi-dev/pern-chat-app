import MessageContainer from "../components/messages/MessageContainer.tsx";
import Sidebar from "../components/sidebar/Sidebar.tsx";
import useConversation from "../zustand/useConversation.ts";

export default function Home() {
  const selectedConversation = useConversation((state) => state.selectedConversation);

  return (
    <div className="flex h-dvh w-screen overflow-hidden bg-white">
      <div className={`${selectedConversation ? "hidden md:flex" : "flex"} w-full md:w-auto`}>
        <Sidebar />
      </div>
      <div className={`${selectedConversation ? "flex" : "hidden md:flex"} flex-1 min-w-0`}>
        <MessageContainer />
      </div>
    </div>
  );
}
