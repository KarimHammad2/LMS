export const student = {
  name: "Jamal",
  avatar: "/avatars/jamal.jpg",
  grade: "8th Grade",
  streak: 12,
}

export type LessonStatus = "completed" | "current" | "available" | "locked"

export interface Lesson {
  id: number
  title: string
  status: LessonStatus
}

export interface Unit {
  id: number
  title: string
  description: string
  color: string
  lessons: Lesson[]
}

export const curriculum: Unit[] = [
  {
    id: 1,
    title: "Self-Awareness",
    description: "Understand your emotions, thoughts, and values",
    color: "from-purple-500 to-violet-600",
    lessons: [
      { id: 1, title: "My Attitude Determines Everything (MADE)", status: "completed" },
      { id: 2, title: "What Triggers You?", status: "completed" },
      { id: 3, title: "Loving On My Selfie", status: "completed" },
      { id: 4, title: "Know Your Strengths and Own Them", status: "completed" },
      { id: 5, title: "Exploring Your Needs and Values", status: "current" },
    ],
  },
  {
    id: 2,
    title: "Self-Management",
    description: "Learn to regulate emotions and behaviors",
    color: "from-teal-500 to-cyan-600",
    lessons: [
      { id: 6, title: "Check Yourself Before You Wreck Yourself", status: "available" },
      { id: 7, title: "How Your Behavior Impacts Others", status: "locked" },
      { id: 8, title: "I Will Live Stress Free", status: "locked" },
      { id: 9, title: "S.M.A.R.T. Goals", status: "locked" },
      { id: 10, title: "Beating the Odds", status: "locked" },
    ],
  },
  {
    id: 3,
    title: "Social Awareness",
    description: "Develop empathy and understand social norms",
    color: "from-orange-500 to-amber-600",
    lessons: [
      { id: 11, title: "Show Me That You Care", status: "locked" },
      { id: 12, title: "It's Giving Gratitude", status: "locked" },
      { id: 13, title: "Put Some Respect On My Name", status: "locked" },
      { id: 14, title: "Don't Believe The Hype", status: "locked" },
      { id: 15, title: "Standing For What You Believe In", status: "locked" },
    ],
  },
  {
    id: 4,
    title: "Relationship Skills",
    description: "Build healthy relationships and communicate effectively",
    color: "from-pink-500 to-rose-600",
    lessons: [
      { id: 16, title: "The Road to Healthy Relationships", status: "locked" },
      { id: 17, title: "Catchin' Feelings", status: "locked" },
      { id: 18, title: "Who's Side Are You On?", status: "locked" },
      { id: 19, title: "Say What You Mean", status: "locked" },
      { id: 20, title: "Resolving Conflict", status: "locked" },
    ],
  },
  {
    id: 5,
    title: "Responsible Decision Making",
    description: "Make ethical and constructive choices",
    color: "from-emerald-500 to-green-600",
    lessons: [
      { id: 21, title: "My Life...My Decisions", status: "locked" },
      { id: 22, title: "Your Identity and the Choices You Make", status: "locked" },
      { id: 23, title: "Owning My Actions", status: "locked" },
      { id: 24, title: "Be a Leader", status: "locked" },
      { id: 25, title: "Take a Look in the Mirror", status: "locked" },
    ],
  },
]

export const currentLesson = {
  unitId: 1,
  unitTitle: "Self-Awareness",
  lessonId: 5,
  lessonTitle: "Exploring Your Needs and Values",
}

/** Resolve a lesson and its unit from the curriculum, or null if id is unknown. */
export function findLessonContext(lessonId: number): { unit: Unit; lesson: Lesson } | null {
  for (const unit of curriculum) {
    const lesson = unit.lessons.find((l) => l.id === lessonId)
    if (lesson) return { unit, lesson }
  }
  return null
}

/** Next lesson id in global order (1–25), or null if none. */
export function getNextLessonId(lessonId: number): number | null {
  const ordered = curriculum.flatMap((u) => u.lessons).sort((a, b) => a.id - b.id)
  const i = ordered.findIndex((l) => l.id === lessonId)
  if (i === -1 || i >= ordered.length - 1) return null
  return ordered[i + 1].id
}

export const journalEntries = [
  {
    id: 1,
    date: "April 5, 2026",
    prompt: "What made you feel proud today?",
    preview: "I stood up for a classmate when others were making fun of them...",
    mood: "proud",
    fullText: "I stood up for a classmate when others were making fun of them. It was scary at first, but I felt really good about it after. My heart was racing but I knew it was the right thing to do.",
  },
  {
    id: 2,
    date: "April 3, 2026",
    prompt: "Describe a moment when you felt understood.",
    preview: "My older sister actually listened to me when I was upset about...",
    mood: "grateful",
    fullText: "My older sister actually listened to me when I was upset about my grades. She didn't judge me or tell me what to do, she just listened. It meant a lot.",
  },
  {
    id: 3,
    date: "April 1, 2026",
    prompt: "What triggers your emotions the most?",
    preview: "When people don't text me back, I start thinking they're mad...",
    mood: "anxious",
    fullText: "When people don't text me back, I start thinking they're mad at me or don't want to be friends anymore. I know it's probably not true but my brain goes there automatically.",
  },
]

export const badges = [
  {
    id: 1,
    title: "Self Awareness Starter",
    description: "Completed your first Self Awareness lesson",
    icon: "sparkles",
    earned: true,
    earnedDate: "March 28, 2026",
  },
  {
    id: 2,
    title: "Reflection Master",
    description: "Wrote 5 journal entries",
    icon: "pencil",
    earned: true,
    earnedDate: "April 2, 2026",
  },
  {
    id: 3,
    title: "Streak Champion",
    description: "Maintained a 7-day learning streak",
    icon: "flame",
    earned: true,
    earnedDate: "April 4, 2026",
  },
  {
    id: 4,
    title: "Empathy Explorer",
    description: "Complete all Social Awareness lessons",
    icon: "heart",
    earned: false,
    earnedDate: null,
  },
  {
    id: 5,
    title: "Decision Dynamo",
    description: "Make 10 thoughtful choices in lessons",
    icon: "zap",
    earned: false,
    earnedDate: null,
  },
]

export const moodEmojis = [
  { emoji: "😊", label: "Happy" },
  { emoji: "😔", label: "Sad" },
  { emoji: "😤", label: "Frustrated" },
  { emoji: "😰", label: "Anxious" },
  { emoji: "🤔", label: "Thoughtful" },
  { emoji: "😌", label: "Calm" },
]
