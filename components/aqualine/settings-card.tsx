interface SettingsCardProps {
  title: string
  children: React.ReactNode
}

export function SettingsCard({ title, children }: SettingsCardProps) {
  return (
    <div className="rounded-[14px] border border-foreground/5 bg-card p-[18px] shadow-sm">
      <h3 className="mb-3.5 font-serif text-[15px] font-bold text-aqua-900">
        {title}
      </h3>
      {children}
    </div>
  )
}
