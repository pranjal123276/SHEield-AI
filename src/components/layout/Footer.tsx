import Link from "next/link";
import Container from "./Container";
import { Shield, Mail, Phone, MapPin } from "lucide-react";

const quickLinks = [
  { title: "Home", href: "/" },
  { title: "Features", href: "/features" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

const featureLinks = [
  "Smart SOS",
  "AI Assistant",
  "Safe Journey",
  "Trusted Circle",
  "Self-Defense",
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">

          {/* Logo */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-blue-600 p-2">
                <Shield className="text-white" size={24} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-white">
                  SHEield AI
                </h2>

                <p className="text-sm text-slate-400">
                  Learn. Prepare. Protect.
                </p>
              </div>
            </div>

            <p className="leading-7 text-slate-400">
              AI-powered women&apos;s safety platform focused on
              emergency assistance, learning, wellness, and
              empowerment.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.title}>
                  <Link
                    href={link.href}
                    className="transition hover:text-white"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Features
            </h3>

            <ul className="space-y-3">
              {featureLinks.map((feature) => (
                <li key={feature}>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Contact
            </h3>

            <div className="space-y-4">

              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>support@sheield.ai</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>+91 XXXXX XXXXX</span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={18} />
                <span>India</span>
              </div>

            </div>
          </div>

        </div>

        <div className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} SHEield AI. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}