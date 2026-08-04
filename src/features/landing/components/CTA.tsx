import Container from "@/components/layout/Container";
import PrimaryButton from "@/components/common/PrimaryButton";
import SecondaryButton from "@/components/common/SecondaryButton";
import { ArrowRight, Shield } from "lucide-react";
import FadeIn from "@/components/common/FadeIn";
export default function CTA() {
  return (
    <section className="py-24">
        <FadeIn delay={0.3}>
      <Container>
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-cyan-600 to-blue-500 p-12 text-white shadow-2xl">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex rounded-full bg-white/20 p-4">
              <Shield size={36} />
            </div>

            <h2 className="text-4xl font-bold md:text-5xl">
              Your Safety Starts Today
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-blue-100">
              Join thousands of women who are preparing, learning, and staying
              protected with AI-powered safety features.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <PrimaryButton href="/signup">
                Get Started
              </PrimaryButton>

              <SecondaryButton href="/features">
                <>
                  Explore Features
                  <ArrowRight className="ml-2" size={18} />
                </>
              </SecondaryButton>
            </div>
          </div>
        </div>
      </Container>
      </FadeIn>
    </section>
  );
}