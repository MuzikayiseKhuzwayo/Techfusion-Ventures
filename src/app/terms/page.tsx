import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Read the Terms of Service governing the use of Techfusion Automata (Pty) Ltd's website, procurement desk, and digital services.",
  alternates: {
    canonical: "https://techfusion-ventures.xyz/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl min-h-[70vh]">
      <h1 className="text-4xl font-bold mb-8 text-gradient">Terms of Service</h1>
      <p className="text-foreground/50 text-sm mb-8">Last Updated: 7 December 2026</p>

      <div className="space-y-8 text-foreground/80 leading-relaxed">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-accent-light">1. Agreement to Terms</h2>
          <p>
            By accessing or using this website operated by Techfusion Automata (Pty) Ltd (CIPC Reg: 2026/399837/07), you agree to be bound by these Terms of Service. If you do not agree with these terms, please discontinue use of the site.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-accent-light">2. Intellectual Property Rights</h2>
          <p>
            Unless otherwise indicated (such as materials expressly published under CC-BY 4.0 with attribution), all source code, architecture documentation, text, graphics, and trademarks on this site are owned by or licensed to Techfusion Automata (Pty) Ltd and are protected under applicable copyright and intellectual property laws.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-accent-light">3. User Representations</h2>
          <p>
            By using the site, you represent and warrant that:
          </p>
          <ul className="list-disc list-inside pl-4 space-y-2">
            <li>All registration or contact information you submit is accurate, current, and complete.</li>
            <li>You have the legal capacity and authority to submit enquiries on behalf of your organisation where applicable.</li>
            <li>You will not use the site for any unlawful or unauthorised purpose.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-accent-light">4. Prohibited Activities</h2>
          <p>
            You may not access or use the site for any purpose other than that for which we make it available. Automated credential harvesting, disruptive scraping, or commercial misrepresentation without prior written consent is prohibited.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-accent-light">5. Limitation of Liability</h2>
          <p>
            Commercial engagements are governed exclusively by signed Master Services Agreements (MSAs) or Statements of Work. To the extent permitted by law, Techfusion Automata (Pty) Ltd and its directors, employees, or agents shall not be liable for indirect, consequential, or incidental damages arising solely from informational use of this website or its planning calculators.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-accent-light">6. Governing Law</h2>
          <p>
            These Terms of Service and your use of the site are governed by and construed in accordance with the laws of the Republic of South Africa.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-accent-light">7. Contact Us</h2>
          <p>
            To resolve a query regarding these terms or our services, please contact us at:
          </p>
          <p className="font-semibold text-accent-light">
            <a href="mailto:muzikhuzwayo@techfusion-ventures.xyz">muzikhuzwayo@techfusion-ventures.xyz</a>
          </p>
        </section>
      </div>
    </div>
  );
}
