"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Check, Lock, ChevronRight, Play } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { curriculum, student, type Lesson } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

function LessonItem({ lesson, unitColor }: { lesson: Lesson; unitColor: string }) {
  const isLocked = lesson.status === "locked"
  const isCompleted = lesson.status === "completed"
  const isCurrent = lesson.status === "current"

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className={cn(
        "relative flex items-center gap-4 p-4 rounded-xl transition-all duration-300",
        isLocked && "opacity-50",
        isCurrent && "bg-primary/10 border border-primary/30",
        !isLocked && !isCurrent && "hover:bg-muted/50"
      )}
    >
      {/* Status indicator */}
      <div
        className={cn(
          "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
          isCompleted && `bg-gradient-to-br ${unitColor}`,
          isCurrent && "bg-primary animate-pulse",
          !isCompleted && !isCurrent && "bg-muted border-2 border-border"
        )}
      >
        {isCompleted && <Check className="w-5 h-5 text-white" />}
        {isCurrent && <Play className="w-4 h-4 text-primary-foreground ml-0.5" />}
        {isLocked && <Lock className="w-4 h-4 text-muted-foreground" />}
        {lesson.status === "available" && (
          <span className="w-2 h-2 rounded-full bg-foreground" />
        )}
      </div>

      {/* Lesson info */}
      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "font-medium truncate",
            isLocked && "text-muted-foreground",
            isCurrent && "text-foreground"
          )}
        >
          {lesson.title}
        </p>
        {isCurrent && (
          <p className="text-sm text-primary mt-0.5">Continue your journey</p>
        )}
      </div>

      {/* Action */}
      {!isLocked && (
        <Link
          href={`/lesson/${lesson.id}`}
          className={cn(
            "shrink-0 p-2 rounded-lg transition-colors",
            isCurrent
              ? "bg-primary text-primary-foreground hover:bg-primary/90"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          )}
        >
          <ChevronRight className="w-5 h-5" />
        </Link>
      )}
    </motion.div>
  )
}

export default function LearnPage() {
  const totalLessons = curriculum.reduce((acc, unit) => acc + unit.lessons.length, 0)
  const completedLessons = curriculum.reduce(
    (acc, unit) => acc + unit.lessons.filter((l) => l.status === "completed").length,
    0
  )

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-24 pb-32 md:pb-12 px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Your Learning Journey
            </h1>
            <p className="text-muted-foreground text-lg">
              {completedLessons} of {totalLessons} lessons completed
            </p>
          </motion.div>

          {/* Progress overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-10"
          >
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(completedLessons / totalLessons) * 100}%` }}
                transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full"
              />
            </div>
          </motion.div>

          {/* Units */}
          <div className="space-y-8">
            {curriculum.map((unit, unitIndex) => {
              const completedInUnit = unit.lessons.filter(
                (l) => l.status === "completed"
              ).length
              const hasCurrent = unit.lessons.some((l) => l.status === "current")

              return (
                <motion.div
                  key={unit.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + unitIndex * 0.1 }}
                  className="relative"
                >
                  {/* Connector line */}
                  {unitIndex < curriculum.length - 1 && (
                    <div className="absolute left-7 top-full h-8 w-0.5 bg-border" />
                  )}

                  {/* Unit header */}
                  <div
                    className={cn(
                      "flex items-center gap-4 mb-4 p-4 rounded-2xl",
                      hasCurrent
                        ? "bg-gradient-to-r from-primary/20 to-transparent"
                        : "bg-muted/30"
                    )}
                  >
                    <div
                      className={cn(
                        "w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white font-bold text-xl",
                        unit.color
                      )}
                    >
                      {unit.id}
                    </div>
                    <div className="flex-1">
                      <h2 className="text-xl font-bold">{unit.title}</h2>
                      <p className="text-sm text-muted-foreground">
                        {completedInUnit}/{unit.lessons.length} lessons
                      </p>
                    </div>
                  </div>

                  {/* Lessons */}
                  <div className="ml-4 border-l-2 border-border pl-6 space-y-1">
                    {unit.lessons.map((lesson, lessonIndex) => (
                      <motion.div
                        key={lesson.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + unitIndex * 0.1 + lessonIndex * 0.05 }}
                      >
                        <LessonItem lesson={lesson} unitColor={unit.color} />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Encouragement */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-12 text-center"
          >
            <p className="text-muted-foreground">
              Keep going, {student.name}! You&apos;re making great progress.
            </p>
          </motion.div>
        </div>
      </main>
    </div>
  )
}
