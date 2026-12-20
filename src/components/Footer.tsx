import Link from "next/link";
import Image from "next/image";
import SignUpForm from "@/components/SignUpForm";
import { ArrowUpRight, Calendar } from "lucide-react";
import { BOOKING_URL } from "@/lib/booking";

export default function Footer() {
  return (
    <footer className="border-t border-surface-200 bg-background py-14 mt-20">
      <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-4 space-y-4">
          <div className="flex items-center gap-2.5">
            <Image
              src="/techfusion_automata_ico.ico"
              alt="Techfusion Automata Logo"
              width={22}
              height={22}
            />
            <span className="font-bold text-base tracking-tight text-accent-light">
              Techfusion Automata
            </span>
          </div>
          <p className="text-foreground/65 text-sm max-w-xs leading-relaxed">
            Deterministic AI, data engineering, and digital transformation for
            public-sector, development agency, and enterprise mandates.
          </p>
          <p className="font-mono text-[11px] text-foreground/45">
            B-BBEE Level 1 (135%) &middot; ISO/IEC 42001 &amp; 27001 Aligned
          </p>
        </div>

        {/* Ecosystem */}
        <div className="lg:col-span-2">
          <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-foreground/45 mb-4">
            Ecosystem
          </h4>
          <ul className="space-y-2.5 text-sm text-foreground/70">
            <li>
              <a
                href="https://techfusion-automata.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-light transition-colors inline-flex items-center gap-1"
              >
                Automata
                <ArrowUpRight className="w-3.5 h-3.5 text-foreground/40" />
              </a>
            </li>
            <li>
              <a
                href="https://techfusion-alchemy.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-light transition-colors inline-flex items-center gap-1"
              >
                Alchemy
                <ArrowUpRight className="w-3.5 h-3.5 text-foreground/40" />
              </a>
            </li>
            <li>
              <a
                href="https://dubstrata.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-light transition-colors inline-flex items-center gap-1"
              >
                Dubstrata
                <ArrowUpRight className="w-3.5 h-3.5 text-foreground/40" />
              </a>
            </li>
            <li>
              <Link
                href="/about"
                className="hover:text-accent-light transition-colors"
              >
                About
              </Link>
            </li>
          </ul>
        </div>

        {/* Explore */}
        <div className="lg:col-span-3">
          <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-foreground/45 mb-4">
            Explore
          </h4>
          <ul className="space-y-2.5 text-sm text-foreground/70">
            <li>
              <Link
                href="/#capabilities"
                className="hover:text-accent-light transition-colors"
              >
                Service Pillars
              </Link>
            </li>
            <li>
              <Link
                href="/architecture"
                className="hover:text-accent-light transition-colors"
              >
                Architecture &amp; Stacks
              </Link>
            </li>
            <li>
              <Link
                href="/case-studies"
                className="hover:text-accent-light transition-colors"
              >
                Case Studies
              </Link>
            </li>
            <li>
              <Link
                href="/blueprints"
                className="hover:text-accent-light transition-colors"
              >
                Blueprints Library
              </Link>
            </li>
            <li>
              <Link
                href="/research"
                className="hover:text-accent-light transition-colors"
              >
                Research &amp; Insights
              </Link>
            </li>
          </ul>
        </div>

        {/* Executive Desk */}
        <div className="sm:col-span-2 lg:col-span-3 space-y-4">
          <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-foreground/45">
            Executive Desk
          </h4>
          <div className="flex flex-col items-start gap-2 text-sm">
            <Link
              href="/contact"
              className="text-accent-light hover:text-white transition-colors underline underline-offset-4"
            >
              Private inquiry &rarr;
            </Link>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-foreground/75 hover:text-accent-light transition-colors"
            >
              <Calendar className="w-3.5 h-3.5 text-foreground/45" />
              <span>Book a 30-min call</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-foreground/40" />
            </a>
          </div>
          <div className="pt-2">
            <SignUpForm />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="container mx-auto px-4 mt-12 pt-6 border-t border-surface-200/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-foreground/45">
        <p suppressHydrationWarning>
          &copy; {new Date().getFullYear()} Techfusion Automata (Pty) Ltd.
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <Link
            href="/pricing"
            className="hover:text-foreground transition-colors"
          >
            Pricing
          </Link>
          <Link
            href="/calculator"
            className="hover:text-foreground transition-colors"
          >
            ROI Calculator
          </Link>
          <Link
            href="/#faq"
            className="hover:text-foreground transition-colors"
          >
            FAQ
          </Link>
          <Link
            href="/privacy"
            className="hover:text-foreground transition-colors"
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className="hover:text-foreground transition-colors"
          >
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
