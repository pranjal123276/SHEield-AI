import Container from "@/components/layout/Container";
import { BookOpen, PlayCircle, Award, Dumbbell } from "lucide-react";
import FadeIn from "@/components/common/FadeIn";
const lessons = [
  {
    icon: BookOpen,
    title: "Interactive Lessons",
    description:
      "Learn practical self-defense techniques through step-by-step guides.",
  },
  {
    icon: PlayCircle,
    title: "Video Tutorials",
    description:
      "Watch easy-to-follow demonstrations from trained instructors.",
  },
  {
    icon: Dumbbell,
    title: "Practice Exercises",
    description:
      "Improve your confidence with guided practice sessions.",
  },
  {
    icon: Award,
    title: "Track Progress",
    description:
      "Complete modules and monitor your learning journey.",
  },
];

export default function SelfDefense() {
  return (
    <section className="bg-slate-50 py-24">
        <FadeIn delay={0.35}>
      <Container>
        <div className="mb-16 text-center">
          <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700">
            Self-Defense Learning
          </span>

          <h2 className="mt-6 text-4xl font-bold">
            Build Skills Before Emergencies
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Learn practical self-defense techniques, improve awareness,
            and gain confidence through interactive learning resources.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {lessons.map((lesson) => {
            const Icon = lesson.icon;

            return (
              <div
                key={lesson.title}
                className="rounded-2xl border p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-6 inline-flex rounded-xl bg-orange-100 p-3">
                  <Icon className="text-orange-600" size={30} />
                </div>

                <h3 className="mb-3 text-xl font-semibold">
                  {lesson.title}
                </h3>

                <p className="text-slate-600">
                  {lesson.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
      </FadeIn>
    </section>
  );
}