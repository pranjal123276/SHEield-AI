
import Link from "next/link";
import {
  ShieldCheck,
  Mic,
  MapPin,
  Users,
  BookOpen,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Smart SOS",
    description:
      "Quickly access emergency assistance when you need help.",
    href: "/dashboard/sos",
    button: "Open Smart SOS",
  },
  {
    icon: Mic,
    title: "Voice Emergency Assistant",
    description:
      "Use voice-based emergency detection to activate in-app safety assistance.",
    href: "/dashboard/voice",
    button: "Explore Voice Assistant",
  },
  {
    icon: MapPin,
    title: "Safe Journey",
    description:
      "Access journey planning and location-based safety features.",
    href: "/dashboard/safe-journey",
    button: "Explore Safe Journey",
  },
  {
    icon: Users,
    title: "Trusted Circle",
    description:
      "Manage your trusted contacts for your personal safety network.",
    href: "/dashboard/trusted-circle",
    button: "Manage Contacts",
  },
  {
    icon: BookOpen,
    title: "Learning Center",
    description:
      "Learn about self-defense, first aid, women's rights, cyber safety, and privacy.",
    href: "/dashboard/learning",
    button: "Start Learning",
  },
];

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <p className="font-semibold uppercase tracking-widest text-blue-100">
            SHEield AI
          </p>
          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            Our Features
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-blue-50">
            Discover tools designed to support women's safety,
            awareness, preparedness, and empowerment.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="inline-flex w-fit rounded-xl bg-blue-100 p-3 text-blue-600">
                  <Icon size={30} />
                </div>

                <h2 className="mt-5 text-xl font-bold text-slate-900">
                  {feature.title}
                </h2>

                <p className="mt-3 flex-1 leading-7 text-slate-600">
                  {feature.description}
                </p>

                <Link
                  href={feature.href}
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:text-blue-800"
                >
                  {feature.button}
                  <ArrowRight size={18} />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="mx-auto max-w-5xl rounded-3xl bg-slate-900 p-10 text-center text-white">
          <h2 className="text-3xl font-bold">
            Learn. Prepare. Protect.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
            Explore SHEield AI and take a step towards becoming
            more aware, prepared, and confident.
          </p>
          <Link
            href="/login"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Get Started
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
