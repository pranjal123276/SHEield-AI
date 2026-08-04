import Container from "@/components/layout/Container";
import HeroContent from "./HeroContent";
import FadeIn from "@/components/common/FadeIn";
import HeroImage from "./HeroImage";

export default function Hero() {
  return (
    <section className="bg-slate-50 py-20">
      <FadeIn>
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <HeroContent />
          <HeroImage />
        </div>
      </Container>
      </FadeIn>
    </section>
  );
}