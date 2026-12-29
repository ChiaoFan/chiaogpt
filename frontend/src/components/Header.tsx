import { InfoPanel } from "@/components/InfoPanel"
import { ProfileAvatar } from "@/components/ProfileAvatar"

export function Header() {
  return (
    <header className="flex shrink-0 items-center justify-between border-b border-border px-4 py-3 sm:px-6">
      <div className="flex items-center gap-3">
        <ProfileAvatar />
        <div>
          <h1 className="font-display text-[1.2rem] font-medium tracking-tight text-foreground sm:text-[1.35rem]">
            ChiaoGPT
          </h1>
          <p className="text-[0.9rem] text-muted-foreground">
            Ask anything about Chiao-Fan.  
          </p>
        </div>
      </div>
      <InfoPanel />
    </header>
  )
}
