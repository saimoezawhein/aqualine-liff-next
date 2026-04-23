"use client"

import { SettingsCard } from "./settings-card"

interface GoalSliderProps {
  value: number
  onChange: (value: number) => void
}

export function GoalSlider({ value, onChange }: GoalSliderProps) {
  return (
    <SettingsCard title="Daily Goal">
      <div className="mb-4 flex items-baseline gap-2">
        <span className="font-serif text-4xl font-black italic leading-none tracking-tight text-aqua-500">
          {value}
        </span>
        <span className="text-xs uppercase tracking-[0.1em] text-aqua-700">
          ml / day
        </span>
      </div>

      <input
        type="range"
        min={1000}
        max={4000}
        step={250}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full"
      />

      <div className="mt-2 flex justify-between text-[10px] tracking-[0.08em] text-aqua-700">
        <span>1000ml</span>
        <span>4000ml</span>
      </div>
    </SettingsCard>
  )
}
