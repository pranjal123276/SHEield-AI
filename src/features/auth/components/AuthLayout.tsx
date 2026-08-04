import { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({
  children,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 py-10">
        <div className="grid w-full overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid-cols-2">
          {/* Left Side */}
          <div className="hidden bg-gradient-to-br from-blue-600 via-cyan-600 to-blue-800 p-12 text-white lg:flex lg:flex-col lg:justify-between">
            <div>
              <h1 className="text-4xl font-bold">
                🛡 SHEield AI
              </h1>

              <p className="mt-6 text-lg leading-8 text-blue-100">
                Learn. Prepare. Protect.
              </p>

              <p className="mt-8 leading-7 text-blue-100">
                Empowering women with AI-powered safety,
                emergency assistance, self-defense learning,
                wellness guidance, and trusted support.
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">
              <p className="italic">
               Technology should empower every woman to travel, learn, and live fearlessly.
              </p>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center justify-center p-8 md:p-12">
            <div className="w-full max-w-md">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}