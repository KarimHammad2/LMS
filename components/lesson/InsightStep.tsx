"use client"

import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"

export interface InsightStepProps {
  title: string
  body: string
}

export function InsightStep({ title, body }: InsightStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex w-full flex-col items-center px-4 pb-8 pt-14 md:pt-20"
    >
      <div className="w-full max-w-lg space-y-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.45, delay: 0.15 }}
            className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-secondary/25 to-accent/20"
          >
            <Sparkles className="h-10 w-10 text-secondary" />
          </motion.div>
          <h2 className="text-2xl font-semibold md:text-3xl">{title}</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-lg shadow-black/5">
            <p className="text-center text-lg leading-relaxed text-foreground/95">{body}</p>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="text-center text-sm text-muted-foreground"
        >
          Carry this with you — you&apos;re building real self-awareness.
        </motion.p>
      </div>
    </motion.div>
  )
}
