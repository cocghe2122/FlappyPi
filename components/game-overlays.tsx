"use client"

import type { ReactNode } from "react"
import { Languages, Pause, Play, RotateCcw, Home, Volume2, VolumeX, Share2 } from "lucide-react"
import type { Dictionary, Lang } from "@/lib/i18n"

export type Medal = "pioneer" | "pilot" | "master" | "legend" | "mythic" | null

export const MEDAL_THRESHOLDS: {
  medal: Exclude<Medal, null>
  score: number
  icon: string
  nameVi: string
  nameEn: string
}[] = [
  { medal: "mythic", score: 200, icon: "👑", nameVi: "Thần thoại Pi", nameEn: "Pi Mythic" },
  { medal: "legend", score: 100, icon: "💎", nameVi: "Huyền thoại Pi", nameEn: "Pi Legend" },
  { medal: "master", score: 50, icon: "🥇", nameVi: "Bậc thầy Pi", nameEn: "Pi Master" },
  { medal: "pilot", score: 30, icon: "🥈", nameVi: "Phi công Pi", nameEn: "Pi Pilot" },
  { medal: "pioneer", score: 10, icon: "🥉", nameVi: "Tân binh Pi", nameEn: "Pi Pioneer" },
]

export function medalForScore(score: number): Medal {
  return MEDAL_THRESHOLDS.find((m) => score >= m.score)?.medal ?? null
}

export function getBadgeIcon(medal: Medal): string {
  return MEDAL_THRESHOLDS.find((m) => m.medal === medal)?.icon ?? ""
}

const medalStyles: Record<Exclude<Medal, null>, string> = {
  pioneer: "bg-[#b45309] border-[#fcd9a8] text-[#fff7ed]",
  pilot: "bg-[#94a3b8] border-[#f1f5f9] text-white",
  master: "bg-[#fbbf24] border-[#fff3c4] text-[#3b0764]",
  legend: "bg-[#a855f7] border-[#f3e8ff] text-white shadow-[0_0_15px_rgba(168,85,247,0.8)]",
  mythic: "bg-gradient-to-br from-[#f43f5e] via-[#fbbf24] to-[#f59e0b] border-white text-white shadow-[0_0_20px_rgba(251,191,36,0.95)]",
}

export function MedalBadge({ medal, size = "md" }: { medal: Medal; size?: "sm" | "md" }) {
  const dimension = size === "md" ? "size-14 text-2xl" : "size-8 text-sm"
  if (!medal) {
    return (
      <span
        className={`flex ${dimension} items-center justify-center rounded-full border-2 border-dashed border-white/30 text-white/30`}
        aria-hidden="true"
      >
        ?
      </span>
    )
  }
  const icon = getBadgeIcon(medal)
  return (
    <span
      className={`flex ${dimension} items-center justify-center rounded-full border-2 font-bold shadow-lg ${medalStyles[medal]}`}
      aria-hidden="true"
    >
      {icon || "π"}
    </span>
  )
}

function medalLabel(lang: Lang, medal: Medal) {
  const found = MEDAL_THRESHOLDS.find((m) => m.medal === medal)
  if (!found) return lang === "vi" ? "Chưa có huy hiệu" : "No badge yet"
  return lang === "vi" ? found.nameVi : found.nameEn
}

function PrimaryButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#fbbf24] text-base font-bold text-[#3b0764] shadow-lg transition active:scale-95"
    >
      {children}
    </button>
  )
}

function SecondaryButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-11 w-full items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 text-sm font-semibold text-white transition active:scale-95"
    >
      {children}
    </button>
  )
}

export function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      className="flex size-10 items-center justify-center rounded-full bg-[#2e1065]/70 text-white backdrop-blur transition active:scale-90"
    >
      {children}
    </button>
  )
}

export interface LeaderboardEntry {
  username: string
  score: number
  badge?: Medal
}

interface MenuProps {
  t: Dictionary
  username: string | null
  best: number
  lang: Lang
  top10: LeaderboardEntry[]
  onPlay: () => void
  onToggleLang: () => void
}

