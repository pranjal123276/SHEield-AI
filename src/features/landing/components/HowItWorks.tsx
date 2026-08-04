import {
  ShieldCheck,
  MapPinned,
  BellRing,
  Smartphone,
} from "lucide-react";

import Container from "@/components/layout/Container";

const steps = [
  {
    icon: Smartphone,
    title: "Install SHEield AI",
    description:
      "Download the app or install it as a Progressive Web App on your device.",
  },
  {
    icon: ShieldCheck,
    title: "Create Your Safety Profile",
    description:
      "Add emergency contacts, enable voice activation and configure your trusted circle.",
  },
  {
    icon: MapPinned,
    title: "Stay Protected",
    description:
      "Use Safe Journey, AI Assistant and self-defense learning whenever needed.",
  },
  {
    icon: BellRing,
    title: "Emergency Support",
    description:
      "Trigger Smart SOS instantly to notify your trusted contacts with your live location.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-slate-50 py-24">
      <Container>
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold">
            How SHEield AI Works
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Stay safe in four simple steps.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="relative rounded-2xl bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
                  <Icon size={28} className="text-blue-600" />
                </div>

                <div className="mb-3 flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                    {index + 1}
                  </span>

                  <h3 className="text-xl font-semibold">
                    {step.title}
                  </h3>
                </div>

                <p className="text-slate-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}