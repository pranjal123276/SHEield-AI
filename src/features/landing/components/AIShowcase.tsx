import { Sparkles, MessageCircle, Mic } from "lucide-react";
import Container from "@/components/layout/Container";
import FadeIn from "@/components/common/FadeIn";
export default function AIShowcase() {
  return (
    <section className="py-24 bg-white">
        <FadeIn delay={0.15}>
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left */}
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-blue-600">
              <Sparkles size={18} />
              AI Safety Assistant
            </div>

            <h2 className="text-4xl font-bold leading-tight">
              Meet your personal
              <span className="text-blue-600"> AI Safety Guide</span>
            </h2>

            <p className="mt-6 text-lg text-slate-600">
              Ask questions about self-defense, legal rights, emergency
              situations, cyber safety, first aid, or safe travel. SHEield AI
              provides quick and reliable guidance anytime.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <MessageCircle className="text-blue-600" />
                <span>24/7 AI Chat Support</span>
              </div>

              <div className="flex items-center gap-3">
                <Mic className="text-blue-600" />
                <span>Voice-enabled Assistance</span>
              </div>

              <div className="flex items-center gap-3">
                <Sparkles className="text-blue-600" />
                <span>Multilingual Guidance</span>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="rounded-3xl border bg-slate-50 p-8 shadow-lg">
            <div className="space-y-4">
              <div className="rounded-xl bg-blue-600 p-4 text-white">
                User: {"I'm walking home alone."}
              </div>

              <div className="rounded-xl bg-white p-4 shadow">
                AI:Stay on well-lit roads. I have enabled Safe Journey and can
                notify your trusted contacts if needed.
              </div>

              <div className="rounded-xl bg-blue-600 p-4 text-white">
                User: {"Call for help if I'm in danger."}
              </div>

              <div className="rounded-xl bg-white p-4 shadow">
                AI:Voice trigger detected. Smart SOS is ready to notify your
                emergency contacts instantly.
              </div>
            </div>
          </div>
        </div>
      </Container>
      </FadeIn>
    </section>
  );
}