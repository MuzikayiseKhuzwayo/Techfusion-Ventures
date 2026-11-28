export type ScenarioMode = "conservative" | "realistic" | "aggressive";
export type CurrencyCode = "ZAR" | "USD" | "GBP" | "EUR";

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  locale: string;
  rateFromZar: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  ZAR: { code: "ZAR", symbol: "R", label: "ZAR", locale: "en-ZA", rateFromZar: 1 },
  USD: { code: "USD", symbol: "$", label: "USD", locale: "en-US", rateFromZar: 1 / 18.5 },
  GBP: { code: "GBP", symbol: "£", label: "GBP", locale: "en-GB", rateFromZar: 0.79 / 18.5 },
  EUR: { code: "EUR", symbol: "€", label: "EUR", locale: "de-DE", rateFromZar: 0.92 / 18.5 },
};

export interface CalculatorInputs {
  monthlyWorkflowVolume: number;
  manualMinutesPerRun: number;
  hourlyStaffCost: number;
  targetAutomationRatePct: number;
  costPerComplianceDefect: number;
  annualContractSpend: number;
}

export interface CalculatorResults {
  clampedInputs: CalculatorInputs;
  scenario: ScenarioMode;
  effectiveAutomationRatePct: number;
  annualManualHours: number;
  annualHoursReclaimed: number;
  annualManualLaborCost: number;
  annualLaborSavings: number;
  unguardedDefectCount: number;
  guardedDefectCount: number;
  avoidedDefectCount: number;
  annualComplianceRiskSavings: number;
  grossAnnualBenefit: number;
  grossMonthlyBenefit: number;
  netAnnualBenefit: number;
  netRoiPct: number;
  grossReturnMultiple: number;
  paybackMonths: number;
  hardSavingsPaybackMonths: number;
  bbbeeRecognizedSpend: number;
  bbbeeProcurementBonus: number;
}

const SCENARIO_FACTORS: Record<
  ScenarioMode,
  { automationMultiplier: number; defectConfidence: number }
> = {
  conservative: { automationMultiplier: 0.75, defectConfidence: 0.65 },
  realistic: { automationMultiplier: 1.0, defectConfidence: 0.8 },
  aggressive: { automationMultiplier: 1.2, defectConfidence: 0.92 },
};

function clampFinite(value: unknown, fallback: number, min: number, max: number): number {
  const parsed = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(parsed)) {
    return fallback;
  }
  return Math.min(max, Math.max(min, parsed));
}

export function formatCurrencyAmount(value: number, currency: CurrencyCode): string {
  const rounded = Math.round(value);
  if (currency === "ZAR") {
    return `R ${rounded.toLocaleString("en-ZA")}`;
  }
  const { locale, code } = CURRENCIES[currency];
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: code,
    maximumFractionDigits: 0,
  }).format(rounded);
}

export function convertCalculatorCurrency(
  inputs: CalculatorInputs,
  from: CurrencyCode,
  to: CurrencyCode
): CalculatorInputs {
  if (from === to) return inputs;
  const ratio = CURRENCIES[to].rateFromZar / CURRENCIES[from].rateFromZar;
  const roundToStep = (val: number, step: number) =>
    Math.max(0, Math.round((val * ratio) / step) * step);

  return {
    ...inputs,
    hourlyStaffCost: Math.max(1, roundToStep(inputs.hourlyStaffCost, to === "ZAR" ? 20 : 5)),
    costPerComplianceDefect: roundToStep(inputs.costPerComplianceDefect, to === "ZAR" ? 100 : 10),
    annualContractSpend: Math.max(100, roundToStep(inputs.annualContractSpend, to === "ZAR" ? 10000 : 500)),
  };
}

