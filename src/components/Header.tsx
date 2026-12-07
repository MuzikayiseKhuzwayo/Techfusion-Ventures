"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Menu, X } from "lucide-react";
import { BOOKING_URL } from "@/lib/booking";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-surface-200 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <Image
            src="/techfusion_automata_ico.ico"
            alt="TechFusion Automata Logo"
            width={24}
            height={24}
            className="group-hover:rotate-12 transition-transform duration-300"
          />
          <div className="flex items-center gap-1 whitespace-nowrap">
            <span className="font-bold text-xl tracking-tight text-accent-light">
              TECHFUSION
            </span>
            <span className="font-light text-xl tracking-wide text-accent-dark hidden sm:inline-block">
              AUTOMATA
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium">
          <Link
            href="/case-studies"
            className="whitespace-nowrap text-foreground/80 hover:text-accent-light transition-colors"
          >
            Case Studies
          </Link>
          <Link
            href="/blueprints"
            className="whitespace-nowrap text-foreground/80 hover:text-accent-light transition-colors"
          >
            Blueprints
          </Link>
          <Link
            href="/research"
            className="whitespace-nowrap text-foreground/80 hover:text-accent-light transition-colors"
          >
            Research
          </Link>
          <Link
            href="/insights"
            className="whitespace-nowrap text-foreground/80 hover:text-accent-light transition-colors"
          >
            Insights
          </Link>
          <Link
            href="/calculator"
            className="whitespace-nowrap text-foreground/80 hover:text-accent-light transition-colors"
          >
            ROI Calculator
          </Link>
          <Link
            href="/#faq"
            className="whitespace-nowrap text-foreground/80 hover:text-accent-light transition-colors"
          >
            FAQ
          </Link>
          <Link
            href="/contact"
            className="whitespace-nowrap text-foreground/80 hover:text-accent-light transition-colors"
          >
            Contact
          </Link>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-surface-100 border border-surface-200 text-accent-light hover:border-accent-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
          >
            <Calendar className="w-3.5 h-3.5" />
            Book a Call
          </a>
        </nav>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 text-foreground/80 hover:text-accent-light"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-surface-200 bg-background/95 backdrop-blur-xl px-4 py-6 space-y-4">
          <div className="flex flex-col space-y-3 text-sm font-medium">
            <Link
              href="/case-studies"
              onClick={() => setMobileMenuOpen(false)}
              className="text-foreground/80 hover:text-accent-light py-1"
            >
              Case Studies
            </Link>
            <Link
              href="/blueprints"
              onClick={() => setMobileMenuOpen(false)}
              className="text-foreground/80 hover:text-accent-light py-1"
            >
              Blueprints
            </Link>
            <Link
              href="/research"
              onClick={() => setMobileMenuOpen(false)}
              className="text-foreground/80 hover:text-accent-light py-1"
            >
              Research
            </Link>
            <Link
              href="/insights"
              onClick={() => setMobileMenuOpen(false)}
              className="text-foreground/80 hover:text-accent-light py-1"
            >
              Insights
            </Link>
            <Link
              href="/calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="text-foreground/80 hover:text-accent-light py-1"
            >
              ROI Calculator
            </Link>
            <Link
              href="/#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="text-foreground/80 hover:text-accent-light py-1"
            >
              FAQ
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="text-foreground/80 hover:text-accent-light py-1"
            >
              Contact
            </Link>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-surface-100 border border-surface-200 text-accent-light font-medium mt-2"
            >
              <Calendar className="w-4 h-4" />
              Book a 30-Min Call
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
