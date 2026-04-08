"use client"

import { motion } from "framer-motion"
import { PenLine } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export interface ThinkInInkStepProps {
  qualities: string
  improve: string
  onQualitiesChange: (value: string) => void
  onImproveChange: (value: string) => void
}

export function ThinkInInkStep({
  qualities,
  improve,
  onQualitiesChange,
  onImproveChange,
}: ThinkInInkStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="flex w-full flex-col items-center px-4 pb-8 pt-14 md:pt-20"
    >
      <div className="w-full max-w-lg space-y-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4 text-center"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/30 to-secondary/20">
            <PenLine className="h-7 w-7 text-primary" />
          </div>
          <h2 className="text-2xl font-semibold md:text-3xl">Think In Ink</h2>
          <p className="text-sm text-muted-foreground">
            A calm space to put your thoughts on paper — in your own words.
          </p>
        </motion.div>

        <div className="space-y-6 rounded-2xl border border-border/60 bg-card/40 p-6 md:p-8">
          <div className="space-y-3">
            <Label htmlFor="qualities" className="text-base font-medium">
              What personal qualities help you make positive choices?
            </Label>
            <Textarea
              id="qualities"
              value={qualities}
              onChange={(e) => onQualitiesChange(e.target.value)}
              placeholder="Jot down what comes to mind..."
              className="min-h-[120px] resize-none rounded-xl border-border/50 bg-background/50"
            />
          </div>
          <div className="space-y-3">
            <Label htmlFor="improve" className="text-base font-medium">
              What areas would you like to improve?
            </Label>
            <Textarea
              id="improve"
              value={improve}
              onChange={(e) => onImproveChange(e.target.value)}
              placeholder="Be honest with yourself — small steps count."
              className="min-h-[120px] resize-none rounded-xl border-border/50 bg-background/50"
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
