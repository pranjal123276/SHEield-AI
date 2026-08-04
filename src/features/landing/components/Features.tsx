import { Shield, Brain, PhoneCall, MapPinned } from "lucide-react";
import Container from "@/components/layout/Container";
import FadeIn from "@/components/common/FadeIn";
const features = [
  {
    icon: Shield,
    title: "Smart SOS",
    description:
      "Send emergency alerts instantly with one tap or voice command.",
  },
  {
    icon: Brain,
    title: "AI Safety Assistant",
    description:
      "Get instant guidance for unsafe situations powered by AI.",
  },
  {
    icon: MapPinned,
    title: "Safe Journey",
    description:
      "Share your live location with trusted contacts during travel.",
  },
  {
    icon: PhoneCall,
    title: "Trusted Circle",
    description:
      "Notify your family and friends immediately during emergencies.",
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-white">
        <FadeIn delay={0.1}>
      <Container>
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">
            Powerful Safety Features
          </h2>

          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Everything a woman needs to stay safe,
            prepared and connected.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-5 inline-flex rounded-xl bg-blue-100 p-3">
                  <Icon className="text-blue-600" size={28} />
                </div>

                <h3 className="mb-3 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="text-slate-600">
                  {feature.description}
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