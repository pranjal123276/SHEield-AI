import Container from "@/components/layout/Container";
import SectionTitle from "@/components/common/SectionTitle";
import FeatureCard from "@/components/common/FeatureCard";
import FadeIn from "@/components/common/FadeIn";
import {
  Sparkles,
  Brain,
  Globe,
  Smartphone,
  ShieldCheck,
  WifiOff,
} from "lucide-react";

const reasons = [
  {
    icon: Brain,
    title: "AI-Powered Guidance",
    description:
      "Get instant safety advice and emergency guidance using AI assistance.",
  },
  {
    icon: ShieldCheck,
    title: "Complete Safety Platform",
    description:
      "Emergency help, learning, wellness, and travel safety in one place.",
  },
  {
    icon: WifiOff,
    title: "Offline Support",
    description:
      "Critical features remain available even with limited internet connectivity.",
  },
  {
    icon: Globe,
    title: "Multilingual",
    description:
      "Designed for users with support for multiple languages.",
  },
  {
    icon: Smartphone,
    title: "Progressive Web App",
    description:
      "Install directly on your device without downloading from an app store.",
  },
  {
    icon: Sparkles,
    title: "Modern User Experience",
    description:
      "Clean, responsive, and accessible interface built with modern web technologies.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-24">
        <FadeIn delay={0.45}>
      <Container>
        <SectionTitle
          badge="Why Choose SHEield AI"
          title="More Than Just A Safety App"
          description="SHEield AI combines artificial intelligence, emergency support, education, wellness, and smart safety features into a single platform designed for everyday protection."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <FeatureCard
              key={reason.title}
              icon={reason.icon}
              title={reason.title}
              description={reason.description}
              iconBgColor="bg-indigo-100"
              iconColor="text-indigo-600"
            />
          ))}
        </div>
      </Container>
      </FadeIn>
    </section>
  );
}