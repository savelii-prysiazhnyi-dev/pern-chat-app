export default function MessageSkeleton() {
  return (
    <div className="space-y-4 py-2">
      <div className="flex items-end gap-2.5">
        <div className="h-7 w-7 animate-pulse rounded-full bg-hairline" />
        <div className="h-10 w-52 animate-pulse rounded-2xl rounded-bl-md bg-hairline" />
      </div>
      <div className="flex justify-end">
        <div className="h-10 w-44 animate-pulse rounded-2xl rounded-br-md bg-white/80 border border-hairline" />
      </div>
      <div className="flex items-end gap-2.5">
        <div className="h-7 w-7 animate-pulse rounded-full bg-hairline" />
        <div className="h-14 w-64 animate-pulse rounded-2xl rounded-bl-md bg-hairline" />
      </div>
    </div>
  );
}
