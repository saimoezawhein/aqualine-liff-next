"use client"

export function Loading() {
  return (
    <div className="flex h-[60vh] flex-col items-center justify-center gap-4">
      <div className="h-9 w-9 animate-spin-slow rounded-full border-[3px] border-aqua-100 border-t-aqua-500" />
      <p className="text-xs uppercase tracking-[0.1em] text-aqua-700">
        Loading your data...
      </p>
    </div>
  )
}
