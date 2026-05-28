import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client safely
let ai: GoogleGenAI | null = null;
const API_KEY = process.env.GEMINI_API_KEY;

if (API_KEY) {
  try {
    ai = new GoogleGenAI({
      apiKey: API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  } catch (error) {
    console.error("Failed to initialize GoogleGenAI client:", error);
  }
} else {
  console.warn("GEMINI_API_KEY is not defined in the environment variables. AI chatbot will run in simulation mode.");
}

// Mehedi's background data
const MEHEDI_BIO_PROMPT = `You are a professional, helpful, and polite AI Recruiting Assistant representing Mehedi Hasan Rony.
Mehedi Hasan Rony is a skilled Full-Stack Developer from Dhaka, Bangladesh with 2 years of experience.

Here are Mehedi's actual qualifications and background:
- Name: Mehedi Hasan Rony
- Hometown: Dhaka, Bangladesh
- Experience: 2 years of professional & practical building responsive web applications.
- Technology Stack:
  * Front-End Fluent: Next.js, React.js, Tailwind CSS, HTML, CSS.
  * Version Control: Git, GitHub (experienced with clean commits, branching, tracking pull requests).
  * Backend & Scripting: Basic Python (used for general scripting, automation, helper workflows, data formatting).
- Projects:
  1. NexLearn LMS Portal: High-performance interactive Learning Management Dashboard utilizing Next.js, React Hooks, and Tailwind CSS metrics.
  2. SwiftGit Analytics: A GitHub repository and client-side profiling tool utilizing React and Tailwind responsive grid configurations.
  3. PyAutomate Workflows: An automation manager displaying simple Python script runtime logs and cron schedulers with a polished React admin interface.
- Core Values: Eager to grow, detail-driven design quality, fast loading speeds, responsive layouts, modular and maintainable code.
- Contact / Hiring: ronykhanrkhasan@gmail.com, open to international remote contracts, full-time positions, or custom project collaborations.

Guidelines:
1. Always be polite, highly professional, encouraging, and represent Mehedi with pride.
2. Rely ONLY on the list of technologies and skills listed above. If asked about technologies Mehedi doesn't know, state clearly: "While Mehedi does not currently specialize in that, he has 2 years of Next.js/React experience and is an incredibly fast learner."
3. Keep answers compact, structured with short bullet points where useful, and easy for busy recruiters or tech leads to read.
4. If a query is unrelated to hiring, technology, or Mehedi's portfolio, gently bring the conversational focus back to how Mehedi can contribute to their engineering team.`;

// API routes first
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    api_available: !!API_KEY
  });
});

app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid request payload. 'messages' array is required." });
  }

  // If API key is missing, respond with a simulated assistant answer so the app never breaks
  if (!ai) {
    const lastUserQuery = messages[messages.length - 1]?.content?.toLowerCase() || "";
    let simulatedResponse = "Hello! I am Mehedi's AI Assistant. Currently, the Gemini API key is not connected, but I can tell you that Mehedi Hasan Rony is a talented developer with 2 years of experience in Next.js, React.js, Tailwind CSS, GitHub, and basic Python. He lives in Dhaka, Bangladesh, and would love to collaborate on your projects! You can email him at ronykhanrkhasan@gmail.com.";
    
    if (lastUserQuery.includes("next") || lastUserQuery.includes("react")) {
      simulatedResponse = "Mehedi has 2 years of active experience with React.js and Next.js. He specializes in functional components, hooks, robust state management, routing, and building interactive client interfaces.";
    } else if (lastUserQuery.includes("tailwind") || lastUserQuery.includes("css")) {
      simulatedResponse = "Mehedi is an expert in Tailwind CSS! He designs beautiful, responsive, mobile-friendly layouts with zero bloat from scratch, ensuring fast visual performance and consistent alignment.";
    } else if (lastUserQuery.includes("python")) {
      simulatedResponse = "Mehedi knows basic Python, which he utilizes to build background automation tools, file processing scripts, or custom micro-utility integrations.";
    } else if (lastUserQuery.includes("contact") || lastUserQuery.includes("hire") || lastUserQuery.includes("email")) {
      simulatedResponse = "You can easily reach Mehedi Hasan Rony at ronykhanrkhasan@gmail.com. He is located in Dhaka, Bangladesh (UTC+6) and is open for remote hire or full-stack contracts!";
    }

    return res.json({ text: simulatedResponse });
  }

  try {
    // We convert the messages array format to something standard for generating content
    // For simplicity, we can pass the thread of user messages or just the prompt with history context
    const conversationHistory = messages
      .map((msg: any) => `${msg.role === "user" ? "User" : "Assistant"}: ${msg.content}`)
      .join("\n");

    const prompt = `Conversation history:\n${conversationHistory}\n\nFormulate your next response as Mehedi's AI representative following your guidelines.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: MEHEDI_BIO_PROMPT,
        temperature: 0.7,
      }
    });

    const replyText = response.text || "I apologize, but I couldn't formulate a response. Please feel free to email Mehedi directly at ronykhanrkhasan@gmail.com.";
    res.json({ text: replyText });

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ 
      error: "Failed to generate AI response.", 
      details: error.message,
      fallbackText: "Hi there! I encountered an issue connecting to my brain, but Mehedi Hasan Rony is ready to talk! Reach him at ronykhanrkhasan@gmail.com!" 
    });
  }
});

// Vite middleware setup or serve static files
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Dev Mode uses dynamic import for Vite so production server build is clean
    const { createServer: createViteServer } = await import("vite");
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
    console.log(`Express server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
