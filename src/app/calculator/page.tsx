"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Mail,
  Printer,
  RotateCcw,
} from "lucide-react";
import {
  calculateEnterpriseRoi,
  convertCalculatorCurrency,
  formatCurrencyAmount,
  CURRENCIES,
  type CalculatorInputs,
  type CurrencyCode,
  type ScenarioMode,
} from "@/lib/calculator-math";
import { getPrefilledBookingUrl } from "@/lib/booking";
import { trackEvent } from "@/lib/analytics";

interface ScenarioPreset {
  id: string;
  label: string;
  subtitle: string;
  inputsZar: CalculatorInputs;
  benchmark: {
    summary: string;
    attribution: string;
  };
  blueprintSteps: string[];
}

const SCENARIO_PRESETS: ScenarioPreset[] = [
  {
    id: "enterprise-idp",
    label: "Document & finance ops",
    subtitle: "Invoices, POs, reconciliations",
    inputsZar: {
      monthlyWorkflowVolume: 1800,
      manualMinutesPerRun: 15,
      hourlyStaffCost: 380,
      targetAutomationRatePct: 60,
      costPerComplianceDefect: 1200,
      annualContractSpend: 480_000,
    },
    benchmark: {
      summary:
        "Replaced spreadsheet-driven purchase order intake for Henry Cumines Pty Ltd (Ulysses Group), cutting supplier reconciliation from up to 3 business days to minutes.",
      attribution: "Signed reference: Dave Leng, UCS Global (3 Nov 2026)",
    },
    blueprintSteps: [
      "Capture incoming supplier PDFs, invoices, and emails from shared ops inboxes",
      "Extract structured line items and validate against your live ERP or SKU catalogue",
      "Route low-confidence exceptions for 1-click human approval (POPIA Sec 71 compliant)",
      "Post clean records into finance/ERP with full audit trail and automatic retry recovery",
    ],
  },
  {
    id: "public-edrms",
    label: "Public-sector case ops",
    subtitle: "EDRMS, intake, case triage",
    inputsZar: {
      monthlyWorkflowVolume: 2800,
      manualMinutesPerRun: 16,
      hourlyStaffCost: 340,
      targetAutomationRatePct: 58,
      costPerComplianceDefect: 1500,
      annualContractSpend: 650_000,
    },
    benchmark: {
      summary:
        "Built and operate a sovereign multi-brand production CRM and automated intake engine with role-gated workflows, full audit trails, and R0/seat software licence tax.",
      attribution: "Verified production system: CS-01 Managed Production CRM",
    },
    blueprintSteps: [
      "Classify and index submitted forms, affidavits, and supporting attachments on arrival",
      "Run automated completeness checks to flag missing fields before reaching case officers",
      "Preserve statutory accountability through human-in-the-loop sign-off gates",
      "Generate immutable audit logs automatically for AGSA and internal compliance reviews",
    ],
  },
  {
    id: "data-governance",
    label: "Data warehouse & POPIA",
    subtitle: "Multi-source ETL & audit",
    inputsZar: {
      monthlyWorkflowVolume: 3600,
      manualMinutesPerRun: 12,
      hourlyStaffCost: 440,
      targetAutomationRatePct: 64,
      costPerComplianceDefect: 1800,
      annualContractSpend: 850_000,
    },
    benchmark: {
      summary:
        "Delivered 7 interconnected production data, graph/vector, and SRE subsystems for Dubstrata with 100% practical completion, a 5.0/5.0 vendor rating, and 99.5%+ uptime.",
      attribution: "Verified production handover & active Managed SRE SLA",
    },
    blueprintSteps: [
      "Ingest fragmented ERP, CRM, and spreadsheet feeds on automated schedules",
      "Enforce schema validation and PII/POPIA masking before records enter analytics tables",
      "Queue and replay failed jobs automatically with instant alerting on schema drift",
      "Surface verified, point-in-time executive metrics without manual reconciliation",
    ],
  },
];

const SCENARIO_OPTIONS: Array<{ id: ScenarioMode; label: string }> = [
  { id: "conservative", label: "Conservative" },
  { id: "realistic", label: "Realistic" },
  { id: "aggressive", label: "Aggressive" },
];

