import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { Loader2 } from "lucide-react";
import { useAuthContext } from "./context/AuthContext.tsx";
import Home from "./pages/Home.tsx";
import Login from "./pages/Login.tsx";
import SignUp from "./pages/SignUp.tsx";

export default function App() {
  const { authUser, isLoading } = useAuthContext();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="app-shell flex items-center gap-3 rounded-full border border-white/70 px-6 py-3 shadow-shell">
          <Loader2 className="h-4 w-4 animate-spin text-obsidian" />
          <span className="text-sm font-medium text-ink">Loading session...</span>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={authUser ? <Home /> : <Navigate to="/login" replace />} />
        <Route path="/signup" element={!authUser ? <SignUp /> : <Navigate to="/" replace />} />
        <Route path="/login" element={!authUser ? <Login /> : <Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "#0d0f10",
            color: "#ffffff",
            borderRadius: "9999px",
            fontSize: "13px",
            padding: "10px 16px",
          },
        }}
      />
    </BrowserRouter>
  );
}
