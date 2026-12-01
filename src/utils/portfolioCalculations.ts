export interface SliverMetricsResult {
  count: number;
  averageWeight: number;
  stdDev: number;
  cvPercent: number;
  grainDeviationPercent: number;
  qualityStatus: 'Optimal' | 'Watch' | 'Out of Spec';
}

export function calculateSliverMetrics(
  weights: number[],
  targetGrain = 60
): SliverMetricsResult {
  const validWeights = weights.filter((w) => Number.isFinite(w) && w > 0);
  if (validWeights.length === 0) {
    return {
      count: 0,
      averageWeight: 0,
      stdDev: 0,
      cvPercent: 0,
      grainDeviationPercent: 0,
      qualityStatus: 'Watch',
    };
  }

  const count = validWeights.length;
  const sum = validWeights.reduce((acc, val) => acc + val, 0);
  const averageWeight = sum / count;

  const variance =
    count > 1
      ? validWeights.reduce((acc, val) => acc + (val - averageWeight) ** 2, 0) /
        (count - 1)
      : 0;
  const stdDev = Math.sqrt(variance);
  const cvPercent = averageWeight > 0 ? (stdDev / averageWeight) * 100 : 0;
  const grainDeviationPercent =
    targetGrain > 0 ? ((averageWeight - targetGrain) / targetGrain) * 100 : 0;

  let qualityStatus: SliverMetricsResult['qualityStatus'] = 'Optimal';
  if (cvPercent > 2.5 || Math.abs(grainDeviationPercent) > 3.0) {
    qualityStatus = 'Out of Spec';
  } else if (cvPercent > 1.5 || Math.abs(grainDeviationPercent) > 1.5) {
    qualityStatus = 'Watch';
  }

  return {
    count,
    averageWeight: Number(averageWeight.toFixed(2)),
    stdDev: Number(stdDev.toFixed(3)),
    cvPercent: Number(cvPercent.toFixed(2)),
    grainDeviationPercent: Number(grainDeviationPercent.toFixed(2)),
    qualityStatus,
  };
}

export interface StockoutInput {
  currentStock: number;
  dailyDemand: number;
  leadTimeDays: number;
  demandVolatility: number; // percentage e.g. 10 = 10%
}

export interface StockoutPredictionResult {
  daysOfCover: number;
  safetyStock: number;
  reorderPoint: number;
  riskProbability: number; // 0-100
  riskLevel: 'Low' | 'Moderate' | 'High';
}

export function predictStockoutRisk(input: StockoutInput): StockoutPredictionResult {
  const safeStock = Math.max(0, input.currentStock);
  const safeDemand = Math.max(0.1, input.dailyDemand);
  const safeLeadTime = Math.max(1, input.leadTimeDays);
  const safeVolatility = Math.max(0, Math.min(100, input.demandVolatility));

  const daysOfCover = safeStock / safeDemand;
  // Z-score ~ 1.65 for 95% service level
  const zScore = 1.65;
  const demandStd = safeDemand * (safeVolatility / 100);
  const safetyStock = zScore * demandStd * Math.sqrt(safeLeadTime);
  const reorderPoint = safeDemand * safeLeadTime + safetyStock;

  // Logistic scoring of deficit relative to reorder point
  const margin = (safeStock - reorderPoint) / Math.max(1, reorderPoint);
  const rawProb = 1 / (1 + Math.exp(4.2 * margin));
  const riskProbability = Math.round(Math.max(1, Math.min(99, rawProb * 100)));

  let riskLevel: StockoutPredictionResult['riskLevel'] = 'Low';
  if (riskProbability >= 60) {
    riskLevel = 'High';
  } else if (riskProbability >= 30) {
    riskLevel = 'Moderate';
  }

  return {
    daysOfCover: Number(daysOfCover.toFixed(1)),
    safetyStock: Math.round(safetyStock),
    reorderPoint: Math.round(reorderPoint),
    riskProbability,
    riskLevel,
  };
}

