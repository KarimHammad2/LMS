"use client"

import { motion } from "framer-motion"
import { MessageCircle } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"

const QUESTIONS = [
  {
    id: "q1",
    text: "Why do you think social media affects emotions?",
  },
  {
    id: "q2",
    text: "Have you experienced something similar?",
  },
] as const

export interface GuidedThinkingStepProps {
  answers: Record<string, string>
  onChange: (id: string, value: string) => void
}

export function GuidedThinkingStep({ answers, onChange }: GuidedThinkingStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex w-full flex-col items-center px-4 pb-8 pt-14 md:pt-20"
    >
      <div className="w-full max-w-lg shrink-0 space-y-8 overflow-visible">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="scroll-mt-28 space-y-3 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium text-primary">
            <MessageCircle className="h-4 w-4 shrink-0" />
            Guided thinking
          </span>
          <h2 className="wrap-break-word pt-1 text-2xl font-semibold leading-relaxed text-foreground md:text-3xl md:leading-relaxed">
            Go a little deeper
          </h2>
          <p className="text-sm text-muted-foreground">
            There&apos;s no right or wrong — write what feels true for you.
          </p>
        </motion.div>

        <div className="space-y-6">
          {QUESTIONS.map((q, index) => (
            <motion.div
              key={q.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 + index * 0.1 }}
              className="space-y-3"
            >
              <label className="block text-base font-medium text-foreground" htmlFor={q.id}>
                {q.text}
              </label>
              <Textarea
                id={q.id}
                value={answers[q.id] || ""}
                onChange={(e) => onChange(q.id, e.target.value)}
                placeholder="Write freely..."
                className="min-h-[120px] resize-none rounded-2xl border-border/50 bg-card/50 p-4 text-base leading-relaxed placeholder:text-muted-foreground/50 focus:border-primary/50 focus:ring-2 focus:ring-primary/30"
              />
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-xs text-muted-foreground/70"
        >
          Pause whenever you need. This is your space.
        </motion.p>
      </div>
    </motion.div>
  )
}
