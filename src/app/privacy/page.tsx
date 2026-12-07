import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Techfusion Automata (Pty) Ltd collects, uses, and protects personal information in compliance with POPIA and PAIA.",
  alternates: {
    canonical: "https://techfusion-ventures.xyz/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl min-h-[70vh]">
      <h1 className="text-4xl font-bold mb-8 text-gradient">Privacy Policy</h1>
      <p className="text-foreground/50 text-sm mb-8">Last Updated: 7 December 2026</p>

      <div className="space-y-8 text-foreground/80 leading-relaxed">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-accent-light">1. Introduction</h2>
          <p>
            Techfusion Automata (Pty) Ltd (CIPC Reg: 2026/399837/07; &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is committed to protecting personal and institutional information in compliance with the Protection of Personal Information Act (POPIA) and PAIA. This Privacy Policy explains how we collect, use, disclose, and safeguard information when you visit our website or submit an enquiry.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-accent-light">2. Information We Collect</h2>
          <p>
            Information collected through our website is limited to what is necessary for executive correspondence, architecture scoping, and site reliability:
          </p>
          <ul className="list-disc list-inside pl-4 space-y-2">
            <li><strong>Personal &amp; Organisational Data:</strong> Name, work email address, organisation, and scope details voluntarily submitted via our contact, blueprint, or calculator forms.</li>
            <li><strong>Technical Telemetry:</strong> Standard server and analytics metadata such as browser type, operating system, access times, and pages viewed.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-accent-light">3. How We Use Your Information</h2>
          <p>
            We process submitted information strictly to deliver requested technical documentation and manage prospective engagements:
          </p>
          <ul className="list-disc list-inside pl-4 space-y-2">
            <li>Respond to commercial enquiries, RFP/RFQ invitations, and private statutory verification requests.</li>
            <li>Dispatch requested architecture dossiers, blueprints, and ROI breakdowns.</li>
            <li>Monitor site performance, analyse aggregate usage trends, and safeguard infrastructure against abuse.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-accent-light">4. Sharing &amp; Sub-Processors</h2>
          <p>
            We never sell, trade, or rent personal or corporate information. Information is shared only where required by law, to protect our legal rights, or with vetted cloud infrastructure, CRM, and transactional email service providers bound by POPIA-compliant confidentiality and data-processing obligations.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-accent-light">5. Information Security &amp; Retention</h2>
          <p>
            We apply administrative, technical, and access-control safeguards aligned with ISO/IEC 27001 and POPIA Section 19 to protect submitted records against unauthorised access, alteration, or disclosure. Data subjects may request access to, correction of, or deletion of their records at any time.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-accent-light">6. Information Officer Contact</h2>
          <p>
            For POPIA/PAIA enquiries or data-subject requests, please contact our executive desk at:
          </p>
          <p className="font-semibold text-accent-light">
            <a href="mailto:muzikhuzwayo@techfusion-ventures.xyz">muzikhuzwayo@techfusion-ventures.xyz</a>
          </p>
        </section>
      </div>
    </div>
  );
}
