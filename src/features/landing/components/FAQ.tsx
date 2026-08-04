import Container from "@/components/layout/Container";
import FadeIn from "@/components/common/FadeIn";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is SHEield AI?",
    answer:
      "SHEield AI is an AI-powered women's safety and empowerment platform offering emergency assistance, AI guidance, safe journey tracking, wellness resources, and self-defense learning.",
  },
  {
    question: "Does the app work without internet?",
    answer:
      "Core features of the Progressive Web App will continue working offline, while AI responses and live tracking require an internet connection.",
  },
  {
    question: "How does Smart SOS work?",
    answer:
      "With one tap or a voice command, Smart SOS can share your live location and notify your trusted contacts during emergencies.",
  },
  {
    question: "Can I use voice commands?",
    answer:
      "Yes. The platform is designed to support voice-based interactions for quick access to emergency features and AI assistance.",
  },
  {
    question: "Is my personal information secure?",
    answer:
      "User data is protected using secure authentication and encrypted communication. Only authorized users and trusted contacts can access shared information.",
  },
];

export default function FAQ() {
  return (
    <section className="bg-white py-24">
        <FadeIn delay={0.55}>
      <Container>
        <div className="mb-16 text-center">
          <span className="rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
            Frequently Asked Questions
          </span>

          <h2 className="mt-6 text-4xl font-bold">
            Have Questions?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Here are answers to some common questions about SHEield AI.
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible>
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
              >
                <AccordionTrigger>
                  {faq.question}
                </AccordionTrigger>

                <AccordionContent>
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Container>
      </FadeIn>
    </section>
  );
}