export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-3 sm:p-6">
      <div className="app-shell flex h-[calc(100vh-1.5rem)] sm:h-[calc(100vh-3rem)] w-full max-w-6xl overflow-hidden rounded-[28px] border border-white/70 p-2.5 shadow-shell">
        <div className="flex flex-1 items-center justify-center rounded-[22px] border border-hairline bg-white text-sm text-muted">
          Workspace ready
        </div>
      </div>
    </div>
  );
}