const CURRENCY_ORDER: CurrencyCode[] = ["ZAR", "USD", "GBP", "EUR"];

const EMBED_SNIPPET_CODE = `<figure style="margin:1.5rem 0;padding:1.25rem;border:1px solid #2A2A2E;border-radius:12px;background:#0B0B0C;color:#E2E8F0;font-family:system-ui,sans-serif;">
  <h4 style="margin:0 0 0.5rem 0;color:#E2E8F0;">Enterprise Automation ROI &amp; B-BBEE 135% Procurement Calculator</h4>
  <p style="margin:0 0 0.75rem 0;font-size:0.9rem;color:#8E9196;">Estimate staff hours reclaimed, audit rework avoidance, payback period, and 135% B-BBEE Level 1 recognized procurement spend.</p>
  <a href="https://techfusion-ventures.xyz/calculator" target="_blank" rel="noopener" style="display:inline-block;padding:0.5rem 1rem;background:#E2E8F0;color:#0B0B0C;font-weight:600;border-radius:8px;text-decoration:none;font-size:0.85rem;">Launch calculator &rarr;</a>
  <figcaption style="margin-top:0.75rem;font-size:0.75rem;color:#8E9196;">Source: <a href="https://techfusion-ventures.xyz/calculator" style="color:#E2E8F0;">Techfusion Automata (Pty) Ltd</a> (<a href="https://techfusion-ventures.xyz/research" style="color:#E2E8F0;">Methodology</a>)</figcaption>
</figure>`;

const INPUT_CLASS =
  "w-full h-10 bg-background border border-surface-200 rounded-lg px-3 text-sm font-mono tabular-nums text-foreground focus:outline-none focus:border-accent-light focus-visible:ring-2 focus-visible:ring-accent-light/40 transition-colors";

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-accent-light focus-visible:outline-offset-2";

