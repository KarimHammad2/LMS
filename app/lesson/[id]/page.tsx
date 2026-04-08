"use client"

import { useMemo, useState } from "react"
import { useParams } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { LessonStepper } from "@/components/lesson/LessonStepper"
import { VideoStep } from "@/components/lesson/VideoStep"
import { ConceptStep } from "@/components/lesson/ConceptStep"
import { ScenarioStep, type ScenarioResponse } from "@/components/lesson/ScenarioStep"
import { ReflectionStep } from "@/components/lesson/ReflectionStep"
import { GuidedThinkingStep } from "@/components/lesson/GuidedThinkingStep"
import { ThinkInInkStep } from "@/components/lesson/ThinkInInkStep"
import { InsightStep } from "@/components/lesson/InsightStep"
import { CompletionStep } from "@/components/lesson/CompletionStep"
import { findLessonContext, getNextLessonId } from "@/lib/mock-data"

const TOTAL_STEPS = 8

const lessonCopy = {
  video: {
    title: "Social Media & Self-Worth",
    subtitle: "A guided look at how online life can shape how we feel about ourselves.",
    /** MP4; swap per lesson when you have multiple assets */
    url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Lesson%2018%20Video%20Animation-DwE2JdFMPRsbIQhGxEU7nX7bNo2zqy.mp4",
    // posterUrl: "/your-thumbnail.jpg", // optional: real preview image (else VideoStep uses a gradient poster)
  },
  concept: {
    title: "What is Self-Awareness?",
    content:
      "Self-awareness means noticing your emotions, thoughts, and values — and understanding how they influence what you do. It helps you make choices that fit who you want to be.",
  },
  scenario:
    "Jamal posts a photo on social media and keeps checking how many likes it gets. When the response is slower than expected, his mood shifts.",
  reflection: {
    prompt: "How would you feel in this situation?",
    placeholder: "Write freely — a few words or a lot, both are okay.",
  },
  insight: {
    title: "What to Remember",
    body: "Social media can impact how we see ourselves. Being aware of your emotions helps you stay in control and protect your self-worth.",
  },
}

const STEP_LABELS = [
  "Watch",
  "Understand",
  "Connect",
  "Reflect",
  "Explore",
  "Think In Ink",
  "Takeaway",
  "Complete",
]

