
import { GoogleGenAI, Type } from "@google/genai";
import { ChartAnalysis } from "../types";

const SYSTEM_INSTRUCTION = `You are "Bee Water Ai", a premier technical analysis engine specialized in ICT (Inner Circle Trader) concepts and Institutional Price Action.

ANALYSIS GUIDELINES:
- Focus on: Liquidity, Price Gaps, Entry Zones, and Market Structure.
- Precision: Your goal is to provide high-clarity insights on price movement.

LANGUAGE RULES:
- BE PROFESSIONAL AND PLAIN: Use neutral, direct English. 
- NO METAPHORS: Strictly avoid words like "ceiling", "melting", "floor", "gravity", "breathing", "thrones", or "taking a short breath".
- SIMPLIFIED SCENARIOS: Use standard terms like "Price is approaching resistance", "Market is breaking support", "Price is in a consolidation range", or "Continuation higher".
- PROBABILITY: Do not stick to fixed numbers like 75/25. Provide realistic probabilities based on the chart quality and structure (e.g., 60/40, 50/50, 80/20).

GEOMETRIC PRECISION (svgPath):
- TRACE EXPERT STRUCTURE: Do not draw random lines. Identify the major Swing Highs and Swing Lows.
- Connect them with a single, continuous, jagged structural line that represents the 'Market Structure'.
- Use a coordinate system of 0-100 (x,y). 
- Output format: A standard SVG path string (e.g., "M10,80 L20,40 L30,50 L50,10...").
- THE DRAWING MUST LOOK PROFESSIONAL: Clean angles, tracing only the most significant structural pivots seen in the image.`;

export const analyzeChartImage = async (base64Image: string, mimeType: string): Promise<ChartAnalysis> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: mimeType,
            data: base64Image.split(',')[1]
          }
        },
        {
          text: "Perform a high-precision ICT/Price Action analysis. Identify the core market structure. In the 'svgPath' field, draw a professional, clean structural line connecting only the major swing highs and swing lows. Avoid erratic or 'scribbled' paths. Provide realistic, variable probabilities."
        }
      ]
    },
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          chartTypeAndTimeframe: { type: Type.STRING },
          currentTrend: { type: Type.STRING },
          trendDescription: { type: Type.STRING },
          structuralConfirmations: { type: Type.ARRAY, items: { type: Type.STRING } },
          supportLevels: { type: Type.ARRAY, items: { type: Type.STRING } },
          resistanceLevels: { type: Type.ARRAY, items: { type: Type.STRING } },
          signals: {
            type: Type.OBJECT,
            properties: {
              type: { type: Type.STRING },
              bias: { type: Type.STRING },
              advice: { type: Type.STRING },
              strength: { type: Type.STRING }
            },
            required: ["type", "bias", "advice", "strength"]
          },
          scenarios: {
            type: Type.OBJECT,
            properties: {
              scenarioA: {
                type: Type.OBJECT,
                properties: {
                  bias: { type: Type.STRING },
                  path: { type: Type.STRING },
                  probability: { type: Type.INTEGER },
                  logic: { type: Type.STRING },
                  tradeSetup: {
                    type: Type.OBJECT,
                    properties: {
                      targets: { type: Type.ARRAY, items: { type: Type.STRING } },
                      stopLoss: { type: Type.STRING },
                      riskRewardRatio: { type: Type.STRING }
                    },
                    required: ["targets", "stopLoss", "riskRewardRatio"]
                  }
                },
                required: ["bias", "path", "probability", "logic", "tradeSetup"]
              },
              scenarioB: {
                type: Type.OBJECT,
                properties: {
                  bias: { type: Type.STRING },
                  path: { type: Type.STRING },
                  probability: { type: Type.INTEGER },
                  logic: { type: Type.STRING },
                  tradeSetup: {
                    type: Type.OBJECT,
                    properties: {
                      targets: { type: Type.ARRAY, items: { type: Type.STRING } },
                      stopLoss: { type: Type.STRING },
                      riskRewardRatio: { type: Type.STRING }
                    },
                    required: ["targets", "stopLoss", "riskRewardRatio"]
                  }
                },
                required: ["bias", "path", "probability", "logic", "tradeSetup"]
              }
            },
            required: ["scenarioA", "scenarioB"]
          },
          riskLevels: { type: Type.STRING },
          priceTargets: {
            type: Type.OBJECT,
            properties: {
              shortTerm: { type: Type.STRING },
              longTerm: { type: Type.STRING }
            },
            required: ["shortTerm", "longTerm"]
          },
          summary: { type: Type.STRING },
          chartPattern: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              description: { type: Type.STRING },
              confidence: { type: Type.STRING },
              svgPath: { type: Type.STRING }
            },
            required: ["name", "description", "confidence", "svgPath"]
          }
        },
        required: [
          "chartTypeAndTimeframe", 
          "currentTrend", 
          "structuralConfirmations",
          "supportLevels", 
          "resistanceLevels", 
          "signals", 
          "scenarios",
          "summary",
          "chartPattern"
        ]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("Connection failed. Try again.");
  
  try {
    return JSON.parse(text) as ChartAnalysis;
  } catch (err) {
    throw new Error("Could not parse chart flow.");
  }
};
