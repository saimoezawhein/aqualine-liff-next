"use client"

import { SettingsCard } from "./settings-card"

interface ReminderToggleProps {
  enabled: boolean
  onToggle: () => void
}

export function ReminderToggle({ enabled, onToggle }: ReminderToggleProps) {
  return (
    <SettingsCard title="Reminders">
      <div className="flex items-center justify-between">
        <span className="text-[13px] text-foreground">Push reminders</span>
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          onClick={onToggle}
          className={`relative h-7 w-12 cursor-pointer rounded-full border-none transition-colors duration-200 ${
            enabled ? "bg-aqua-500" : "bg-gray-300"
          }`}
        >
          <span
            className={`absolute left-[3px] top-[3px] h-[22px] w-[22px] rounded-full bg-white shadow-md transition-transform duration-200 ${
              enabled ? "translate-x-5" : "translate-x-0"
            }`}
          />
          <span className="sr-only">Toggle reminders</span>
        </button>
      </div>
    </SettingsCard>
  )
}
