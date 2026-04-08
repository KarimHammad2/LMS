"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, X, ChevronRight, Calendar, Save, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Navigation } from "@/components/navigation"
import { journalEntries, moodEmojis } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const moodColors: Record<string, string> = {
  proud: "bg-secondary/20 text-secondary",
  grateful: "bg-primary/20 text-primary",
  anxious: "bg-accent/20 text-accent",
  happy: "bg-chart-5/20 text-chart-5",
  sad: "bg-chart-4/20 text-chart-4",
}

const writingPrompts = [
  "What made you feel proud today?",
  "Describe a moment when you felt understood.",
  "What triggers your emotions the most?",
  "Write about a time you helped someone.",
  "What are you grateful for right now?",
]

export default function JournalPage() {
  const [isWriting, setIsWriting] = useState(false)
  const [selectedEntry, setSelectedEntry] = useState<number | null>(null)
  const [newEntryText, setNewEntryText] = useState("")
  const [selectedMood, setSelectedMood] = useState<string | null>(null)
  const [currentPrompt] = useState(writingPrompts[Math.floor(Math.random() * writingPrompts.length)])

  const selectedJournalEntry = journalEntries.find(e => e.id === selectedEntry)

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <Navigation />

      <main className="container mx-auto px-4 pt-6 md:pt-24">
        {/* Header */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl md:text-3xl font-bold">My Journal</h1>
            <Button
              onClick={() => setIsWriting(true)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Entry
            </Button>
          </div>
          <p className="text-muted-foreground">
            A safe space for your thoughts and reflections.
          </p>
        </motion.section>

        {/* Journal Entries */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {journalEntries.map((entry, index) => (
              <motion.button
                key={entry.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -4 }}
                onClick={() => setSelectedEntry(entry.id)}
                className="text-left bg-card border border-border rounded-2xl p-5 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{entry.date}</span>
                  <span className={cn(
                    "ml-auto text-xs px-2 py-0.5 rounded-full capitalize",
                    moodColors[entry.mood] || "bg-muted text-muted-foreground"
                  )}>
                    {entry.mood}
                  </span>
                </div>
                <h3 className="font-medium mb-2 text-sm text-primary">{entry.prompt}</h3>
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {entry.preview}
                </p>
                <div className="mt-4 flex items-center text-primary text-sm font-medium">
                  Read more
                  <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </motion.button>
            ))}
          </div>
        </motion.section>

        {/* Empty State */}
        {journalEntries.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No entries yet</h3>
            <p className="text-muted-foreground mb-4">
              Start writing to capture your thoughts and feelings.
            </p>
            <Button onClick={() => setIsWriting(true)} className="bg-primary hover:bg-primary/90">
              Write Your First Entry
            </Button>
          </motion.div>
        )}
      </main>

      {/* New Entry Modal */}
      <AnimatePresence>
        {isWriting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setIsWriting(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card border border-border rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">New Journal Entry</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsWriting(false)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Prompt */}
              <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 mb-6">
                <p className="text-sm text-muted-foreground mb-1">{"Today's Prompt"}</p>
                <p className="font-medium text-primary">{currentPrompt}</p>
              </div>

              {/* Mood Selector */}
              <div className="mb-6">
                <p className="text-sm text-muted-foreground mb-3">{"How are you feeling?"}</p>
                <div className="flex items-center gap-2 flex-wrap">
                  {moodEmojis.map((mood) => (
                    <motion.button
                      key={mood.label}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedMood(mood.label)}
                      className={cn(
                        "w-11 h-11 rounded-full flex items-center justify-center text-xl transition-all",
                        selectedMood === mood.label
                          ? "bg-primary/20 ring-2 ring-primary"
                          : "bg-muted hover:bg-muted/80"
                      )}
                      title={mood.label}
                    >
                      {mood.emoji}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Text Area */}
              <div className="mb-6">
                <Textarea
                  value={newEntryText}
                  onChange={(e) => setNewEntryText(e.target.value)}
                  placeholder="Write your thoughts here..."
                  className="min-h-[200px] bg-background border-border rounded-xl p-4 resize-none focus:ring-2 focus:ring-primary/50"
                />
                <div className="text-right mt-2 text-xs text-muted-foreground">
                  {newEntryText.length} characters
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setIsWriting(false)}
                >
                  Cancel
                </Button>
                <Button
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                  disabled={!newEntryText.trim()}
                  onClick={() => {
                    // Mock save
                    setIsWriting(false)
                    setNewEntryText("")
                    setSelectedMood(null)
                  }}
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Entry
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* View Entry Modal */}
      <AnimatePresence>
        {selectedEntry && selectedJournalEntry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedEntry(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card border border-border rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{selectedJournalEntry.date}</span>
                  <span className={cn(
                    "text-xs px-2 py-0.5 rounded-full capitalize",
                    moodColors[selectedJournalEntry.mood] || "bg-muted text-muted-foreground"
                  )}>
                    {selectedJournalEntry.mood}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSelectedEntry(null)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 mb-6">
                <p className="text-sm text-muted-foreground mb-1">Prompt</p>
                <p className="font-medium text-primary">{selectedJournalEntry.prompt}</p>
              </div>

              <div className="prose prose-invert max-w-none">
                <p className="text-foreground/90 leading-relaxed">
                  {selectedJournalEntry.fullText}
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-border">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => setSelectedEntry(null)}
                >
                  Close
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
