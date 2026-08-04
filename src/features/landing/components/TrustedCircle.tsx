import { Users, Phone, MapPinned, Bell } from "lucide-react";
import Container from "@/components/layout/Container";
import FadeIn from "@/components/common/FadeIn";
const features = [
  {
    icon: Users,
    title: "Add Trusted Contacts",
    description:
      "Choose family members and friends who will receive emergency alerts.",
  },
  {
    icon: Phone,
    title: "Instant Notifications",
    description:
      "Trusted contacts receive calls or notifications during emergencies.",
  },
  {
    icon: MapPinned,
    title: "Live Location Sharing",
    description:
      "Share your real-time location with your trusted circle.",
  },
  {
    icon: Bell,
    title: "Emergency Updates",
    description:
      "Contacts receive continuous updates until you are safe.",
  },
];

export default function TrustedCircle() {
  return (
    <section className="bg-white py-24">
        <FadeIn delay={0.3}>
      <Container>
        <div className="mb-16 text-center">
          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            Trusted Circle
          </span>

          <h2 className="mt-6 text-4xl font-bold">
            You are Never Alone
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Build a trusted network of family and friends who can be
            instantly notified during emergencies.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-6 inline-flex rounded-xl bg-green-100 p-3">
                  <Icon className="text-green-600" size={30} />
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