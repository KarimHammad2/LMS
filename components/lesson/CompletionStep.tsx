"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { CheckCircle2, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export interface CompletionStepProps {
  lessonTitle: string
  unitProgressLabel: string
  xpLabel: string
  nextLessonHref: string | null
}

export function CompletionStep({
  lessonTitle,
  unitProgressLabel,
  xpLabel,
  nextLessonHref,
}: CompletionStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="flex min-h-[50vh] flex-col items-center justify-center px-4 pb-8 pt-12 md:pt-16"
    >
      <div className="w-full max-w-md space-y-8 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.5, delay: 0.1 }}
          className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary/25 via-secondary/20 to-accent/25"
        >
          <span className="text-4xl" aria-hidden>
            🎉
          </span>
        </motion.div>

        <div className="space-y-2">
          <h2 className="text-3xl font-bold">Lesson Complete</h2>
          <p className="text-muted-foreground">
            Beautiful work on <span className="text-foreground/90">{lessonTitle}</span>.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="space-y-4 rounded-2xl border border-border bg-card p-6 text-left"
        >
          <div className="flex items-center gap-2 text-secondary">
            <Heart className="h-5 w-5 shrink-0" fill="currentColor" />
            <span className="font-semibold">{xpLabel}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-secondary" />
            <span>{unitProgressLabel}</span>
          </div>
          <p className="border-t border-border pt-3 text-xs text-muted-foreground">
            Your journey updates here — keep reflecting at your own pace.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col gap-3 sm:flex-row sm:justify-center"
        >
          {nextLessonHref ? (
            <Button asChild size="lg" className="rounded-full px-8">
              <Link href={nextLessonHref}>Next Lesson</Link>
            </Button>
          ) : (
            <Button asChild size="lg" className="rounded-full px-8">
              <Link href="/learn">Back to lessons</Link>
            </Button>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}
