import { useState } from "react";
import toast from "react-hot-toast";
import { useAuthContext } from "../context/AuthContext.tsx";
import { apiFetch } from "../lib/api.ts";
import { AuthUser } from "../types/chat.ts";

export interface SignupInputs {
  fullName: string;
  username: string;
  password: string;
  confirmPassword: string;
  gender: "male" | "female" | "";
}

export function useSignup() {
  const [loading, setLoading] = useState(false);
  const { setAuthUser } = useAuthContext();

  const signup = async (inputs: SignupInputs) => {
    try {
      setLoading(true);
      const data = await apiFetch<AuthUser>("/api/auth/signup", {
        method: "POST",
        body: JSON.stringify(inputs),
      });
      setAuthUser(data);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to create account";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return { loading, signup };
}
