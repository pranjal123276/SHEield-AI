
import Link from "next/link";
import {
  Mail,
  MapPin,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <p className="font-semibold uppercase tracking-widest text-blue-100">
            SHEield AI
          </p>
          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            Contact Us
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-blue-50">
            Have a question, suggestion, or feedback?
            We would love to hear from you.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <div className="inline-flex rounded-xl bg-blue-100 p-3 text-blue-600">
              <Mail size={30} />
            </div>
            <h2 className="mt-5 text-2xl font-bold text-slate-900">
              Email Support
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              For questions and feedback, you can reach us through email.
            </p>
            <a
              href="mailto:support@sheield.ai"
              className="mt-5 inline-flex items-center gap-2 break-all font-semibold text-blue-600 hover:text-blue-800"
            >
              support@sheield.ai
              <ArrowRight size={18} />
            </a>
            <p className="mt-3 text-xs text-slate-500">
              Email availability depends on the mailbox being configured.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <div className="inline-flex rounded-xl bg-blue-100 p-3 text-blue-600">
              <MapPin size={30} />
            </div>
            <h2 className="mt-5 text-2xl font-bold text-slate-900">
              Our Location
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              SHEield AI is a digital platform designed to make
              women's safety resources more accessible.
            </p>
            <p className="mt-5 font-semibold text-slate-800">
              India
            </p>
          </div>
        </div>

        <div className="mt-10 rounded-3xl bg-white p-8 text-center shadow-sm md:p-12">
          <MessageCircle className="mx-auto text-blue-600" size={42} />
          <h2 className="mt-5 text-2xl font-bold text-slate-900">
            We value your feedback
          </h2>
          <p className="mx-auto mt-3 max-w-2xl leading-7 text-slate-600">
            Your suggestions can help us improve the SHEield AI
            experience and make its safety resources more useful.
          </p>
          <a
            href="mailto:support@sheield.ai?subject=SHEield%20AI%20Feedback"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Send Feedback
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section className="pb-16 text-center">
        <Link
          href="/"
          className="font-semibold text-blue-600 hover:text-blue-800"
        >
          ← Back to Home
        </Link>
      </section>
    </main>
  );
}
