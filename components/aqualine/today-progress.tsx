"use client"

import { SettingsCard } from "./settings-card"

interface TodayProgressProps {
  totalMl: number
  goalMl: number
  streak: number
}

export function TodayProgress({ totalMl, goalMl, streak }: TodayProgressProps) {
  const percentage = Math.min(100, Math.round((totalMl / goalMl) * 100))

  return (
    <SettingsCard title="Today">
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-lg bg-aqua-50 px-2 py-2.5 text-center">
          <div className="font-serif text-xl font-black italic text-aqua-900">
            {totalMl}
          </div>
          <div className="mt-0.5 text-[9px] uppercase tracking-[0.1em] text-aqua-700">
            ml
          </div>
        </div>
        <div className="rounded-lg bg-aqua-50 px-2 py-2.5 text-center">
          <div className="font-serif text-xl font-black italic text-aqua-900">
            {percentage}%
          </div>
          <div className="mt-0.5 text-[9px] uppercase tracking-[0.1em] text-aqua-700">
            of goal
          </div>
        </div>
        <div className="rounded-lg bg-aqua-50 px-2 py-2.5 text-center">
          <div className="font-serif text-xl font-black italic text-aqua-900">
            {streak}
          </div>
          <div className="mt-0.5 text-[9px] uppercase tracking-[0.1em] text-aqua-700">
            day streak
          </div>
        </div>
      </div>

      <div className="mt-3 h-2.5 overflow-hidden rounded-[5px] bg-aqua-100">
        <div
          className="h-full rounded-[5px] bg-aqua-500 transition-all duration-600"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="mt-1.5 flex justify-between text-[11px] text-aqua-700">
        <span>{totalMl}ml</span>
        <span>{goalMl}ml goal</span>
      </div>
    </SettingsCard>
  )
}
