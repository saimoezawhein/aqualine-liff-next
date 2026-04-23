"use client"

interface HeaderProps {
  userName: string
}

export function Header({ userName }: HeaderProps) {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-aqua-500 to-aqua-700 px-6 pb-7 pt-12">
      <div
        className="pointer-events-none absolute -right-2.5 -top-2.5 select-none text-[100px] opacity-10"
        aria-hidden="true"
      >
        💧
      </div>
      <p className="mb-1.5 text-[10px] uppercase tracking-[0.2em] text-aqua-100">
        AquaLine · Settings
      </p>
      <h1 className="font-serif text-[28px] font-black italic leading-tight tracking-tight text-white">
        Hey <span className="text-sand">{userName}</span>,
        <br />
        let&apos;s tune it.
      </h1>
    </header>
  )
}
