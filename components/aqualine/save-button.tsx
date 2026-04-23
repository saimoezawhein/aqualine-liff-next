"use client"

interface SaveButtonProps {
  onClick: () => void
  status: "idle" | "saving" | "saved" | "error"
}

export function SaveButton({ onClick, status }: SaveButtonProps) {
  const getButtonText = () => {
    switch (status) {
      case "saving":
        return "SAVING..."
      case "saved":
        return "✓ SAVED"
      case "error":
        return "ERROR — TRY AGAIN"
      default:
        return "SAVE SETTINGS"
    }
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={status === "saving"}
      className={`fixed bottom-5 left-4 right-4 z-10 cursor-pointer rounded-xl border-none px-4 py-4 font-mono text-[13px] font-medium uppercase tracking-[0.15em] shadow-xl transition-all active:scale-[0.98] active:opacity-90 disabled:cursor-not-allowed ${
        status === "saved"
          ? "bg-aqua-500 text-white"
          : "bg-foreground text-card"
      }`}
    >
      {getButtonText()}
    </button>
  )
}
