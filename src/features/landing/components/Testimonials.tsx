import Container from "@/components/layout/Container";
import { Star } from "lucide-react";
import FadeIn from "@/components/common/FadeIn";
const testimonials = [
  {
    name: "Priya Sharma",
    role: "College Student",
    message:
      "The AI guidance and Safe Journey feature make me feel more confident while traveling alone.",
  },
  {
    name: "Ananya Patel",
    role: "Software Engineer",
    message:
      "Having my trusted contacts instantly notified during emergencies gives me peace of mind.",
  },
  {
    name: "Neha Verma",
    role: "Working Professional",
    message:
      "The combination of safety, wellness, and self-defense learning makes this platform unique.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-slate-50 py-24">
        <FadeIn delay={0.5}>
      <Container>
        <div className="mb-16 text-center">
          <span className="rounded-full bg-yellow-100 px-4 py-2 text-sm font-semibold text-yellow-700">
            Testimonials
          </span>

          <h2 className="mt-6 text-4xl font-bold">
            What Users Say
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Our goal is to help women feel safer, more confident, and
            better prepared in everyday life.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl bg-white p-8 shadow transition hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mb-4 flex gap-1">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="mb-6 text-slate-600">
                {item.message}
              </p>

              <h3 className="font-semibold">
                {item.name}
              </h3>

              <p className="text-sm text-slate-500">
                {item.role}
              </p>
            </div>
          ))}
        </div>
      </Container>
      </FadeIn>
    </section>
  );
}