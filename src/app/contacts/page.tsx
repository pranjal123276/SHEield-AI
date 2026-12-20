import { Mail, MessageCircle, ShieldCheck } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-20 text-center text-white">
        <h1 className="text-4xl font-bold md:text-5xl">
          Contact SHEield AI
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-lg">
          Have a question, suggestion, or feedback? We&apos;d love to hear
          from you.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-7 text-center shadow-sm">
            <Mail className="mx-auto mb-4 text-blue-600" size={34} />

            <h2 className="text-xl font-semibold">Email</h2>

            <p className="mt-2 text-slate-600">
              support@sheieldai.com
            </p>
          </div>

          <div className="rounded-2xl bg-white p-7 text-center shadow-sm">
            <MessageCircle
              className="mx-auto mb-4 text-blue-600"
              size={34}
            />

            <h2 className="text-xl font-semibold">Feedback</h2>

            <p className="mt-2 text-slate-600">
              Share your ideas and help us improve SHEield AI.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-7 text-center shadow-sm">
            <ShieldCheck
              className="mx-auto mb-4 text-blue-600"
              size={34}
            />

            <h2 className="text-xl font-semibold">Safety Support</h2>

            <p className="mt-2 text-slate-600">
              For immediate emergencies, contact your local emergency
              services.
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-3xl bg-white p-8 shadow-sm md:p-10">
          <h2 className="text-2xl font-bold">
            Send us a message
          </h2>

          <form className="mt-6 space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
            />

            <textarea
              placeholder="Your Message"
              rows={5}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
            />

            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}