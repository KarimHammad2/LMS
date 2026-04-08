"use client"

import { motion } from "framer-motion"
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

export type ScenarioResponse = "yes" | "not-really" | null

export interface ScenarioStepProps {
  scenarioText: string
  username: string
  selectedResponse: ScenarioResponse
  onResponse: (response: "yes" | "not-really") => void
}

export function ScenarioStep({
  scenarioText,
  username,
  selectedResponse,
  onResponse,
}: ScenarioStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex min-h-[60vh] flex-col items-center justify-center space-y-8 px-4"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-3 text-center"
      >
        <span className="inline-block rounded-full bg-accent/20 px-4 py-1.5 text-sm font-medium text-accent">
          Real-life scenario
        </span>
        <p className="mx-auto max-w-md text-balance text-xl font-semibold leading-relaxed md:text-2xl">
          {scenarioText}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-sm"
      >
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-black/10">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10 border-2 border-primary">
                <AvatarFallback className="bg-gradient-to-br from-primary to-secondary font-semibold text-primary-foreground">
                  {username.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-semibold">{username}</p>
                <p className="text-xs text-muted-foreground">Just now</p>
              </div>
            </div>
            <button type="button" className="text-muted-foreground transition-colors hover:text-foreground">
              <MoreHorizontal className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20">
            <span className="text-7xl">📸</span>
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
          </div>

          <div className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  className="text-muted-foreground transition-colors hover:text-destructive"
                >
                  <Heart className="h-6 w-6" />
                </motion.button>
                <button type="button" className="text-muted-foreground hover:text-foreground">
                  <MessageCircle className="h-6 w-6" />
                </button>
                <button type="button" className="text-muted-foreground hover:text-foreground">
                  <Send className="h-6 w-6" />
                </button>
              </div>
              <button type="button" className="text-muted-foreground hover:text-foreground">
                <Bookmark className="h-6 w-6" />
              </button>
            </div>
            <motion.div
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="mb-2"
            >
              <span className="text-sm font-semibold">23 likes</span>
            </motion.div>
            <p className="text-sm">
              <span className="font-semibold">{username}</span>{" "}
              <span className="text-muted-foreground">New day, new vibes</span>
            </p>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-center text-sm text-muted-foreground"
        >
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            Checking for new likes...
          </span>
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="space-y-4 pt-4 text-center"
      >
        <p className="text-lg font-medium">Have you ever felt this?</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            variant={selectedResponse === "yes" ? "default" : "outline"}
            size="lg"
            className="rounded-full px-8 transition-all"
            onClick={() => onResponse("yes")}
          >
            Yes
          </Button>
          <Button
            variant={selectedResponse === "not-really" ? "default" : "outline"}
            size="lg"
            className="rounded-full px-8 transition-all"
            onClick={() => onResponse("not-really")}
          >
            Not really
          </Button>
        </div>
      </motion.div>
    </motion.div>
  )
}
