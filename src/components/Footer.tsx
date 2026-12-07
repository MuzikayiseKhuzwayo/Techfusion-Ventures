import Link from "next/link";
import Image from "next/image";
import SignUpForm from "@/components/SignUpForm";
import { ArrowUpRight, Calendar } from "lucide-react";
import { BOOKING_URL } from "@/lib/booking";

export default function Footer() {
  return (
    <footer className="border-t border-surface-200 bg-background py-12 mt-20">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <Image
              src="/techfusion_automata_ico.ico"
              alt="TechFusion Automata Logo"
              width={22}
              height={22}
            />
            <h3 className="font-bold text-lg text-accent-light">
              Techfusion Automata
            </h3>
          </div>
          <p className="text-foreground/70 text-sm max-w-xs leading-relaxed">
            Deterministic AI, data engineering, and bespoke digital
            transformation for public-sector, development agency, and
            enterprise mandates.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-accent-light mb-4">
            Divisions &amp; Capabilities
          </h4>
          <ul className="space-y-2.5 text-sm text-foreground/70">
            <li>
              <a
                href="https://techfusion-alchemy.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-light transition-colors inline-flex items-center gap-1"
              >
                TechFusion Alchemy
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </li>
            <li>
              <Link
                href="/#capabilities"
                className="hover:text-accent-light transition-colors"
              >
                6 Core Service Pillars
              </Link>
            </li>
            <li>
              <Link
                href="/architecture"
                className="hover:text-accent-light transition-colors"
              >
                Cognition Architecture &amp; Offer Stacks
              </Link>
            </li>
            <li>
              <Link
                href="/#governance"
                className="hover:text-accent-light transition-colors"
              >
                AI &amp; Security Governance
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="hover:text-accent-light transition-colors"
              >
                About &amp; OEM Ecosystem
              </Link>
            </li>
            <li>
              <Link
                href="/#procurement"
                className="hover:text-accent-light transition-colors"
              >
                Procurement Readiness
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-accent-light mb-4">
            Proof &amp; Resources
          </h4>
          <ul className="space-y-2.5 text-sm text-foreground/70">
            <li>
              <Link
                href="/case-studies"
                className="hover:text-accent-light transition-colors"
              >
                Case Studies &amp; Live Builds
              </Link>
            </li>
            <li>
              <Link
                href="/insights"
                className="hover:text-accent-light transition-colors"
              >
                Venture Insights &amp; Dispatches
              </Link>
            </li>
            <li>
              <Link
                href="/blueprints"
                className="hover:text-accent-light transition-colors"
              >
                97 Architecture Blueprints
              </Link>
            </li>
            <li>
              <Link
                href="/research"
                className="hover:text-accent-light transition-colors"
              >
                AI &amp; POPIA Governance Research
              </Link>
            </li>
            <li>
              <Link
                href="/calculator"
                className="hover:text-accent-light transition-colors"
              >
                Enterprise ROI &amp; B-BBEE Calculator
              </Link>
            </li>
            <li>
              <Link
                href="/#faq"
                className="hover:text-accent-light transition-colors"
              >
                Procurement &amp; Governance FAQ
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-accent-light mb-3">
            Executive Desk &amp; Updates
          </h4>
          <p className="text-sm text-foreground/70 mb-2.5 leading-relaxed">
            For service inquiries, RFPs, or statutory verification packs:
          </p>
          <div className="flex flex-col items-start gap-2">
            <Link
              href="/contact"
              className="inline-block text-sm text-accent-light hover:text-white transition-colors underline underline-offset-4"
            >
              Send a private inquiry &rarr;
            </Link>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-foreground/80 hover:text-accent-light transition-colors"
            >
              <Calendar className="w-3.5 h-3.5 text-accent-dark" />
              <span>Book a 30-minute call</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="mt-5 pt-5 border-t border-surface-200/70">
            <p className="text-xs text-foreground/60 mb-2.5 leading-relaxed">
              Sign up for updates on our engineering developments and
              initiatives.
            </p>
            <SignUpForm />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-surface-200/50 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-foreground/50">
        <p>
          &copy; {new Date().getFullYear()} Techfusion Automata (Pty) Ltd. All
          rights reserved.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <span className="font-mono text-[11px]">B-BBEE Level 1 (135%)</span>
          <span className="font-mono text-[11px]">
            ISO/IEC 42001 &amp; 27001 Aligned
          </span>
          <Link
            href="/calculator?embed=1#embed"
            className="hover:text-foreground transition-colors"
          >
            Embed Calculator
          </Link>
          <Link
            href="/privacy"
            className="hover:text-foreground transition-colors"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="hover:text-foreground transition-colors"
          >
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