export function MenuScreen({ t, username, best, lang, top10, onPlay, onToggleLang }: MenuProps) {
  // Sắp xếp tủ huy hiệu từ thấp đến cao (10 -> 200)
  const sortedBadges = [...MEDAL_THRESHOLDS].reverse()

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#2e1065]/88 px-5 text-white backdrop-blur-[2px]">
      <div className="flex size-16 items-center justify-center rounded-full border-4 border-[#fbbf24] bg-[#5b21b6] text-3xl font-bold text-[#fbbf24] shadow-2xl">
        π
      </div>
      <div className="text-center">
        <h1 className="text-balance text-2xl font-bold tracking-tight">Flappy Pi</h1>
        <p className="text-xs text-white/70">{t.subtitle}</p>
      </div>
      <p className="text-center text-xs text-white/90">
        {t.hello}, <span className="font-semibold text-[#fbbf24]">{username ?? t.guest}</span>
      </p>

      {/* TỦ HUY HIỆU 5 CẤP ĐỘ */}
      <div className="w-full max-w-xs rounded-2xl border border-white/15 bg-white/10 p-2.5">
        <div className="mb-1.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#fbbf24]">
          <span>🎖️ {lang === "vi" ? "Tủ Huy Hiệu" : "Badge Cabinet"}</span>
          <span>{t.best}: {best}</span>
        </div>
        <div className="grid grid-cols-5 gap-1.5 text-center">
          {sortedBadges.map((b) => {
            const unlocked = best >= b.score
            return (
              <div
                key={b.medal}
                className={`flex flex-col items-center rounded-xl p-1 transition ${
                  unlocked ? "bg-[#fbbf24]/20 ring-1 ring-[#fbbf24]" : "bg-black/25 opacity-40 grayscale"
                }`}
              >
                <span className="text-lg">{b.icon}</span>
                <span className="mt-0.5 text-[10px] font-bold text-white">{b.score}</span>
              </div>
            )
          })}
        </div>
      </div>

      <div className="flex w-full max-w-xs flex-col gap-2">
        <PrimaryButton onClick={onPlay}>
          <Play className="size-4 fill-current" aria-hidden="true" />
          {t.play}
        </PrimaryButton>
        <SecondaryButton onClick={onToggleLang}>
          <Languages className="size-4" aria-hidden="true" />
          {lang === "vi" ? "Tiếng Việt · EN" : "English · VI"}
        </SecondaryButton>
      </div>

      {/* Bảng xếp hạng Top 10 */}
      <div className="w-full max-w-xs rounded-2xl border border-white/15 bg-white/10 p-2.5">
        <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#fbbf24]">
          🏆 Top 10 Pioneers
        </p>
        <div className="max-h-28 space-y-1 overflow-y-auto pr-1 text-xs">
          {top10.length === 0 ? (
            <p className="py-2 text-center text-white/50">
              {lang === "vi" ? "Đang tải bảng xếp hạng..." : "Loading leaderboard..."}
            </p>
          ) : (
            top10.map((item, idx) => {
              const badgeIcon = getBadgeIcon(item.badge ?? medalForScore(item.score))
              return (
                <div
                  key={`${item.username}-${idx}`}
                  className={`flex items-center justify-between rounded-lg px-2 py-1 ${
                    item.username === username
                      ? "bg-[#fbbf24]/25 font-bold text-[#fbbf24]"
                      : "bg-white/5 text-white/90"
                  }`}
                >
                  <span className="truncate">
                    <span className="mr-1.5 inline-block w-4 text-white/50">#{idx + 1}</span>
                    @{item.username} {badgeIcon && <span className="ml-0.5">{badgeIcon}</span>}
                  </span>
                  <span className="font-bold">{item.score}</span>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}

export function PauseScreen({
  t,
  onResume,
  onMenu,
}: {
  t: Dictionary
  onResume: () => void
  onMenu: () => void
}) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-[#2e1065]/80 px-8 text-white backdrop-blur-[2px]">
      <h2 className="text-3xl font-bold">{t.paused}</h2>
      <div className="flex w-full max-w-xs flex-col gap-3">
        <PrimaryButton onClick={onResume}>
          <Play className="size-5 fill-current" aria-hidden="true" />
          {t.resume}
        </PrimaryButton>
        <SecondaryButton onClick={onMenu}>
          <Home className="size-5" aria-hidden="true" />
          {t.menu}
        </SecondaryButton>
      </div>
    </div>
  )
}

interface GameOverProps {
  t: Dictionary
  score: number
  best: number
  newRecord: boolean
  username: string | null
  top10: LeaderboardEntry[]
  lang?: Lang
  onReplay: () => void
  onMenu: () => void
}

export function GameOverScreen({
  t,
  score,
  best,
  newRecord,
  username,
  top10 = [],
  lang = "vi",
  onReplay,
  onMenu,
}: GameOverProps) {
  const medal = medalForScore(score)

  const handleShare = () => {
    try {
      const title = "Flappy Pi"
      const message =
        lang === "vi"
          ? `Tôi vừa đạt ${score} điểm (Kỷ lục: ${best}) trong Flappy Pi! Hãy vào đua top cùng tôi trên Pi Browser nhé!`
          : `I just scored ${score} (Best: ${best}) in Flappy Pi! Come beat my record on Pi Browser!`

      if (typeof window !== "undefined" && (window as any).Pi?.openShareDialog) {
        ;(window as any).Pi.openShareDialog(title, message)
      } else if (typeof navigator !== "undefined" && navigator.share) {
        navigator.share({ title, text: message }).catch(() => {})
      }
    } catch (e) {
      console.error("Share error:", e)
    }
  }

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#2e1065]/90 px-5 text-white backdrop-blur-[2px]">
      <h2 className="text-2xl font-bold">{t.gameOver}</h2>
      {newRecord && (
        <p className="rounded-full bg-[#fbbf24] px-3.5 py-0.5 text-xs font-bold text-[#3b0764]" role="status">
          {t.newRecord}
        </p>
      )}
      <div className="flex w-full max-w-xs items-center justify-between rounded-2xl border border-white/20 bg-white/10 p-4">
        <div className="flex flex-col gap-2">
          <div>
            <p className="text-[11px] uppercase tracking-wide text-white/60">{t.score}</p>
            <p className="text-3xl font-bold leading-none">{score}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wide text-white/60">{t.best}</p>
            <p className="text-lg font-semibold leading-none">{best}</p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-1.5 text-center">
          <MedalBadge medal={medal} size="sm" />
          <p className="max-w-24 text-[11px] text-white/80">{medalLabel(lang, medal)}</p>
        </div>
      </div>

      <div className="w-full max-w-xs rounded-2xl border border-white/15 bg-white/10 p-2.5">
        <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#fbbf24]">🏆 Top 10 Pioneers</p>
        <div className="max-h-24 space-y-1 overflow-y-auto pr-1 text-xs">
          {(Array.isArray(top10) ? top10 : []).map((item, idx) => {
            const badgeIcon = getBadgeIcon(item?.badge ?? medalForScore(item?.score ?? 0))
            return (
              <div
                key={`${item?.username ?? "user"}-${idx}`}
                className={`flex items-center justify-between rounded-lg px-2 py-1 ${
                  item?.username === username
                    ? "bg-[#fbbf24]/25 font-bold text-[#fbbf24]"
                    : "bg-white/5 text-white/90"
                }`}
              >
                <span className="truncate">
                  <span className="mr-1.5 inline-block w-4 text-white/50">#{idx + 1}</span>
                  @{item?.username ?? "pioneer"} {badgeIcon && <span className="ml-0.5">{badgeIcon}</span>}
                </span>
                <span className="font-bold">{item?.score ?? 0}</span>
              </div>
            )
          })}
        </div>
      </div>

      <div className="flex w-full max-w-xs flex-col gap-2">
        <PrimaryButton onClick={onReplay}>
          <RotateCcw className="size-5" aria-hidden="true" />
          {t.replay}
        </PrimaryButton>
        <div className="grid grid-cols-2 gap-2">
          <SecondaryButton onClick={handleShare}>
            <Share2 className="size-4" aria-hidden="true" />
            {lang === "vi" ? "Chia sẻ" : "Share"}
          </SecondaryButton>
          <SecondaryButton onClick={onMenu}>
            <Home className="size-4" aria-hidden="true" />
            {t.menu}
          </SecondaryButton>
        </div>
      </div>
    </div>
  )
}

interface HudProps {
  t: Dictionary
  score: number
  soundOn: boolean
  showPause: boolean
  onPause: () => void
  onToggleSound: () => void
  toast: string | null
}

export function Hud({ t, score, soundOn, showPause, onPause, onToggleSound, toast }: HudProps) {
  return (
    <>
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-3">
        <div className="pointer-events-auto">
          {showPause ? (
            <IconButton label={t.pause} onClick={onPause}>
              <Pause className="size-5 fill-current" aria-hidden="true" />
            </IconButton>
          ) : (
            <span className="block size-11" />
          )}
        </div>
        <p
          className="text-5xl font-bold text-white [text-shadow:0_3px_0_rgba(46,16,101,0.6)]"
          aria-live="polite"
          aria-label={`${t.score}: ${score}`}
        >
          {score}
        </p>
        <div className="pointer-events-auto">
          <IconButton label={soundOn ? t.mute : t.unmute} onClick={onToggleSound}>
            {soundOn ? <Volume2 className="size-5" aria-hidden="true" /> : <VolumeX className="size-5" aria-hidden="true" />}
          </IconButton>
        </div>
      </div>
      {toast && (
        <div
          role="status"
          className="pointer-events-none absolute inset-x-0 top-20 flex justify-center px-4"
        >
          <span className="rounded-full bg-[#fbbf24] px-4 py-1 text-sm font-bold text-[#3b0764] shadow-lg">
            {toast}
          </span>
        </div>
      )}
    </>
  )
}


