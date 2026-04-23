"use client"

interface ToastProps {
  message: string
  show: boolean
}

export function Toast({ message, show }: ToastProps) {
  return (
    <div
      className={`fixed left-1/2 top-5 z-[100] -translate-x-1/2 rounded-lg bg-foreground px-5 py-2.5 text-xs tracking-[0.1em] text-white shadow-lg transition-transform duration-300 ${
        show ? "translate-y-0" : "-translate-y-[100px]"
      }`}
    >
      {message}
    </div>
  )
}
