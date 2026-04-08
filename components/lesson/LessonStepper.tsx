"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface LessonStepperProps {
  lessonTitle: string
  unitLabel?: string
  /** Zero-based step index (0 = step 1 of N) */
  currentStepIndex: number
  totalSteps: number
  stepLabel: string
  backHref?: string
  className?: string
}

export function LessonStepper({
  lessonTitle,
  unitLabel,
  currentStepIndex,
  totalSteps,
  stepLabel,
  backHref = "/learn",
  className,
}: LessonStepperProps) {
  const progress = ((currentStepIndex + 1) / totalSteps) * 100

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-border/50 bg-background/95 backdrop-blur-md md:top-[73px]",
        className
      )}
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center gap-4 mb-2">
          <Button variant="ghost" size="icon" asChild className="shrink-0 -ml-2">
            <Link href={backHref} aria-label="Back to lessons">
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>
          <div className="flex-1 min-w-0">
            {unitLabel && (
              <p className="text-xs text-muted-foreground truncate">{unitLabel}</p>
            )}
            <p className="font-semibold truncate text-foreground">{lessonTitle}</p>
          </div>
          <div className="text-xs text-muted-foreground shrink-0 tabular-nums">
            Step {currentStepIndex + 1} of {totalSteps}
          </div>
        </div>
        <div className="space-y-1 pl-10 md:pl-12">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
              initial={false}
              animate={{ width: `${progress}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            />
          </div>
          <p className="text-xs text-muted-foreground/80 text-center">{stepLabel}</p>
        </div>
      </div>
    </header>
  )
}
