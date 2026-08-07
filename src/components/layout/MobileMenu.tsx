"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface MobileMenuProps {
  isOpen: boolean;
  closeMenu: () => void;
}

export default function MobileMenu({
  isOpen,
  closeMenu,
}: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -25 }}
          transition={{ duration: 0.25 }}
          className="absolute left-0 top-full w-full border-t bg-white shadow-lg md:hidden"
        >
          <nav className="flex flex-col p-6">

            <Link
              href="/"
              onClick={closeMenu}
              className="py-3 font-medium hover:text-blue-600"
            >
              Home
            </Link>

            <Link
              href="/#features"
              onClick={closeMenu}
              className="py-3 font-medium hover:text-blue-600"
            >
              Features
            </Link>

            

            <Link
              href="/#contact"
              onClick={closeMenu}
              className="py-3 font-medium hover:text-blue-600"
            >
              Contact
            </Link>

            <div className="mt-6 flex flex-col gap-3">

              <Link
                href="/auth/login"
                onClick={closeMenu}
                className="rounded-lg border border-slate-200 px-4 py-3 text-center font-medium hover:bg-slate-100"
              >
                Login
              </Link>

              <Link
                href="/auth/login"
                onClick={closeMenu}
                className="rounded-lg bg-blue-600 px-4 py-3 text-center font-medium text-white hover:bg-blue-700"
              >
                Get Started
              </Link>

            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}