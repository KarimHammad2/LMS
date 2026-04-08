import { redirect } from "next/navigation"
import { currentLesson } from "@/lib/mock-data"

export default function LessonIndexPage() {
  redirect(`/lesson/${currentLesson.lessonId}`)
}
