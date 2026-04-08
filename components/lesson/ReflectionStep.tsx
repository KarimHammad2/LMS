"use client"

import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const MOODS = [
  { emoji: "🙂", id: "ok" },
  { emoji: "😐", id: "neutral" },
  { emoji: "😔", id: "down" },
  { emoji: "😠", id: "upset" },
] as const

export interface ReflectionStepProps {
  prompt: string
  placeholder: string
  value: string
  onChange: (value: string) => void
  selectedMood: string | null
  onMoodSelect: (id: string) => void
  onSave: () => void
  isSaved: boolean
  onContinue: () => void
}

export function ReflectionStep({
  prompt,
  placeholder,
  value,
  onChange,
  selectedMood,
  onMoodSelect,
  onSave,
  isSaved,
  onContinue,
}: ReflectionStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex w-full flex-col items-center px-4 pb-8 pt-14 md:pt-20"
    >
      <div className="w-full max-w-xl shrink-0 space-y-8 overflow-visible">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="scroll-mt-28 space-y-3 text-center"
        >
          <h2 className="wrap-break-word pt-1 text-2xl font-semibold leading-relaxed text-foreground md:text-3xl md:leading-relaxed">
            {prompt}
          </h2>
          <p className="text-sm text-muted-foreground">
            Take your time. There&apos;s no right or wrong answer — just reflect.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-3"
        >
          <p className="text-center text-sm text-muted-foreground">How does this land for you?</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {MOODS.map((m, index) => (
              <motion.button
                key={m.id}
                type="button"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + index * 0.05 }}
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onMoodSelect(m.id)}
                className={cn(
                  "flex h-14 w-14 items-center justify-center rounded-full border text-2xl transition-all duration-200",
                  selectedMood === m.id
                    ? "border-primary bg-primary/20 shadow-lg shadow-primary/20 ring-2 ring-primary"
                    : "border-border bg-card/60 hover:bg-card"
                )}
              >
                {m.emoji}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="relative"
        >
          <Textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="min-h-[220px] resize-none rounded-3xl border-border/50 bg-card/50 p-6 text-lg leading-relaxed placeholder:text-muted-foreground/50 focus:border-primary/50 focus:ring-2 focus:ring-primary/30"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col items-center gap-3"
        >
          <Button
            type="button"
            onClick={onSave}
            disabled={!value.trim() || isSaved}
            size="lg"
            className={cn(
              "rounded-full px-8 text-base transition-all",
              isSaved
                ? "bg-secondary text-secondary-foreground hover:bg-secondary"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
            )}
          >
            {isSaved ? (
              <>
                <CheckCircle2 className="mr-2 h-5 w-5" />
                Saved
              </>
            ) : (
              "Save your thoughts"
            )}
          </Button>

          <Button
            type="button"
            variant="outline"
            size="lg"
            className="rounded-full border-primary/30 px-8"
            onClick={onContinue}
            disabled={!isSaved}
          >
            Continue
          </Button>

          <p className="max-w-xs text-center text-xs text-muted-foreground/70">
            Your reflections stay private. This is your space.
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}
