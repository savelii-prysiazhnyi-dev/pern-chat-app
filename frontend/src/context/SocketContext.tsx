import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import io, { Socket } from "socket.io-client";
import { useAuthContext } from "./AuthContext.tsx";
import { SOCKET_URL } from "../lib/api.ts";

interface SocketContextValue {
  socket: Socket | null;
  onlineUsers: string[];
  typingUsers: string[];
}

const SocketContext = createContext<SocketContextValue>({
  socket: null,
  onlineUsers: [],
  typingUsers: [],
});

// eslint-disable-next-line react-refresh/only-export-components
export const useSocketContext = () => useContext(SocketContext);

export const SocketContextProvider = ({ children }: { children: ReactNode }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [onlineUsers, setOnlineUsers] = useState<string[]>([]);
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const { authUser, isLoading } = useAuthContext();

  useEffect(() => {
    if (isLoading || !authUser) {
      return;
    }

    const nextSocket = io(SOCKET_URL, {
      query: { userId: authUser.id },
      withCredentials: true,
    });

    const onConnect = () => setSocket(nextSocket);
    nextSocket.on("connect", onConnect);

    nextSocket.on("getOnlineUsers", (users: string[]) => {
      setOnlineUsers(users);
    });

    nextSocket.on("userTyping", ({ senderId }: { senderId: string }) => {
      setTypingUsers((prev) => (prev.includes(senderId) ? prev : [...prev, senderId]));
    });

    nextSocket.on("userStopTyping", ({ senderId }: { senderId: string }) => {
      setTypingUsers((prev) => prev.filter((id) => id !== senderId));
    });

    return () => {
      nextSocket.off("connect", onConnect);
      nextSocket.close();
      setSocket(null);
      setOnlineUsers([]);
      setTypingUsers([]);
    };
  }, [authUser, isLoading]);

  return (
    <SocketContext.Provider value={{ socket, onlineUsers, typingUsers }}>
      {children}
    </SocketContext.Provider>
  );
};
