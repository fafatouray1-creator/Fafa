import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini AI Client lazily/safely for Server-Side AI Support Assistant
const getGenAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API: Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", app: "Fafa Pay", version: "1.0.0", timestamp: new Date().toISOString() });
});

// API: Live Exchange Rates Proxy / Generator
app.get("/api/fx-rates", (req, res) => {
  // Base rates relative to 1 USD
  const baseRates: Record<string, { rate: number; name: string; symbol: string; flag: string; change24h: number }> = {
    USD: { rate: 1.0, name: "US Dollar", symbol: "$", flag: "🇺🇸", change24h: 0.0 },
    EUR: { rate: 0.922, name: "Euro", symbol: "€", flag: "🇪🇺", change24h: 0.15 },
    GBP: { rate: 0.785, name: "British Pound", symbol: "£", flag: "🇬🇧", change24h: -0.08 },
    CAD: { rate: 1.365, name: "Canadian Dollar", symbol: "CA$", flag: "🇨🇦", change24h: 0.04 },
    AUD: { rate: 1.528, name: "Australian Dollar", symbol: "A$", flag: "🇦🇺", change24h: -0.22 },
    JPY: { rate: 154.20, name: "Japanese Yen", symbol: "¥", flag: "🇯🇵", change24h: 0.45 },
    CHF: { rate: 0.892, name: "Swiss Franc", symbol: "CHF", flag: "🇨🇭", change24h: 0.02 },
    GMD: { rate: 68.50, name: "Gambian Dalasi", symbol: "D", flag: "🇬🇲", change24h: 0.10 },
    NGN: { rate: 1530.00, name: "Nigerian Naira", symbol: "₦", flag: "🇳🇬", change24h: -0.85 },
    KES: { rate: 129.50, name: "Kenyan Shilling", symbol: "KSh", flag: "🇰🇪", change24h: 0.12 },
    GHS: { rate: 15.20, name: "Ghanaian Cedi", symbol: "GH₵", flag: "🇬🇭", change24h: -0.30 },
    INR: { rate: 83.45, name: "Indian Rupee", symbol: "₹", flag: "🇮🇳", change24h: 0.05 },
    PHP: { rate: 58.10, name: "Philippine Peso", symbol: "₱", flag: "🇵🇭", change24h: -0.15 },
    BDT: { rate: 117.50, name: "Bangladeshi Taka", symbol: "৳", flag: "🇧🇩", change24h: 0.08 },
    ZAR: { rate: 18.25, name: "South African Rand", symbol: "R", flag: "🇿🇦", change24h: 0.32 },
    XOF: { rate: 604.80, name: "CFA Franc (WAEMU)", symbol: "CFA", flag: "🇸🇳", change24h: 0.15 },
    BRL: { rate: 5.42, name: "Brazilian Real", symbol: "R$", flag: "🇧🇷", change24h: -0.40 },
    MXN: { rate: 18.15, name: "Mexican Peso", symbol: "MX$", flag: "🇲🇽", change24h: 0.18 },
    SGD: { rate: 1.348, name: "Singapore Dollar", symbol: "S$", flag: "🇸🇬", change24h: -0.05 },
    AED: { rate: 3.673, name: "UAE Dirham", symbol: "AED", flag: "🇦🇪", change24h: 0.00 },
  };

  res.json({
    success: true,
    updatedAt: new Date().toISOString(),
    baseCurrency: "USD",
    rates: baseRates,
  });
});

// API: 24/7 AI Customer Support using Gemini
app.post("/api/support", async (req, res) => {
  try {
    const { message, context } = req.body;
    if (!message) {
      res.status(400).json({ error: "Message is required" });
      return;
    }

    const ai = getGenAI();
    if (!ai) {
      // Fallback friendly automated response if API key is not active
      res.json({
        reply: `Thank you for contacting Fafa Pay Support! Regarding "${message.slice(0, 40)}...": Our transfers are protected with AES-256 end-to-end encryption. Most transfers arrive in 1-5 minutes to mobile wallets & banks. You can track your transaction anytime in the Dashboard.`,
        suggestedActions: ["Track Transfer Status", "View FX Rate Lock", "Security FAQ"],
        source: "system-fallback"
      });
      return;
    }

    const systemPrompt = `You are Fafa Assistant, the 24/7 AI Customer Support agent for "Fafa Pay" — a modern, ultra-secure global money transfer application.
Fafa Pay features:
- Worldwide money transfer to over 140 countries with real-time FX exchange rates and low transaction fees ($0.00-$1.99).
- End-to-end AES-256-GCM encryption & WebAuthn Biometric Authentication (Face ID / Touch ID / Passkeys).
- Multi-currency balances (USD, EUR, GBP, NGN, GMD, KES, GHS, INR, PHP, etc.).
- Multiple payout options: Direct Bank Deposit, Mobile Wallets (M-Pesa, Airtel Money, Orange Money, Wave, BKash, Paytm), Cash Pickup, Debit Card.
- Instant push notifications and live transaction tracking.

Your tone should be friendly, reassuring, concise, professional, and financial-grade trustworthy.
Keep responses within 2-4 sentences. Provide helpful advice or answers about transfer speed, security, limits, fees, or account access.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: message,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "Thank you for reaching out to Fafa Pay Support. How else can I assist with your international money transfer today?";

    res.json({
      reply: replyText,
      suggestedActions: ["Check Security Rules", "Fee Breakdown", "Transfer Limits", "Talk to Specialist"],
      source: "gemini-ai"
    });
  } catch (err: any) {
    console.error("Error in AI Support Endpoint:", err);
    res.json({
      reply: "Fafa Pay Support is online and monitoring your account. Transfers are protected by biometric passkeys and AES-256 encryption. If you need urgent assistance with a specific transaction, please reference your 12-digit Transfer ID.",
      suggestedActions: ["View Transaction History", "Biometric Settings"],
      source: "fallback-error"
    });
  }
});

// Vite / Production middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Fafa Pay server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
