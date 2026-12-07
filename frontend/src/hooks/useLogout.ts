import { useState } from "react";
import toast from "react-hot-toast";
import { useAuthContext } from "../context/AuthContext.tsx";
import { apiFetch } from "../lib/api.ts";
import useConversation from "../zustand/useConversation.ts";

export function useLogout() {
  const [loading, setLoading] = useState(false);
  const { setAuthUser } = useAuthContext();
  const resetConversation = useConversation((state) => state.reset);

  const logout = async () => {
    try {
      setLoading(true);
      await apiFetch<{ message: string }>("/api/auth/logout", { method: "POST" });
      setAuthUser(null);
      resetConversation();
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to log out";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return { loading, logout };
}
