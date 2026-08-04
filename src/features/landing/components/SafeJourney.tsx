import Container from "@/components/layout/Container";
import { MapPinned, Navigation, Clock3, ShieldCheck } from "lucide-react";
import FadeIn from "@/components/common/FadeIn";
const journeyFeatures = [
  {
    icon: Navigation,
    title: "Live Route Tracking",
    description:
      "Share your live journey with trusted contacts in real time.",
  },
  {
    icon: MapPinned,
    title: "Location Sharing",
    description:
      "Your selected contacts can monitor your trip until you arrive safely.",
  },
  {
    icon: Clock3,
    title: "Arrival Monitoring",
    description:
      "If you don't reach your destination on time, emergency alerts can be triggered.",
  },
  {
    icon: ShieldCheck,
    title: "Safe Travel",
    description:
      "Designed to provide confidence while travelling alone, day or night.",
  },
];

export default function SafeJourney() {
  return (
    <section className="bg-slate-50 py-24">
        <FadeIn delay={0.25}>
      <Container>
        <div className="mb-16 text-center">
          <span className="rounded-full bg-cyan-100 px-4 py-2 text-sm font-semibold text-cyan-700">
            Safe Journey
          </span>

          <h2 className="mt-6 text-4xl font-bold">
            Travel With Confidence
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Share your journey, let trusted contacts monitor your trip,
            and receive additional protection until you safely reach
            your destination.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {journeyFeatures.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl bg-white p-8 shadow transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-6 inline-flex rounded-xl bg-cyan-100 p-3">
                  <Icon className="text-cyan-600" size={30} />
                </div>

                <h3 className="mb-3 text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="text-slate-600">
                  {item.description}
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