"use client"

import { SettingsCard } from "./settings-card"

const PRESETS = [250, 500, 750]

interface QuickLogPresetsProps {
  onPresetClick?: (ml: number) => void
}

export function QuickLogPresets({ onPresetClick }: QuickLogPresetsProps) {
  return (
    <SettingsCard title="Quick Log Presets">
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((ml) => (
          <button
            key={ml}
            type="button"
            onClick={() => onPresetClick?.(ml)}
            className="cursor-pointer rounded-[20px] border-none bg-aqua-500 px-3.5 py-2 font-mono text-xs font-medium text-white transition-transform active:scale-95 active:bg-aqua-700"
          >
            {ml}ml
          </button>
        ))}
      </div>
    </SettingsCard>
  )
}
