"use client"

import { SettingsCard } from "./settings-card"

type Language = "en" | "th"

interface LanguageToggleProps {
  value: Language
  onChange: (lang: Language) => void
}

export function LanguageToggle({ value, onChange }: LanguageToggleProps) {
  return (
    <SettingsCard title="Language">
      <div className="flex overflow-hidden rounded-lg border border-aqua-100 bg-aqua-50">
        <button
          type="button"
          onClick={() => onChange("en")}
          className={`flex-1 cursor-pointer border-none py-2.5 font-mono text-xs font-medium transition-all ${
            value === "en"
              ? "bg-aqua-500 text-white"
              : "bg-transparent text-aqua-700"
          }`}
        >
          English
        </button>
        <button
          type="button"
          onClick={() => onChange("th")}
          className={`flex-1 cursor-pointer border-none py-2.5 font-mono text-xs font-medium transition-all ${
            value === "th"
              ? "bg-aqua-500 text-white"
              : "bg-transparent text-aqua-700"
          }`}
        >
          ไทย
        </button>
      </div>
    </SettingsCard>
  )
}
