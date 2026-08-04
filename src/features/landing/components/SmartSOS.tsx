import { ShieldAlert, PhoneCall, MapPinned, Users } from "lucide-react";
import Container from "@/components/layout/Container";
import FadeIn from "@/components/common/FadeIn";
const features = [
  {
    icon: ShieldAlert,
    title: "One Tap SOS",
    description:
      "Instantly trigger emergency alerts with a single tap.",
  },
  {
    icon: MapPinned,
    title: "Live Location",
    description:
      "Share your real-time location with trusted contacts.",
  },
  {
    icon: Users,
    title: "Trusted Circle",
    description:
      "Notify family and friends immediately during emergencies.",
  },
  {
    icon: PhoneCall,
    title: "Emergency Call",
    description:
      "Quickly connect with emergency services when needed.",
  },
];

export default function SmartSOS() {
  return (
    <section className="bg-white-50 py-24">
        <FadeIn delay={0.2}>
      <Container>
        <div className="mb-16 text-center">
          <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-600">
            Smart SOS
          </span>

          <h2 className="mt-6 text-4xl font-bold">
            Emergency Help In Seconds
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            During emergencies, every second matters. Smart SOS instantly
            alerts your trusted contacts and shares your live location.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl bg-white p-8 shadow transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-6 inline-flex rounded-xl bg-red-100 p-3">
                  <Icon className="text-red-600" size={30} />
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