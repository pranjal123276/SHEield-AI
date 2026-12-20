import Link from "next/link";
import {
  ShieldCheck,
  Brain,
  Heart,
  Users,
  ArrowRight,
} from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold md:text-5xl">
            About SHEield AI
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-50">
            An AI-powered women&apos;s safety and empowerment platform built
            to help women learn, prepare, and stay protected.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="font-semibold uppercase tracking-wide text-blue-600">
              Our Mission
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Learn. Prepare. Protect.
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              SHEield AI brings emergency assistance, AI-powered guidance,
              safety education, trusted contacts, and community support
              together in one platform.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Our goal is to make safety resources easier to access and help
              women build awareness, confidence, and preparedness for everyday
              and emergency situations.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <ShieldCheck className="text-blue-600" size={48} />

            <h3 className="mt-5 text-2xl font-bold text-slate-900">
              Safety at your fingertips
            </h3>

            <p className="mt-3 leading-7 text-slate-600">
              From Smart SOS and Safe Journey to AI assistance and learning
              resources, SHEield AI is designed around practical safety needs.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="font-semibold uppercase tracking-wide text-blue-600">
              What We Believe
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              Built around women&apos;s safety and empowerment
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <ValueCard
              icon={<ShieldCheck size={30} />}
              title="Safety First"
              description="Quick access to emergency tools and safety resources."
            />

            <ValueCard
              icon={<Brain size={30} />}
              title="AI Powered"
              description="Intelligent guidance for different safety situations."
            />

            <ValueCard
              icon={<Heart size={30} />}
              title="Empowerment"
              description="Learn self-defense, rights, wellness, and awareness."
            />

            <ValueCard
              icon={<Users size={30} />}
              title="Community"
              description="Connect, share experiences, and support one another."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-500 p-10 text-center text-white md:p-14">
          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to take control of your safety?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-blue-50">
            Explore SHEield AI and discover tools designed to help you stay
            informed, prepared, and connected.
          </p>

          <Link
            href="/auth/login"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-blue-600 transition hover:bg-blue-50"
          >
            Get Started
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

interface ValueCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function ValueCard({
  icon,
  title,
  description,
}: ValueCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:shadow-lg">
      <div className="inline-flex rounded-xl bg-blue-100 p-3 text-blue-600">
        {icon}
      </div>

      <h3 className="mt-5 text-xl font-semibold text-slate-900">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-slate-600">
        {description}
      </p>
    </div>
  );
}