
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "../ui/Button";

const medicalCross = "/assets/medical-logo.png";

const links = [
  { href: "/", label: "Home" },
  { href: "/specialists", label: "Specialists" },
  { href: "/patient-care", label: "Patient Care" },
  { href: "/contact", label: "Contact" },
];

export default function NavigationBar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close mobile menu whenever the route changes.
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) => pathname === href;

  return (
    <header className="relative z-50 border-b border-slate-100 bg-white px-4 py-4 sm:px-6 lg:px-8">

      {/* Main navigation row */}
      <div className="flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Image
            src={medicalCross}
            width={50}
            height={50}
            alt="MediCare logo"
          />

          <div className="flex flex-col">
            <span className="text-lg font-bold leading-none text-slate-900">
              Medi<span className="text-sky-400">Care</span>
            </span>

            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Health Platform
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`text-base font-medium transition-colors ${isActive(link.href)
                  ? "font-semibold text-sky-500"
                  : "text-slate-500 hover:text-sky-400"
                }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <Link href="/login">
            <Button variant="secondary" size="md">
              Sign In
            </Button>
          </Link>

          <Link href="/book-appointment">
            <Button variant="primary" size="md">
              Book Appointment
            </Button>
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="rounded-md p-2 text-slate-700 transition-colors hover:bg-slate-100 lg:hidden"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* Mobile navigation */}
      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          className="absolute left-0 top-full w-full border-t border-slate-100 bg-white px-5 py-6 shadow-lg lg:hidden"
        >
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`font-medium transition-colors ${isActive(link.href)
                    ? "font-semibold text-sky-500"
                    : "text-slate-600 hover:text-sky-400"
                  }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="flex gap-5 border-t border-slate-100 pt-5">
              <Link
                href="/login"
                onClick={() => setIsMenuOpen(false)}
              >
                <Button variant="secondary" size="md">
                  Sign In
                </Button>
              </Link>

              <Link
                href="/book-appointment"
                onClick={() => setIsMenuOpen(false)}
              >
                <Button variant="primary" size="md">
                  Book Appointment
                </Button>
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