export function calculateEnterpriseRoi(
  raw: Partial<CalculatorInputs>,
  scenario: ScenarioMode = "conservative"
): CalculatorResults {
  const factor = SCENARIO_FACTORS[scenario];

  const clampedInputs: CalculatorInputs = {
    monthlyWorkflowVolume: Math.round(clampFinite(raw.monthlyWorkflowVolume, 1800, 0, 10_000_000)),
    manualMinutesPerRun: clampFinite(raw.manualMinutesPerRun, 15, 0, 10_000),
    hourlyStaffCost: clampFinite(raw.hourlyStaffCost, 380, 0, 100_000),
    targetAutomationRatePct: clampFinite(raw.targetAutomationRatePct, 60, 0, 90),
    costPerComplianceDefect: clampFinite(raw.costPerComplianceDefect, 1200, 0, 5_000_000),
    annualContractSpend: clampFinite(raw.annualContractSpend, 480_000, 0, 500_000_000),
  };

  const annualVolume = clampedInputs.monthlyWorkflowVolume * 12;
  const effectiveAutomationRatePct = Math.min(
    92,
    Math.round(clampedInputs.targetAutomationRatePct * factor.automationMultiplier)
  );
  const automationRatio = effectiveAutomationRatePct / 100;

  const annualManualHours = Math.round((annualVolume * clampedInputs.manualMinutesPerRun) / 60);
  const annualHoursReclaimed = Math.round(annualManualHours * automationRatio);
  const annualManualLaborCost = Math.round(annualManualHours * clampedInputs.hourlyStaffCost);
  const annualLaborSavings = Math.round(annualHoursReclaimed * clampedInputs.hourlyStaffCost);

  const baselineDefectRate = 0.035;
  const guardedDefectRate = 0.008;
  const unguardedDefectCount = Math.round(annualVolume * baselineDefectRate);
  const rawAvoidedDefects = Math.round(
    annualVolume * (baselineDefectRate - guardedDefectRate) * automationRatio * factor.defectConfidence
  );
  const avoidedDefectCount = Math.min(unguardedDefectCount, Math.max(0, rawAvoidedDefects));
  const guardedDefectCount = Math.max(0, unguardedDefectCount - avoidedDefectCount);
  const annualComplianceRiskSavings = Math.round(
    avoidedDefectCount * clampedInputs.costPerComplianceDefect
  );

  const grossAnnualBenefit = annualLaborSavings + annualComplianceRiskSavings;
  const grossMonthlyBenefit = Math.round(grossAnnualBenefit / 12);
  const netAnnualBenefit = grossAnnualBenefit - clampedInputs.annualContractSpend;

  let netRoiPct = 0;
  let grossReturnMultiple = 0;
  let paybackMonths = 0;
  let hardSavingsPaybackMonths = 0;

  if (clampedInputs.annualContractSpend > 0) {
    netRoiPct = Number(
      ((netAnnualBenefit / clampedInputs.annualContractSpend) * 100).toFixed(1)
    );
    grossReturnMultiple = Number(
      (grossAnnualBenefit / clampedInputs.annualContractSpend).toFixed(1)
    );
    if (grossAnnualBenefit > 0) {
      paybackMonths = Number(
        Math.min(120, (clampedInputs.annualContractSpend / grossAnnualBenefit) * 12).toFixed(1)
      );
    }
    if (annualLaborSavings > 0) {
      hardSavingsPaybackMonths = Number(
        Math.min(120, (clampedInputs.annualContractSpend / annualLaborSavings) * 12).toFixed(1)
      );
    }
  }

  return {
    clampedInputs,
    scenario,
    effectiveAutomationRatePct,
    annualManualHours,
    annualHoursReclaimed,
    annualManualLaborCost,
    annualLaborSavings,
    unguardedDefectCount,
    guardedDefectCount,
    avoidedDefectCount,
    annualComplianceRiskSavings,
    grossAnnualBenefit,
    grossMonthlyBenefit,
    netAnnualBenefit,
    netRoiPct,
    grossReturnMultiple,
    paybackMonths,
    hardSavingsPaybackMonths,
    bbbeeRecognizedSpend: Math.round(clampedInputs.annualContractSpend * 1.35),
    bbbeeProcurementBonus: Math.round(clampedInputs.annualContractSpend * 0.35),
  };
}
