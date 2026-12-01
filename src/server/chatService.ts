import { GoogleGenAI } from '@google/genai';
import { validateChatPayload } from '../utils/portfolioCalculations.ts';

export const PORTFOLIO_SYSTEM_INSTRUCTION = `You are the portfolio assistant for Intezar Mehdi's personal website.
Answer visitor questions concisely, accurately, and professionally using ONLY the verified information below.
Do NOT invent dates, CGPA, graduation years, certificates, awards, proficiency percentages, or repository links. If asked for something not listed, honestly say it is not listed on the portfolio and suggest contacting Intezar directly.

VERIFIED PROFILE:
- Full Name: Intezar Mehdi
- Roles: Mathematics Student | Data Analyst | AI/ML Developer | Python Developer
- Education: Bachelor of Science in Mathematics (BS Mathematics), Department of CASPAM (Centre for Advanced Studies in Pure and Applied Mathematics), Bahauddin Zakariya University (BZU), Multan, Pakistan.
- Internship: Industrial Intern (Internee) at Masood Spinning Mill, Mahmood Group of Industries, Kabirwala, Pakistan.
- Internship Exposure: Carding Department, Breaker and Finisher, Simplex Department, Production Monitoring, Industrial Data Analysis, ERP and Industrial Systems, Process Efficiency.
- Projects:
  1. Digital Sliver Monitoring System (Completed Industrial Solution): Digital monitoring solution replacing manual sliver quality recording in the textile industry. Features digital sample weight recording; Card, Breaker, Finisher, and Simplex monitoring; average weight, CV%, and Grain% calculations; data visualization; and production quality monitoring. Tech: JavaScript, Data Analysis, Digital Data Management.
  2. Stockout Risk Prediction (Completed ML Project): Machine Learning project predicting inventory stockout risk from historical inventory data using Random Forest Classifier, data preprocessing, feature analysis, model training, classification, and evaluation. Tech: Python, Pandas, NumPy, Scikit-learn, Random Forest.
  3. Financial Mathematics & Portfolio Risk Modeling (Academic & Ongoing Research): Quantitative analysis, financial scenario simulation, mathematical modeling, and risk analysis. Tech: Mathematical Modeling, Probability, Python, Quantitative Analysis.
- Skills:
  - Programming: Python, JavaScript
  - Data Analytics: Data Analysis, Data Visualization, Microsoft Excel, Power BI, SQL
  - Artificial Intelligence: Machine Learning, Random Forest, Data Preprocessing, Predictive Analytics, AI Automation
  - Mathematics: Statistical Analysis, Mathematical Modeling, Probability, Quantitative Analysis
- Contact:
  - Email: ims558429@gmail.com
  - Mobile: 03287088212
  - LinkedIn: https://www.linkedin.com/in/intezar-mehdi-1829b5430/

Keep answers clear, structured, and under 140 words unless more detail is requested.`;

export interface ChatServiceResponse {
  status: number;
  body: {
    reply?: string;
    error?: string;
  };
}

export async function handlePortfolioChat(
  payload: unknown,
  apiKey: string | undefined
): Promise<ChatServiceResponse> {
  const validation = validateChatPayload(payload);
  if (!validation.isValid) {
    return {
      status: 400,
      body: { error: validation.error },
    };
  }

  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return {
      status: 503,
      body: {
        error:
          'Assistant service is not configured yet. Set GEMINI_API_KEY in Settings > Secrets (or Project Settings > Environment Variables on Vercel), or reach Intezar directly at ims558429@gmail.com.',
      },
    };
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const contents = [
      ...validation.history.map((turn) => ({
        role: turn.role,
        parts: [{ text: turn.text }],
      })),
      {
        role: 'user' as const,
        parts: [{ text: validation.message }],
      },
    ];

    let responseText: string | undefined;
    let lastError: unknown;

    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents,
          config: {
            systemInstruction: PORTFOLIO_SYSTEM_INSTRUCTION,
          },
        });
        responseText = response.text?.trim();
        lastError = undefined;
        break;
      } catch (err: unknown) {
        lastError = err;
        const status = (err as { status?: number })?.status;
        const isTransient = status === 503 || status === 429;
        if (!isTransient || attempt === 2) {
          break;
        }
        await new Promise((resolve) => setTimeout(resolve, 450 * (attempt + 1)));
      }
    }

    if (lastError) {
      throw lastError;
    }

    if (!responseText) {
      return {
        status: 502,
        body: {
          error: 'The assistant returned an empty response. Please try rephrasing your question.',
        },
      };
    }

    return {
      status: 200,
      body: { reply: responseText },
    };
  } catch (err: unknown) {
    let message =
      err instanceof Error ? err.message : 'Unable to reach the AI assistant right now.';
    try {
      const parsed = JSON.parse(message) as { error?: { message?: string } };
      if (parsed?.error?.message) {
        message = parsed.error.message;
      }
    } catch {
      // Keep plain message if not JSON
    }
    const status =
      typeof (err as { status?: number })?.status === 'number'
        ? (err as { status: number }).status
        : 500;
    return {
      status: status >= 400 && status < 600 ? status : 500,
      body: { error: message },
    };
  }
}
