import express from 'express';
import dotenv from 'dotenv';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import { validateChatPayload } from './src/utils/portfolioCalculations.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SYSTEM_INSTRUCTION = `You are the portfolio assistant for Intezar Mehdi's personal website.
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

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '64kb' }));

  app.post('/api/chat', async (req, res) => {
    const validation = validateChatPayload(req.body);
    if (!validation.isValid) {
      res.status(400).json({ error: validation.error });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error:
          'Assistant service is not configured yet. Please configure GEMINI_API_KEY in Settings > Secrets, or reach Intezar directly at ims558429@gmail.com.',
      });
      return;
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
              systemInstruction: SYSTEM_INSTRUCTION,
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
        res.status(502).json({
          error: 'The assistant returned an empty response. Please try rephrasing your question.',
        });
        return;
      }

      res.json({ reply: responseText });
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
      res.status(status >= 400 && status < 600 ? status : 500).json({
        error: message,
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
