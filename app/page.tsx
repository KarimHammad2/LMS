"use client"

import { motion } from "framer-motion"
import { ArrowRight, Sparkles, TrendingUp, Lock, Brain, Target, Users, Heart, Compass } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Navigation } from "@/components/navigation"
import { student, curriculum, currentLesson } from "@/lib/mock-data"
import Link from "next/link"
import { cn } from "@/lib/utils"

const unitIcons: Record<number, React.ReactNode> = {
  1: <Brain className="w-5 h-5" />,
  2: <Target className="w-5 h-5" />,
  3: <Users className="w-5 h-5" />,
  4: <Heart className="w-5 h-5" />,
  5: <Compass className="w-5 h-5" />,
}

export default function DashboardPage() {
  const currentUnit = curriculum.find(u => u.id === currentLesson.unitId)
  const currentUnitProgress = currentUnit 
    ? Math.round((currentUnit.lessons.filter(l => l.status === "completed").length / currentUnit.lessons.length) * 100)
    : 0

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-6 md:pt-24">
        {/* Welcome Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl md:text-3xl font-bold mb-2">
            Welcome back, {student.name} <span className="inline-block animate-wave">👋</span>
          </h1>
          <p className="text-muted-foreground">
            {"Let's continue your journey of self-discovery."}
          </p>
        </motion.section>

        {/* Current Progress Card */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-card to-secondary/20 border border-primary/20 p-6">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-secondary/10 rounded-full blur-2xl" />
            
            <div className="relative">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium text-primary">Continue Learning</span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold mb-1">
                    Unit {currentUnit?.id}: {currentUnit?.title}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Lesson: {currentLesson.lessonTitle}
                  </p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-card/50 rounded-full">
                  <TrendingUp className="w-4 h-4 text-secondary" />
                  <span className="text-sm font-semibold">{currentUnitProgress}%</span>
                </div>
              </div>

              <div className="mb-4">
                <Progress value={currentUnitProgress} className="h-3" />
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild className="flex-1 sm:flex-none bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Link href={`/lesson/${currentLesson.lessonId}`}>
                    {"Let's continue"}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="flex-1 sm:flex-none border-border hover:bg-muted">
                  <Link href="/learn">
                    View All Lessons
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Stats Row */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-3 gap-4 mb-8"
        >
          <div className="bg-card rounded-2xl border border-border p-4 text-center">
            <div className="text-2xl font-bold text-accent">{student.streak}</div>
            <div className="text-xs text-muted-foreground">Day Streak</div>
          </div>
          <div className="bg-card rounded-2xl border border-border p-4 text-center">
            <div className="text-2xl font-bold text-primary">3</div>
            <div className="text-xs text-muted-foreground">Badges Earned</div>
          </div>
          <div className="bg-card rounded-2xl border border-border p-4 text-center">
            <div className="text-2xl font-bold text-secondary">4</div>
            <div className="text-xs text-muted-foreground">Lessons Done</div>
          </div>
        </motion.section>

        {/* Units Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Your Learning Path</h2>
            <Link 
              href="/learn" 
              className="text-sm text-primary hover:text-primary/80 transition-colors"
            >
              View All
            </Link>
          </div>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {curriculum.map((unit, index) => {
              const completedLessons = unit.lessons.filter(l => l.status === "completed").length
              const progress = Math.round((completedLessons / unit.lessons.length) * 100)
              const hasCurrent = unit.lessons.some(l => l.status === "current")
              const isLocked = unit.lessons.every(l => l.status === "locked")

              return (
                <motion.div
                  key={unit.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <Link 
                    href={isLocked ? "#" : "/learn"}
                    className={cn(
                      "block bg-card rounded-2xl border p-5 transition-all duration-300",
                      isLocked 
                        ? "border-border/50 opacity-60 cursor-not-allowed" 
                        : "border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br",
                        unit.color
                      )}>
                        {unitIcons[unit.id]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold mb-1 truncate">{unit.title}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                          {unit.description}
                        </p>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">
                            {completedLessons}/{unit.lessons.length} lessons
                          </span>
                          <span className="font-medium">{progress}%</span>
                        </div>
                        <Progress value={progress} className="h-1.5 mt-2" />
                      </div>
                    </div>
                    {isLocked && (
                      <div className="flex items-center gap-1.5 mt-4 text-xs text-muted-foreground">
                        <Lock className="w-3 h-3" />
                        Locked
                      </div>
                    )}
                    {hasCurrent && (
                      <div className="flex items-center gap-1.5 mt-4 text-xs text-primary">
                        <Sparkles className="w-3 h-3" />
                        In Progress
                      </div>
                    )}
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </motion.section>
      </main>
    </div>
  )
}
