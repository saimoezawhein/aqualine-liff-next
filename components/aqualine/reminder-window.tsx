"use client"

import { SettingsCard } from "./settings-card"

interface ReminderWindowProps {
  wakeTime: string
  sleepTime: string
  onWakeTimeChange: (value: string) => void
  onSleepTimeChange: (value: string) => void
}

export function ReminderWindow({
  wakeTime,
  sleepTime,
  onWakeTimeChange,
  onSleepTimeChange,
}: ReminderWindowProps) {
  return (
    <SettingsCard title="Reminder Window">
      <div className="grid grid-cols-2 gap-2.5">
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-medium uppercase tracking-[0.15em] text-aqua-700">
            Wake up
          </label>
          <input
            type="time"
            value={wakeTime}
            onChange={(e) => onWakeTimeChange(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-medium uppercase tracking-[0.15em] text-aqua-700">
            Sleep
          </label>
          <input
            type="time"
            value={sleepTime}
            onChange={(e) => onSleepTimeChange(e.target.value)}
          />
        </div>
      </div>
      <p className="mt-2.5 text-[11px] leading-relaxed text-aqua-700">
        Reminders sent every 2 hours during this window. Paused once you hit
        your goal.
      </p>
    </SettingsCard>
  )
}