export default function LessonByIdPage() {
  const params = useParams()
  const idParam = params?.id
  const lessonId = Number(Array.isArray(idParam) ? idParam[0] : idParam)
  const safeId = Number.isFinite(lessonId) ? lessonId : 1

  const context = useMemo(() => findLessonContext(safeId), [safeId])
  const displayTitle = context?.lesson.title ?? "Social Media & Self-Worth"
  const unitLabel = context
    ? `Unit ${context.unit.id}: ${context.unit.title}`
    : "Guided lesson"

  const nextId = getNextLessonId(safeId)
  const nextHref = nextId ? `/lesson/${nextId}` : null

  const unitProgressLabel = useMemo(() => {
    if (!context) return "Your progress updates here."
    const { unit } = context
    const done = unit.lessons.filter((l) => l.status === "completed").length
    const bumped = Math.min(done + 1, unit.lessons.length)
    return `${unit.title}: ${bumped} of ${unit.lessons.length} lessons`
  }, [context])

  const [currentStep, setCurrentStep] = useState(0)
  const [videoStarted, setVideoStarted] = useState(false)
  const [scenarioResponse, setScenarioResponse] = useState<ScenarioResponse>(null)
  const [reflectionText, setReflectionText] = useState("")
  const [reflectionSaved, setReflectionSaved] = useState(false)
  const [reflectionMood, setReflectionMood] = useState<string | null>(null)
  const [guidedAnswers, setGuidedAnswers] = useState<Record<string, string>>({})
  const [qualities, setQualities] = useState("")
  const [improve, setImprove] = useState("")

  const canContinue = () => {
    switch (currentStep) {
      case 0:
        return videoStarted
      case 1:
        return true
      case 2:
        return scenarioResponse !== null
      case 3:
        return false
      case 4:
        return Object.values(guidedAnswers).some((v) => v.trim().length > 0)
      case 5:
        return qualities.trim().length > 0 || improve.trim().length > 0
      case 6:
        return true
      case 7:
        return false
      default:
        return false
    }
  }

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS - 1 && canContinue()) {
      setCurrentStep((s) => s + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep((s) => s - 1)
  }

  const handleGuidedChange = (id: string, value: string) => {
    setGuidedAnswers((prev) => ({ ...prev, [id]: value }))
  }

  const getFooterPrimaryLabel = () => {
    switch (currentStep) {
      case 0:
        return videoStarted ? "Continue" : "Play the video first"
      case 1:
        return "Continue"
      case 2:
        return "Continue"
      case 4:
        return "Continue"
      case 5:
        return "Continue"
      case 6:
        return "Continue"
      default:
        return "Continue"
    }
  }

  const showFooterContinue = currentStep !== 3 && currentStep !== 7

  return (
    <div className="min-h-screen bg-background pb-28 md:pb-10">
      <Navigation />

      <LessonStepper
        lessonTitle={displayTitle}
        unitLabel={unitLabel}
        currentStepIndex={currentStep}
        totalSteps={TOTAL_STEPS}
        stepLabel={STEP_LABELS[currentStep] ?? ""}
        backHref="/learn"
      />

      <main className="container mx-auto max-w-3xl px-4 pb-6 pt-6 md:pt-8">
        <AnimatePresence mode="wait">
          {currentStep === 0 && (
            <VideoStep
              key="v"
              title={lessonCopy.video.title}
              subtitle={lessonCopy.video.subtitle}
              videoUrl={lessonCopy.video.url}
              onEngaged={() => setVideoStarted(true)}
            />
          )}
          {currentStep === 1 && (
            <ConceptStep key="c" title={lessonCopy.concept.title} content={lessonCopy.concept.content} />
          )}
          {currentStep === 2 && (
            <ScenarioStep
              key="s"
              scenarioText={lessonCopy.scenario}
              username="jamal_official"
              selectedResponse={scenarioResponse}
              onResponse={setScenarioResponse}
            />
          )}
          {currentStep === 3 && (
            <ReflectionStep
              key="r"
              prompt={lessonCopy.reflection.prompt}
              placeholder={lessonCopy.reflection.placeholder}
              value={reflectionText}
              onChange={setReflectionText}
              selectedMood={reflectionMood}
              onMoodSelect={setReflectionMood}
              onSave={() => setReflectionSaved(true)}
              isSaved={reflectionSaved}
              onContinue={() => setCurrentStep(4)}
            />
          )}
          {currentStep === 4 && (
            <GuidedThinkingStep key="g" answers={guidedAnswers} onChange={handleGuidedChange} />
          )}
          {currentStep === 5 && (
            <ThinkInInkStep
              key="t"
              qualities={qualities}
              improve={improve}
              onQualitiesChange={setQualities}
              onImproveChange={setImprove}
            />
          )}
          {currentStep === 6 && (
            <InsightStep key="i" title={lessonCopy.insight.title} body={lessonCopy.insight.body} />
          )}
          {currentStep === 7 && (
            <CompletionStep
              key="done"
              lessonTitle={displayTitle}
              unitProgressLabel={unitProgressLabel}
              xpLabel="+15 XP toward your journey"
              nextLessonHref={nextHref}
            />
          )}
        </AnimatePresence>
      </main>

      <footer className="fixed bottom-16 left-0 right-0 z-30 border-t border-border/50 bg-background/85 backdrop-blur-xl safe-area-pb md:bottom-0">
        <div className="container mx-auto flex max-w-lg items-center justify-between gap-4 px-4 py-4">
          {currentStep === 0 ? (
            <Button variant="ghost" className="flex-1 rounded-full" asChild>
              <Link href="/learn">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Link>
            </Button>
          ) : (
            <Button variant="ghost" onClick={handleBack} className="flex-1 rounded-full">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          )}
          {showFooterContinue ? (
            <Button
              onClick={handleNext}
              disabled={!canContinue()}
              className="flex-1 rounded-full bg-primary text-primary-foreground transition-transform hover:bg-primary/90 active:scale-[0.98]"
            >
              {getFooterPrimaryLabel()}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <div className="flex-1" />
          )}
        </div>
      </footer>
    </div>
  )
}