export interface PortfolioSimulationParams {
  initialValue: number;
  expectedReturnPercent: number;
  volatilityPercent: number;
  years: number;
}

export interface PortfolioProjectionPoint {
  year: number;
  expected: number;
  upperBand: number;
  lowerBand: number;
}

export interface PortfolioSimulationSummary {
  points: PortfolioProjectionPoint[];
  finalExpected: number;
  finalDownside: number;
  returnToRiskRatio: number;
}

export function simulatePortfolioPaths(
  params: PortfolioSimulationParams
): PortfolioSimulationSummary {
  const initial = Math.max(100, params.initialValue);
  const mu = params.expectedReturnPercent / 100;
  const sigma = Math.max(0.01, params.volatilityPercent / 100);
  const years = Math.max(1, Math.min(20, Math.round(params.years)));

  const points: PortfolioProjectionPoint[] = [];
  for (let t = 0; t <= years; t++) {
    // Log-normal geometric Brownian motion analytical quantiles (median & +/- 1 std dev)
    const drift = (mu - 0.5 * sigma * sigma) * t;
    const spread = sigma * Math.sqrt(t);
    const expected = initial * Math.exp(mu * t);
    const upperBand = initial * Math.exp(drift + spread);
    const lowerBand = initial * Math.exp(drift - spread);
    points.push({
      year: t,
      expected: Math.round(expected),
      upperBand: Math.round(upperBand),
      lowerBand: Math.round(lowerBand),
    });
  }

  const last = points[points.length - 1];
  const riskFreeRate = 0.04;
  const returnToRiskRatio = Number(((mu - riskFreeRate) / sigma).toFixed(2));

  return {
    points,
    finalExpected: last.expected,
    finalDownside: last.lowerBand,
    returnToRiskRatio,
  };
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormData, string>>;
}

export function validateContactForm(data: ContactFormData): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormData, string>> = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!data.email.trim() || !emailPattern.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!data.subject.trim() || data.subject.trim().length < 3) {
    errors.subject = 'Please provide a brief subject.';
  }
  if (!data.message.trim() || data.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(data: ContactFormData, recipient = 'ims558429@gmail.com'): string {
  const subject = encodeURIComponent(data.subject.trim() || 'Portfolio Inquiry');
  const body = encodeURIComponent(
    `Hello Intezar,\n\n${data.message.trim()}\n\nBest regards,\n${data.name.trim()} (${data.email.trim()})`
  );
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}

export interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

export interface ChatPayloadValidation {
  isValid: boolean;
  message: string;
  history: ChatTurn[];
  error?: string;
}

export function validateChatPayload(payload: unknown): ChatPayloadValidation {
  if (!payload || typeof payload !== 'object') {
    return {
      isValid: false,
      message: '',
      history: [],
      error: 'Invalid request body.',
    };
  }

  const raw = payload as { message?: unknown; history?: unknown };
  const rawMessage = typeof raw.message === 'string' ? raw.message.trim() : '';

  if (!rawMessage) {
    return {
      isValid: false,
      message: '',
      history: [],
      error: 'Please enter a message before sending.',
    };
  }

  if (rawMessage.length > 1000) {
    return {
      isValid: false,
      message: '',
      history: [],
      error: 'Message is too long (maximum 1000 characters).',
    };
  }

  const sanitizedHistory: ChatTurn[] = [];
  if (Array.isArray(raw.history)) {
    const recent = raw.history.slice(-10);
    for (const item of recent) {
      if (
        item &&
        typeof item === 'object' &&
        ((item as { role?: unknown }).role === 'user' ||
          (item as { role?: unknown }).role === 'model') &&
        typeof (item as { text?: unknown }).text === 'string'
      ) {
        const text = (item as { text: string }).text.trim();
        if (text.length > 0 && text.length <= 2000) {
          sanitizedHistory.push({
            role: (item as { role: 'user' | 'model' }).role,
            text,
          });
        }
      }
    }
  }

  return {
    isValid: true,
    message: rawMessage,
    history: sanitizedHistory,
  };
}