export default function CalculatorPage() {
  const [currency, setCurrency] = useState<CurrencyCode>("ZAR");
  const [scenario, setScenario] = useState<ScenarioMode>("conservative");
  const [selectedPreset, setSelectedPreset] = useState<ScenarioPreset>(SCENARIO_PRESETS[0]);
  const [inputs, setInputs] = useState<CalculatorInputs>(SCENARIO_PRESETS[0].inputsZar);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  const [isEmailFormOpen, setIsEmailFormOpen] = useState(false);
  const [leadEmail, setLeadEmail] = useState("");
  const [leadName, setLeadName] = useState("");
  const [leadOrganization, setLeadOrganization] = useState("");
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);
  const [leadError, setLeadError] = useState<string | null>(null);
  const [isLeadSubmitted, setIsLeadSubmitted] = useState(false);
  const [isSummaryCopied, setIsSummaryCopied] = useState(false);

  const [isEmbedVisible, setIsEmbedVisible] = useState(false);
  const [isEmbedCopied, setIsEmbedCopied] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("embed") === "1" || window.location.hash === "#embed") {
      const id = window.requestAnimationFrame(() => setIsEmbedVisible(true));
      return () => window.cancelAnimationFrame(id);
    }
  }, []);

  const results = useMemo(
    () => calculateEnterpriseRoi(inputs, scenario),
    [inputs, scenario]
  );

  const paybackLabel =
    results.paybackMonths <= 0
      ? "N/A"
      : results.paybackMonths === 1
        ? "~1 month"
        : `~${results.paybackMonths} months`;

  const hardPaybackLabel =
    results.hardSavingsPaybackMonths <= 0
      ? "N/A"
      : results.hardSavingsPaybackMonths === 1
        ? "~1 month"
        : `~${results.hardSavingsPaybackMonths} months`;

  function handlePresetSelect(preset: ScenarioPreset) {
    setSelectedPreset(preset);
    setInputs(convertCalculatorCurrency(preset.inputsZar, "ZAR", currency));
    trackEvent("calculator_preset_select", { preset_id: preset.id, currency });
  }

  function handleCurrencyChange(nextCurrency: CurrencyCode) {
    if (nextCurrency === currency) return;
    setInputs((prev) => convertCalculatorCurrency(prev, currency, nextCurrency));
    setCurrency(nextCurrency);
    trackEvent("calculator_currency_change", { currency: nextCurrency });
  }

  function handleScenarioChange(nextScenario: ScenarioMode) {
    setScenario(nextScenario);
    trackEvent("calculator_scenario_change", { scenario: nextScenario });
  }

  function updateField(field: keyof CalculatorInputs, rawValue: string) {
    const parsed = rawValue === "" ? 0 : Number(rawValue);
    setInputs((prev) => ({
      ...prev,
      [field]: Number.isFinite(parsed) ? parsed : 0,
    }));
  }

  const summaryPlainText = useMemo(() => {
    const money = (n: number) => formatCurrencyAmount(n, currency);
    return [
      `Techfusion Automata — 12-Month Enterprise ROI & B-BBEE Estimate (${selectedPreset.label} | ${scenario} | ${currency})`,
      `Inputs: ${results.clampedInputs.monthlyWorkflowVolume.toLocaleString("en-ZA")} items/mo, ${results.clampedInputs.manualMinutesPerRun} mins/item, ${money(results.clampedInputs.hourlyStaffCost)}/hr, ${money(results.clampedInputs.annualContractSpend)} annual budget.`,
      `Direct staff capacity reclaimed: ${money(results.annualLaborSavings)}/yr (${results.annualHoursReclaimed.toLocaleString("en-ZA")} hrs at ${results.effectiveAutomationRatePct}% coverage).`,
      `Estimated audit & rework avoidance: +${money(results.annualComplianceRiskSavings)}/yr (~${results.avoidedDefectCount.toLocaleString("en-ZA")} prevented errors).`,
      `Combined 12-month impact: ${money(results.grossAnnualBenefit)}/yr (${results.grossReturnMultiple}x return, ${paybackLabel} payback).`,
      `B-BBEE Level 1 (135%) recognized spend: ${money(results.bbbeeRecognizedSpend)} (+${money(results.bbbeeProcurementBonus)} surplus).`,
    ].join("\n");
  }, [selectedPreset.label, scenario, currency, results, paybackLabel]);

  const prefilledBookingHref = useMemo(() => {
    const money = (n: number) => formatCurrencyAmount(n, currency);
    const scope = `${selectedPreset.label} (${currency}, ${scenario}) | ${results.clampedInputs.monthlyWorkflowVolume} items/mo, ${money(results.clampedInputs.annualContractSpend)} budget | Est. ${money(results.annualLaborSavings)}/yr labor + ${money(results.annualComplianceRiskSavings)}/yr rework`;
    return getPrefilledBookingUrl({
      utm_source: "techfusion-ventures.xyz",
      utm_content: "calculator_results_cta",
      a1: scope.slice(0, 240),
    });
  }, [selectedPreset.label, currency, scenario, results]);

  async function handleLeadSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLeadError(null);
    setIsSubmittingLead(true);

    try {
      const response = await fetch("/api/calculator-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: leadEmail,
          name: leadName || undefined,
          organization: leadOrganization || undefined,
          presetLabel: selectedPreset.label,
          currency,
          scenario,
          summaryText: summaryPlainText,
          blueprintSteps: selectedPreset.blueprintSteps,
          bookingUrl: prefilledBookingHref,
        }),
      });

      const payload = await response.json();
      if (!response.ok || payload.status !== "success") {
        setLeadError(payload.message || "Please enter a valid work email address.");
        return;
      }

      setIsLeadSubmitted(true);
      trackEvent("calculator_blueprint_requested", {
        preset_id: selectedPreset.id,
        currency,
        scenario,
        gross_return_multiple: results.grossReturnMultiple,
      });
    } catch {
      setLeadError("Network error while preparing your breakdown. Please try again.");
    } finally {
      setIsSubmittingLead(false);
    }
  }

  function handleCopySummary() {
    navigator.clipboard.writeText(summaryPlainText);
    setIsSummaryCopied(true);
    trackEvent("copy_calculator_summary", { net_roi_pct: results.netRoiPct });
    setTimeout(() => setIsSummaryCopied(false), 2500);
  }

  function handleCopyEmbed() {
    navigator.clipboard.writeText(EMBED_SNIPPET_CODE);
    setIsEmbedCopied(true);
    trackEvent("copy_embed_widget", { page: "/calculator" });
    setTimeout(() => setIsEmbedCopied(false), 2500);
  }

  const calculatorJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Enterprise Automation ROI & B-BBEE 135% Procurement Calculator",
    url: "https://techfusion-ventures.xyz/calculator",
    applicationCategory: "BusinessApplication",
    operatingSystem: "All",
    description:
      "Interactive enterprise calculator estimating annual staff hours reclaimed, audit rework avoidance, payback period, and B-BBEE Level 1 (135%) recognized procurement spend.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "ZAR" },
    provider: {
      "@type": "Organization",
      name: "Techfusion Automata (Pty) Ltd",
      url: "https://techfusion-ventures.xyz",
    },
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 py-12 md:py-20 max-w-6xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(calculatorJsonLd) }}
      />

      <header className="max-w-3xl mb-10">
        <p className="font-mono text-xs text-accent-dark mb-3">
          Enterprise ROI &amp; B-BBEE 135% estimator · Zero login
        </p>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground leading-[1.15] mb-3 text-balance">
          Estimate the annual cost of manual document work and audit rework
        </h1>
        <p className="text-sm sm:text-base text-accent-dark leading-relaxed">
          Enter four operational figures to model staff capacity reclaimed, conservative error reduction, and 135% B-BBEE Level 1 procurement recognition. Grounded in our{" "}
          <Link
            href="/case-studies"
            className="text-foreground underline underline-offset-4 hover:text-white transition-colors"
          >
            delivery dossiers
          </Link>{" "}
          and{" "}
          <Link
            href="/research"
            className="text-foreground underline underline-offset-4 hover:text-white transition-colors"
          >
            methodology
          </Link>
          .
        </p>
      </header>

      <div
        className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8"
        role="group"
        aria-label="Workflow profile presets"
      >
        {SCENARIO_PRESETS.map((preset) => {
          const isSelected = selectedPreset.id === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handlePresetSelect(preset)}
              className={`text-left px-4 py-3.5 rounded-xl border transition-colors ${FOCUS_RING} ${
                isSelected
                  ? "bg-surface-100 border-accent-light/70"
                  : "bg-background border-surface-200 hover:border-accent-dark/60"
              }`}
            >
              <span className="block text-sm font-medium text-foreground">
                {preset.label}
              </span>
              <span className="block text-xs text-accent-dark mt-0.5">
                {preset.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-5 rounded-xl bg-surface-100/50 border border-surface-200 p-6 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-surface-200">
            <h2 className="text-base font-medium text-foreground">
              Operational inputs
            </h2>
            <button
              type="button"
              onClick={() => handlePresetSelect(selectedPreset)}
              className={`inline-flex items-center gap-1.5 text-xs text-accent-dark hover:text-foreground transition-colors rounded ${FOCUS_RING}`}
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Reset</span>
            </button>
          </div>

          <div className="space-y-2">
            <span className="text-xs text-accent-dark block">Currency</span>
            <div
              className="grid grid-cols-4 gap-1 p-1 rounded-lg bg-background border border-surface-200"
              role="group"
              aria-label="Select currency"
            >
              {CURRENCY_ORDER.map((code) => {
                const isActive = currency === code;
                return (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleCurrencyChange(code)}
                    className={`h-8 rounded-md text-xs font-mono transition-colors ${FOCUS_RING} ${
                      isActive
                        ? "bg-accent-light text-background font-medium"
                        : "text-accent-dark hover:text-foreground"
                    }`}
                  >
                    {CURRENCIES[code].label} ({CURRENCIES[code].symbol})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="monthlyWorkflowVolume" className="text-sm text-foreground">
                  Monthly documents or cases
                </label>
                <span className="text-xs font-mono tabular-nums text-accent-dark shrink-0">
                  {results.clampedInputs.monthlyWorkflowVolume.toLocaleString("en-ZA")}/mo
                </span>
              </div>
              <input
                id="monthlyWorkflowVolume"
                type="number"
                min={0}
                max={10000000}
                step={100}
                value={inputs.monthlyWorkflowVolume}
                onChange={(e) => updateField("monthlyWorkflowVolume", e.target.value)}
                className={INPUT_CLASS}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="manualMinutesPerRun" className="text-sm text-foreground">
                  Manual handling time per item
                </label>
                <span className="text-xs font-mono tabular-nums text-accent-dark shrink-0">
                  {results.clampedInputs.manualMinutesPerRun} min
                </span>
              </div>
              <input
                id="manualMinutesPerRun"
                type="number"
                min={0}
                max={10000}
                step={1}
                value={inputs.manualMinutesPerRun}
                onChange={(e) => updateField("manualMinutesPerRun", e.target.value)}
                className={INPUT_CLASS}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="hourlyStaffCost" className="text-sm text-foreground">
                  Average hourly staff cost
                </label>
                <span className="text-xs font-mono tabular-nums text-accent-dark shrink-0">
                  {formatCurrencyAmount(results.clampedInputs.hourlyStaffCost, currency)}/hr
                </span>
              </div>
              <input
                id="hourlyStaffCost"
                type="number"
                min={0}
                max={100000}
                step={currency === "ZAR" ? 20 : 5}
                value={inputs.hourlyStaffCost}
                onChange={(e) => updateField("hourlyStaffCost", e.target.value)}
                className={INPUT_CLASS}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="annualContractSpend" className="text-sm text-foreground">
                  Estimated annual project budget
                </label>
                <span className="text-xs font-mono tabular-nums text-accent-dark shrink-0">
                  {formatCurrencyAmount(results.clampedInputs.annualContractSpend, currency)}
                </span>
              </div>
              <input
                id="annualContractSpend"
                type="number"
                min={0}
                max={500000000}
                step={currency === "ZAR" ? 25000 : 1000}
                value={inputs.annualContractSpend}
                onChange={(e) => updateField("annualContractSpend", e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="pt-4 border-t border-surface-200">
            <button
              type="button"
              aria-expanded={isAdvancedOpen}
              aria-controls="ventures-advanced-settings"
              onClick={() => setIsAdvancedOpen((prev) => !prev)}
              className={`w-full flex items-center justify-between text-xs text-accent-dark hover:text-foreground py-1 transition-colors rounded ${FOCUS_RING}`}
            >
              <span>Advanced automation &amp; compliance assumptions</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${isAdvancedOpen ? "rotate-180" : ""}`}
                strokeWidth={1.5}
              />
            </button>

            {isAdvancedOpen && (
              <div
                id="ventures-advanced-settings"
                className="mt-4 pt-4 border-t border-surface-200 space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <label htmlFor="targetAutomationRatePct" className="text-foreground">
                      Base automation coverage
                    </label>
                    <span className="font-mono tabular-nums text-accent-dark">
                      {results.clampedInputs.targetAutomationRatePct}% (effective{" "}
                      {results.effectiveAutomationRatePct}%)
                    </span>
                  </div>
                  <input
                    id="targetAutomationRatePct"
                    type="range"
                    min={0}
                    max={90}
                    value={results.clampedInputs.targetAutomationRatePct}
                    onChange={(e) => updateField("targetAutomationRatePct", e.target.value)}
                    className="w-full accent-accent-light cursor-pointer"
                  />
                  <div className="flex justify-between text-xs font-mono text-accent-dark">
                    <span>0%</span>
                    <span>60% typical</span>
                    <span>90%</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <label htmlFor="costPerComplianceDefect" className="text-foreground">
                      Rework or audit cost per error
                    </label>
                    <span className="font-mono tabular-nums text-accent-dark">
                      {formatCurrencyAmount(results.clampedInputs.costPerComplianceDefect, currency)}
                    </span>
                  </div>
                  <input
                    id="costPerComplianceDefect"
                    type="number"
                    min={0}
                    max={5000000}
                    step={currency === "ZAR" ? 100 : 25}
                    value={inputs.costPerComplianceDefect}
                    onChange={(e) => updateField("costPerComplianceDefect", e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="lg:col-span-7 rounded-xl bg-surface-100/50 border border-surface-200 p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-surface-200">
            <h2 className="text-base font-medium text-foreground">
              12-month financial impact
            </h2>
            <div
              className="inline-grid grid-cols-3 gap-1 p-1 rounded-lg bg-background border border-surface-200 self-start sm:self-auto"
              role="group"
              aria-label="Select projection scenario"
            >
              {SCENARIO_OPTIONS.map((option) => {
                const isActive = scenario === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleScenarioChange(option.id)}
                    className={`h-7 px-3 rounded-md text-xs font-mono transition-colors ${FOCUS_RING} ${
                      isActive
                        ? "bg-accent-light text-background font-medium"
                        : "text-accent-dark hover:text-foreground"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-surface-200">
            <div>
              <p className="text-xs text-accent-dark mb-1">
                Estimated annual operational impact
              </p>
              <div className="text-3xl sm:text-4xl font-semibold font-mono tabular-nums text-foreground tracking-tight">
                {formatCurrencyAmount(results.grossAnnualBenefit, currency)}
                <span className="text-sm font-normal text-accent-dark"> / yr</span>
              </div>
              <p className="text-xs text-accent-dark mt-1.5 font-mono tabular-nums">
                {results.netRoiPct > 0 ? `+${results.netRoiPct}%` : `${results.netRoiPct}%`} net ROI ·{" "}
                {formatCurrencyAmount(results.grossMonthlyBenefit, currency)}/mo
              </p>
            </div>
            <div className="sm:text-right font-mono tabular-nums">
              <p className="text-xs text-accent-dark">Payback period</p>
              <p className="text-lg font-medium text-emerald-400 whitespace-nowrap mt-0.5">
                {paybackLabel} ({results.grossReturnMultiple}x)
              </p>
            </div>
          </div>

          <div className="divide-y divide-surface-200">
            <div className="pb-4 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-medium text-foreground">
                  Direct staff capacity reclaimed
                </p>
                <p className="text-xs text-accent-dark leading-relaxed">
                  {results.annualHoursReclaimed.toLocaleString("en-ZA")} hours/yr ({results.effectiveAutomationRatePct}% of{" "}
                  {results.annualManualHours.toLocaleString("en-ZA")} manual hours). Covers budget on its own in{" "}
                  <span className="text-foreground tabular-nums">{hardPaybackLabel}</span>.
                </p>
              </div>
              <span className="font-mono text-sm font-medium tabular-nums text-foreground shrink-0">
                +{formatCurrencyAmount(results.annualLaborSavings, currency)}/yr
              </span>
            </div>

            <div className="py-4 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-medium text-foreground">
                  Estimated audit &amp; rework avoidance
                </p>
                <p className="text-xs text-accent-dark leading-relaxed">
                  ~{results.avoidedDefectCount.toLocaleString("en-ZA")} prevented data and compliance errors/yr via automated validation and human sign-off gates (down from{" "}
                  {results.unguardedDefectCount.toLocaleString("en-ZA")}).
                </p>
              </div>
              <span className="font-mono text-sm font-medium tabular-nums text-foreground shrink-0">
                +{formatCurrencyAmount(results.annualComplianceRiskSavings, currency)}/yr
              </span>
            </div>

            <div className="pt-4 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-medium text-foreground">
                  B-BBEE Level 1 (135%) procurement value
                </p>
                <p className="text-xs text-accent-dark leading-relaxed">
                  100% Black-Owned EME recognition adds{" "}
                  <span className="text-emerald-400 font-mono tabular-nums">
                    +{formatCurrencyAmount(results.bbbeeProcurementBonus, currency)}
                  </span>{" "}
                  preferential procurement surplus on your scorecard.
                </p>
              </div>
              <span className="font-mono text-sm font-medium tabular-nums text-foreground shrink-0">
                {formatCurrencyAmount(results.bbbeeRecognizedSpend, currency)}
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-surface-200 text-xs leading-relaxed">
            <p className="text-foreground/90">
              <span className="text-accent-dark">Verified benchmark:</span>{" "}
              {selectedPreset.benchmark.summary}
            </p>
            <p className="text-accent-dark font-mono mt-1">
              {selectedPreset.benchmark.attribution} ·{" "}
              <Link
                href="/case-studies"
                className="text-foreground underline underline-offset-4 hover:text-white transition-colors"
              >
                Read dossiers
              </Link>
            </p>
          </div>

          <div className="pt-4 border-t border-surface-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={prefilledBookingHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`h-11 px-4 rounded-lg bg-accent-light text-background font-medium text-sm hover:bg-white transition-colors inline-flex items-center justify-center gap-2 ${FOCUS_RING}`}
            >
              <span>Book 30-min scoping call</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
            </a>
            <button
              type="button"
              aria-expanded={isEmailFormOpen}
              aria-controls="ventures-email-blueprint-panel"
              onClick={() => setIsEmailFormOpen((prev) => !prev)}
              className={`h-11 px-4 rounded-lg bg-background text-foreground font-medium text-sm border border-surface-200 hover:border-accent-dark transition-colors inline-flex items-center justify-center gap-2 ${FOCUS_RING}`}
            >
              <Mail className="w-4 h-4 shrink-0 text-accent-dark" strokeWidth={1.5} />
              <span>Email breakdown &amp; blueprint</span>
            </button>
          </div>

          {isEmailFormOpen && (
            <div
              id="ventures-email-blueprint-panel"
              className="p-5 rounded-lg bg-background border border-surface-200 space-y-4"
            >
              {!isLeadSubmitted ? (
                <form onSubmit={handleLeadSubmit} className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-foreground">
                      Email your 1-page summary and sample blueprint
                    </h3>
                    <p className="text-xs text-accent-dark mt-1">
                      Receive your figures, B-BBEE 135% calculation, and a 4-step architecture overview to share internally.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="sm:col-span-2 space-y-1">
                      <label htmlFor="venturesLeadEmail" className="text-xs text-foreground block">
                        Work email
                      </label>
                      <input
                        id="venturesLeadEmail"
                        type="email"
                        required
                        placeholder="you@organisation.co.za"
                        value={leadEmail}
                        onChange={(e) => setLeadEmail(e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="venturesLeadName" className="text-xs text-accent-dark block">
                        Name (optional)
                      </label>
                      <input
                        id="venturesLeadName"
                        type="text"
                        placeholder="Thabo"
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="venturesLeadOrg" className="text-xs text-accent-dark block">
                        Organisation (optional)
                      </label>
                      <input
                        id="venturesLeadOrg"
                        type="text"
                        placeholder="Gauteng Logistics"
                        value={leadOrganization}
                        onChange={(e) => setLeadOrganization(e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  {leadError && (
                    <p className="text-xs text-red-400" role="alert">
                      {leadError}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-accent-dark">
                      POPIA compliant · Unsubscribe anytime
                    </span>
                    <button
                      type="submit"
                      disabled={isSubmittingLead}
                      className={`h-9 px-4 rounded-lg bg-accent-light hover:bg-white text-background font-medium text-xs transition-colors disabled:opacity-60 ${FOCUS_RING}`}
                    >
                      {isSubmittingLead ? "Sending..." : "Send breakdown & blueprint"}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-foreground">
                      {`Sent — Your ${selectedPreset.label} summary & blueprint`}
                    </h3>
                    <p className="text-xs text-accent-dark mt-0.5">
                      Dispatched to <span className="text-foreground">{leadEmail}</span>. Copy or print your 1-page summary below.
                    </p>
                  </div>

                  <ol className="space-y-1.5 text-xs text-foreground/90 list-decimal list-inside border-t border-surface-200 pt-3">
                    {selectedPreset.blueprintSteps.map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ol>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className={`h-9 px-3 rounded-lg bg-surface-100 hover:border-accent-dark border border-surface-200 text-xs font-mono text-foreground inline-flex items-center gap-1.5 transition-colors ${FOCUS_RING}`}
                    >
                      {isSummaryCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
                          <span>Copied summary</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-accent-dark" strokeWidth={1.5} />
                          <span>Copy CFO summary</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className={`h-9 px-3 rounded-lg bg-surface-100 hover:border-accent-dark border border-surface-200 text-xs font-mono text-foreground inline-flex items-center gap-1.5 transition-colors ${FOCUS_RING}`}
                    >
                      <Printer className="w-3.5 h-3.5 text-accent-dark" strokeWidth={1.5} />
                      <span>Print / Save PDF</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-accent-dark">
            <span>Calendly pre-fills your figures automatically.</span>
            <Link
              href="/research"
              className="text-foreground underline underline-offset-4 hover:text-white transition-colors"
            >
              View methodology
            </Link>
          </div>
        </section>
      </div>

      <section
        id="tmps-reseller-trap"
        aria-labelledby="tmps-reseller-heading"
        className="mt-10 rounded-xl bg-surface-100/50 border border-surface-200 p-6 sm:p-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs text-accent-dark">
              B-BBEE TMPS Audit Readiness · Direct Engineering vs. Licence Pass-Through
            </p>
            <h2
              id="tmps-reseller-heading"
              className="text-lg sm:text-xl font-semibold text-foreground"
            >
              TMPS Reseller Trap vs. Genuine Local Engineering
            </h2>
            <p className="text-sm text-foreground/85 leading-relaxed">
              Direct offshore USD spend on foreign AI APIs or SaaS licences is typically excluded
              from South African <strong className="text-foreground font-medium">Total Measured Procurement Spend (TMPS)</strong>, and mere &ldquo;pass-through&rdquo; licence resellers risk
              auditor look-through invalidation. Commissioning custom AI, MCP automation, or{" "}
              <span className="font-mono text-foreground">R0/seat</span> software directly from{" "}
              <strong className="text-foreground font-medium">Techfusion Automata (Pty) Ltd</strong>{" "}
              (CIPC <span className="font-mono text-foreground">2026/399837/07</span>, 100% Black
              Youth-Owned Level 1 B-BBEE EME) keeps 100% of ex-VAT invoice spend inside TMPS with
              genuine South African engineering delivery.
            </p>
          </div>

          <div className="shrink-0 lg:w-72 rounded-lg bg-background border border-surface-200 p-4 space-y-2">
            <p className="font-mono text-xs text-accent-dark">Recognised Spend Formula</p>
            <p className="font-mono text-base font-semibold tabular-nums text-emerald-400">
              Invoice (Excl. VAT) &times; 1.35
            </p>
            <p className="text-xs text-accent-dark leading-relaxed">
              Unlocks 135% Level 1 recognition plus{" "}
              <span className="text-foreground">51%+ Black-Owned</span> Preferential Procurement
              sub-minimum credit.
            </p>
          </div>
        </div>
      </section>

      {isEmbedVisible && (
        <section id="embed" className="mt-12 pt-8 border-t border-surface-200">
          <div className="rounded-xl bg-surface-100/50 border border-surface-200 p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <p className="font-mono text-xs text-accent-dark">Publisher embed</p>
                <h2 className="text-base font-medium text-foreground mt-0.5">
                  Embed this calculator on your site
                </h2>
              </div>
              <button
                type="button"
                onClick={handleCopyEmbed}
                className={`h-9 px-4 rounded-lg bg-accent-light text-background font-mono text-xs font-medium hover:bg-white transition-colors inline-flex items-center gap-2 shrink-0 self-start sm:self-auto ${FOCUS_RING}`}
              >
                {isEmbedCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Copied HTML</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Copy embed HTML</span>
                  </>
                )}
              </button>
            </div>
            <pre className="text-xs font-mono bg-background p-4 rounded-lg border border-surface-200 overflow-x-auto text-accent-dark whitespace-pre-wrap">
              {EMBED_SNIPPET_CODE}
            </pre>
          </div>
        </section>
      )}
    </div>
  );
}
