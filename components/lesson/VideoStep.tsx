"use client"

import { useState, useCallback, useRef } from "react"
import { motion } from "framer-motion"
import { Film } from "lucide-react"
import { cn } from "@/lib/utils"

/** Default hosted lesson clip (MP4). Override via `videoUrl` when lessons differ. */
export const DEFAULT_LESSON_VIDEO_URL =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Lesson%2018%20Video%20Animation-DwE2JdFMPRsbIQhGxEU7nX7bNo2zqy.mp4"

/**
 * Built-in preview image (SVG) so the player never shows a flat black rectangle before play.
 * Replace with a real thumbnail via `posterUrl` when you have one.
 */
export const DEFAULT_LESSON_POSTER_DATA_URI = (() => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
  <defs>
    <linearGradient id="pv" x1="8%" y1="0%" x2="92%" y2="100%">
      <stop offset="0%" stop-color="#6d28d9"/>
      <stop offset="42%" stop-color="#0f766e"/>
      <stop offset="100%" stop-color="#1e1b4b"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="42%" r="55%">
      <stop offset="0%" stop-color="rgba(255,255,255,0.12)"/>
      <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
    </radialGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#pv)"/>
  <rect width="1280" height="720" fill="url(#glow)"/>
  <circle cx="640" cy="318" r="72" fill="rgba(0,0,0,0.25)" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>
  <polygon points="610,278 610,358 685,318" fill="rgba(255,255,255,0.95)"/>
  <text x="640" y="430" text-anchor="middle" fill="rgba(255,255,255,0.88)" font-family="ui-sans-serif,system-ui,sans-serif" font-size="26" font-weight="600">Preview</text>
  <text x="640" y="468" text-anchor="middle" fill="rgba(255,255,255,0.55)" font-family="ui-sans-serif,system-ui,sans-serif" font-size="17">Press play to watch</text>
</svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
})()

export interface VideoStepProps {
  title: string
  subtitle: string
  /** Called once the learner has started playback (or skipped if the clip fails). */
  onEngaged: () => void
  videoUrl?: string
  /** Optional thumbnail URL; falls back to {@link DEFAULT_LESSON_POSTER_DATA_URI}. */
  posterUrl?: string
}

export function VideoStep({
  title,
  subtitle,
  onEngaged,
  videoUrl = DEFAULT_LESSON_VIDEO_URL,
  posterUrl,
}: VideoStepProps) {
  const engagedRef = useRef(false)
  const [loadError, setLoadError] = useState(false)
  /** Hide the corner "Preview" label after playback has started once */
  const [showPreviewBadge, setShowPreviewBadge] = useState(true)

  const poster = posterUrl ?? DEFAULT_LESSON_POSTER_DATA_URI

  const markEngaged = useCallback(() => {
    if (engagedRef.current) return
    engagedRef.current = true
    onEngaged()
  }, [onEngaged])

  const handlePlay = () => {
    markEngaged()
    setShowPreviewBadge(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.25 }}
      className="flex min-h-[50vh] flex-col items-center justify-center px-4 pt-8 md:pt-12"
    >
      <div className="w-full max-w-2xl space-y-6 text-center">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">{title}</h1>
          <p className="text-lg text-muted-foreground text-balance">{subtitle}</p>
        </div>

        <motion.div
          layout
          className={cn(
            "relative aspect-video w-full overflow-hidden rounded-2xl border border-border/60 bg-black shadow-xl shadow-black/20",
            !loadError && "ring-1 ring-white/5"
          )}
        >
          {!loadError ? (
            <>
              {showPreviewBadge && (
                <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-black/45 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur-sm">
                  Preview
                </span>
              )}
              <video
                src={videoUrl}
                poster={poster}
                className="h-full w-full cursor-pointer object-cover"
                controls
                playsInline
                preload="metadata"
                controlsList="nodownload"
                onPlay={handlePlay}
                onError={() => setLoadError(true)}
              />
            </>
          ) : (
            <button
              type="button"
              onClick={() => markEngaged()}
              className="flex h-full min-h-[220px] w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-muted/40 to-background/90 p-8 text-center transition-colors hover:bg-muted/50"
            >
              <Film className="h-12 w-12 text-muted-foreground" />
              <p className="max-w-md text-sm text-muted-foreground">
                This clip couldn&apos;t load. Tap here to continue the lesson.
              </p>
            </button>
          )}
        </motion.div>

        <p className="text-sm text-muted-foreground">
          {loadError
            ? "You can move on whenever you’re ready."
            : "Below is a preview — use the controls to play, adjust sound, or go fullscreen."}
        </p>
      </div>
    </motion.div>
  )
}
