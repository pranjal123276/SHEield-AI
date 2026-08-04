import Container from "@/components/layout/Container";
import SectionTitle from "@/components/common/SectionTitle";
import FeatureCard from "@/components/common/FeatureCard";
import FadeIn from "@/components/common/FadeIn";
import {
  HeartPulse,
  Smile,
  CalendarDays,
  Apple,
} from "lucide-react";

const wellnessFeatures = [
  {
    icon: HeartPulse,
    title: "Health Awareness",
    description:
      "Access reliable information about women's health and well-being.",
  },
  {
    icon: CalendarDays,
    title: "Period Tracking",
    description:
      "Track menstrual cycles and receive personalized reminders.",
  },
  {
    icon: Smile,
    title: "Mental Wellness",
    description:
      "Practice mindfulness, manage stress, and access emotional wellness resources.",
  },
  {
    icon: Apple,
    title: "Healthy Lifestyle",
    description:
      "Get tips on nutrition, hydration, fitness, and maintaining a healthy routine.",
  },
];

export default function WomensWellness() {
  return (
    <section className="bg-pink-10 py-24">
        <FadeIn delay={0.4}>
      <Container>
        <SectionTitle
          badge="Women's Wellness"
          title="Supporting Your Everyday Well-Being"
          description="SHEield AI goes beyond safety by helping women maintain physical, mental, and emotional wellness through helpful resources and smart tools."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {wellnessFeatures.map((item) => (
            <FeatureCard
              key={item.title}
              icon={item.icon}
              title={item.title}
              description={item.description}
              iconBgColor="bg-pink-100"
              iconColor="text-pink-600"
            />
          ))}
        </div>
      </Container>
      </FadeIn>
    </section>
  );
}