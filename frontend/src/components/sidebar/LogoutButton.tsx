import { Loader2, LogOut } from "lucide-react";
import { useLogout } from "../../hooks/useLogout.ts";

export default function LogoutButton() {
  const { loading, logout } = useLogout();

  return (
    <button
      type="button"
      onClick={logout}
      disabled={loading}
      title="Sign out"
      className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-white text-muted transition hover:border-obsidian hover:bg-obsidian hover:text-white disabled:opacity-50"
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogOut className="h-4 w-4" />}
    </button>
  );
}
