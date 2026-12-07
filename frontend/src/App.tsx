import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="app-shell rounded-[28px] border border-hairline shadow-shell px-8 py-6 text-sm text-muted">
          Initializing workspace...
        </div>
      </div>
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
