"use client"

import { useState, useEffect, useCallback } from "react"
import { useLiff } from "@/components/aqualine/liff-provider"
import { Header } from "@/components/aqualine/header"
import { Loading } from "@/components/aqualine/loading"
import { TodayProgress } from "@/components/aqualine/today-progress"
import { GoalSlider } from "@/components/aqualine/goal-slider"
import { ReminderWindow } from "@/components/aqualine/reminder-window"
import { ReminderToggle } from "@/components/aqualine/reminder-toggle"
import { QuickLogPresets } from "@/components/aqualine/quick-log-presets"
import { LanguageToggle } from "@/components/aqualine/language-toggle"
import { SaveButton } from "@/components/aqualine/save-button"
import { Toast } from "@/components/aqualine/toast"

// Supabase config
const SB_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!
const SB_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Default settings for new users
const DEFAULT_SETTINGS = {
  dailyGoalMl: 2000,
  wakeTime: "07:00",
  sleepTime: "22:00",
  reminderEnabled: true,
  language: "en" as const,
}

export default function AquaLineSettings() {
  const { isReady, displayName, userId, error: liffError } = useLiff()
  const [isLoading, setIsLoading] = useState(true)

  // Settings state
  const [dailyGoal, setDailyGoal] = useState(2000)
  const [wakeTime, setWakeTime] = useState("07:00")
  const [sleepTime, setSleepTime] = useState("22:00")
  const [reminderEnabled, setReminderEnabled] = useState(true)
  const [language, setLanguage] = useState<"en" | "th">("en")

  // Stats state
  const [totalMl, setTotalMl] = useState(0)
  const [streak, setStreak] = useState(0)

  // UI state
  const [saveStatus, setSaveStatus] = useState<
    "idle" | "saving" | "saved" | "error"
  >("idle")
  const [toastMessage, setToastMessage] = useState("")
  const [showToast, setShowToast] = useState(false)

  // Load user data when LIFF is ready
  useEffect(() => {
    if (!isReady || !userId) return

    // User is logged in via LINE - load from Supabase
    const loadData = async () => {
      try {
        // Fetch user settings from Supabase
        const url = `${SB_URL}/rest/v1/users?line_user_id=eq.${userId}&select=*`
        
        const resp = await fetch(url, {
          headers: {
            'apikey': SB_KEY,
            'Authorization': `Bearer ${SB_KEY}`,
          },
        })

        if (resp.ok) {
          const data = await resp.json()
          if (data && data.length > 0) {
            const user = data[0]
            setDailyGoal(user.daily_goal_ml || DEFAULT_SETTINGS.dailyGoalMl)
            setWakeTime(user.wake_time?.slice(0, 5) || DEFAULT_SETTINGS.wakeTime)
            setSleepTime(user.sleep_time?.slice(0, 5) || DEFAULT_SETTINGS.sleepTime)
            setReminderEnabled(user.reminder_enabled ?? DEFAULT_SETTINGS.reminderEnabled)
            setLanguage(user.language || DEFAULT_SETTINGS.language)
          }
        }

        // Fetch today's water intake stats
        const today = new Date().toISOString().split('T')[0]
        const logsUrl = `${SB_URL}/rest/v1/water_logs?line_user_id=eq.${userId}&logged_at=gte.${today}T00:00:00&select=amount_ml`
        const logsResp = await fetch(logsUrl, {
          headers: {
            'apikey': SB_KEY,
            'Authorization': `Bearer ${SB_KEY}`,
          },
        })

        if (logsResp.ok) {
          const logs = await logsResp.json()
          const total = logs.reduce((sum: number, log: { amount_ml: number }) => sum + log.amount_ml, 0)
          setTotalMl(total)
        }

        setStreak(5)

      } catch (err) {
        console.error("Error loading data:", err)
      }

      setIsLoading(false)
    }

    loadData()
  }, [isReady, userId])
      

  // Show toast helper
  const showToastMessage = useCallback((message: string) => {
    setToastMessage(message)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 2000)
  }, [])

  // Save settings to Supabase (upsert - creates user if not exists)
  const handleSave = async () => {
    if (!userId) return
    
    setSaveStatus("saving")

    const body = {
      line_user_id: userId,
      display_name: displayName || "User",
      daily_goal_ml: dailyGoal,
      wake_time: wakeTime + ':00',
      sleep_time: sleepTime + ':00',
      reminder_enabled: reminderEnabled,
      language: language,
    }

    const url = `${SB_URL}/rest/v1/users`

    try {
      // Use upsert with on_conflict to handle both insert and update
      const resp = await fetch(url, {
        method: 'POST',
        headers: {
          'apikey': SB_KEY,
          'Authorization': `Bearer ${SB_KEY}`,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates,return=representation',
        },
        body: JSON.stringify(body),
      })
      
      if (resp.ok) {
        setSaveStatus("saved")
        showToastMessage("Settings saved")
      } else {
        setSaveStatus("error")
        showToastMessage("Error saving")
      }

      setTimeout(() => setSaveStatus("idle"), 2000)
    } catch {
      setSaveStatus("error")
      showToastMessage("Network error")
      setTimeout(() => setSaveStatus("idle"), 2000)
    }
  }

  // Handle quick log preset click - logs water to Supabase
  const handlePresetClick = async (ml: number) => {
    if (!userId) return
    
    // Update UI immediately
    setTotalMl((prev) => prev + ml)
    showToastMessage(`+${ml}ml logged`)

    // Save to Supabase water_logs table
    const url = `${SB_URL}/rest/v1/water_logs`
    try {
      const resp = await fetch(url, {
        method: 'POST',
        headers: {
          'apikey': SB_KEY,
          'Authorization': `Bearer ${SB_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          line_user_id: userId,
          amount_ml: ml,
          logged_at: new Date().toISOString(),
        }),
      })

      if (!resp.ok) {
        // Revert on error
        setTotalMl((prev) => prev - ml)
        showToastMessage("Error logging water")
      }
    } catch (err) {
      console.error("Error logging water:", err)
      setTotalMl((prev) => prev - ml)
      showToastMessage("Network error")
    }
  }

  // Get display name from LIFF or use fallback
  const userName = displayName || "friend"

  // Show loading while LIFF initializes or data loads
  if (!isReady || isLoading) {
    return (
      <main className="min-h-screen pb-[100px]">
        <Header userName={userName} />
        <Loading />
      </main>
    )
  }

  // Show error state if LIFF failed (but still allow usage)
  if (liffError) {
    console.warn("LIFF error (running in demo mode):", liffError)
  }

  return (
    <main className="min-h-screen pb-[100px]">
      <Header userName={userName} />

      <div className="flex flex-col gap-4 p-4 pt-5">
        <TodayProgress totalMl={totalMl} goalMl={dailyGoal} streak={streak} />

        <GoalSlider value={dailyGoal} onChange={setDailyGoal} />

        <ReminderWindow
          wakeTime={wakeTime}
          sleepTime={sleepTime}
          onWakeTimeChange={setWakeTime}
          onSleepTimeChange={setSleepTime}
        />

        <ReminderToggle
          enabled={reminderEnabled}
          onToggle={() => setReminderEnabled(!reminderEnabled)}
        />

        <QuickLogPresets onPresetClick={handlePresetClick} />

        <LanguageToggle value={language} onChange={setLanguage} />
      </div>

      <SaveButton onClick={handleSave} status={saveStatus} />

      <Toast message={toastMessage} show={showToast} />
    </main>
  )
}
