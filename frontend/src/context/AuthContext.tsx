import {
  Dispatch,
  ReactNode,
  SetStateAction,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { apiUrl } from "../lib/api.ts";
import { AuthUser } from "../types/chat.ts";

interface AuthContextValue {
  authUser: AuthUser | null;
  setAuthUser: Dispatch<SetStateAction<AuthUser | null>>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextValue>({
  authUser: null,
  setAuthUser: () => {},
  isLoading: true,
});

// eslint-disable-next-line react-refresh/only-export-components
export const useAuthContext = () => useContext(AuthContext);

export const AuthContextProvider = ({ children }: { children: ReactNode }) => {
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const fetchAuthUser = async () => {
      try {
        const res = await fetch(apiUrl("/api/auth/me"), { credentials: "include" });
        if (!res.ok) {
          if (active) setAuthUser(null);
          return;
        }
        const data = (await res.json()) as AuthUser;
        if (active) setAuthUser(data);
      } catch {
        if (active) setAuthUser(null);
      } finally {
        if (active) setIsLoading(false);
      }
    };

    void fetchAuthUser();
    return () => {
      active = false;
    };
  }, []);

  return (
    <AuthContext.Provider value={{ authUser, setAuthUser, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
