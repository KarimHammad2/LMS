"use client"

import { motion } from "framer-motion"
import { Sparkles, PenLine, Flame, Heart, Zap, Lock, Trophy, TrendingUp, Calendar } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Navigation } from "@/components/navigation"
import { curriculum, badges, student } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const badgeIcons: Record<string, React.ElementType> = {
  sparkles: Sparkles,
  pencil: PenLine,
  flame: Flame,
  heart: Heart,
  zap: Zap,
}

export default function ProgressPage() {
  const totalLessons = curriculum.reduce((acc, unit) => acc + unit.lessons.length, 0)
  const completedLessons = curriculum.reduce(
    (acc, unit) => acc + unit.lessons.filter(l => l.status === "completed").length,
    0
  )
  const overallProgress = Math.round((completedLessons / totalLessons) * 100)
  const earnedBadges = badges.filter(b => b.earned).length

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
          <h1 className="text-2xl md:text-3xl font-bold mb-2">Your Progress</h1>
          <p className="text-muted-foreground">
            Track your growth and celebrate your achievements.
          </p>
        </motion.section>

        {/* Overall Stats */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="bg-gradient-to-br from-primary/20 via-card to-secondary/20 border border-primary/20 rounded-2xl p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-2">
                  <Trophy className="w-6 h-6 text-primary" />
                </div>
                <div className="text-2xl font-bold">{overallProgress}%</div>
                <div className="text-xs text-muted-foreground">Overall Progress</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-2">
                  <Flame className="w-6 h-6 text-accent" />
                </div>
                <div className="text-2xl font-bold">{student.streak}</div>
                <div className="text-xs text-muted-foreground">Day Streak</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-2">
                  <Sparkles className="w-6 h-6 text-secondary" />
                </div>
                <div className="text-2xl font-bold">{earnedBadges}</div>
                <div className="text-xs text-muted-foreground">Badges Earned</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-chart-4/20 flex items-center justify-center mx-auto mb-2">
                  <TrendingUp className="w-6 h-6 text-chart-4" />
                </div>
                <div className="text-2xl font-bold">{completedLessons}</div>
                <div className="text-xs text-muted-foreground">Lessons Done</div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Unit Progress */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-xl font-semibold mb-4">Unit Progress</h2>
          <div className="space-y-4">
            {curriculum.map((unit, index) => {
              const completedInUnit = unit.lessons.filter(l => l.status === "completed").length
              const progress = Math.round((completedInUnit / unit.lessons.length) * 100)
              
              return (
                <motion.div
                  key={unit.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="bg-card border border-border rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${unit.color} flex items-center justify-center`}>
                        <span className="text-white font-bold text-sm">{unit.id}</span>
                      </div>
                      <div>
                        <h3 className="font-semibold">{unit.title}</h3>
                        <p className="text-xs text-muted-foreground">
                          {completedInUnit}/{unit.lessons.length} lessons completed
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={cn(
                        "text-lg font-bold",
                        progress === 100 ? "text-secondary" : 
                        progress > 0 ? "text-primary" : "text-muted-foreground"
                      )}>
                        {progress}%
                      </span>
                    </div>
                  </div>
                  <Progress value={progress} className="h-2" />
                </motion.div>
              )
            })}
          </div>
        </motion.section>

        {/* Badges */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-xl font-semibold mb-4">Badges & Achievements</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {badges.map((badge, index) => {
              const Icon = badgeIcons[badge.icon] || Sparkles
              
              return (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * index }}
                  whileHover={{ scale: badge.earned ? 1.05 : 1 }}
                  className={cn(
                    "relative bg-card border rounded-2xl p-5 text-center transition-all",
                    badge.earned 
                      ? "border-primary/30 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10" 
                      : "border-border opacity-50"
                  )}
                >
                  {!badge.earned && (
                    <div className="absolute top-3 right-3">
                      <Lock className="w-4 h-4 text-muted-foreground" />
                    </div>
                  )}
                  
                  <div className={cn(
                    "w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3",
                    badge.earned 
                      ? "bg-gradient-to-br from-primary to-secondary" 
                      : "bg-muted"
                  )}>
                    <Icon className={cn(
                      "w-7 h-7",
                      badge.earned ? "text-primary-foreground" : "text-muted-foreground"
                    )} />
                  </div>
                  
                  <h3 className={cn(
                    "font-semibold text-sm mb-1",
                    !badge.earned && "text-muted-foreground"
                  )}>
                    {badge.title}
                  </h3>
                  
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                    {badge.description}
                  </p>
                  
                  {badge.earned && badge.earnedDate && (
                    <div className="flex items-center justify-center gap-1 text-xs text-primary">
                      <Calendar className="w-3 h-3" />
                      {badge.earnedDate}
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>
        </motion.section>
      </main>
    </div>
  )
}
