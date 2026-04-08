"use client"

import { motion } from "framer-motion"
import { BookOpen } from "lucide-react"

export interface ConceptStepProps {
  title: string
  content: string
}

export function ConceptStep({ title, content }: ConceptStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex min-h-[50vh] flex-col items-center justify-center px-4 pt-10 md:pt-14"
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
            transition={{ type: "spring", bounce: 0.5, delay: 0.1 }}
            className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/20"
          >
            <BookOpen className="h-8 w-8 text-primary" />
          </motion.div>
          <h2 className="text-balance text-2xl font-semibold md:text-3xl">{title}</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="rounded-3xl border border-border bg-card p-6 md:p-8">
            <p className="text-center text-lg leading-relaxed text-foreground/90">{content}</p>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center text-sm text-muted-foreground"
        >
          Let&apos;s see what this looks like in real life...
        </motion.p>
      </div>
    </motion.div>
  )
}
