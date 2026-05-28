import { useState, useRef, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChatMessage } from "../types";
import { CHAT_SUGGESTIONS } from "../data";
import { Send, Bot, Sparkles, CornerDownLeft, RefreshCw, AlertCircle } from "lucide-react";

export default function RecruiterChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "initial-1",
      role: "assistant",
      content: "Hello! I am Mehedi's automated Recruiting AI. I have absolute access to his professional facts, projects, philosophy, and schedule. Feel free to click any suggestion below or type your custom hiring questions!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  const listEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    listEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (userText: string) => {
    if (!userText.trim()) return;

    setErrorStatus(null);
    const userMsgId = Math.random().toString(36).substring(7);
    const curTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMessage: ChatMessage = {
      id: userMsgId,
      role: "user",
      content: userText,
      timestamp: curTime
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const allMessagesForApi = [...messages, userMessage].map((m) => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: allMessagesForApi })
      });

      if (!res.ok) {
        throw new Error(`Server returned HTTP state ${res.status}`);
      }

      const data = await res.json();
      const contentText = data.text || data.fallbackText;

      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(36).substring(7),
          role: "assistant",
          content: contentText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (e: any) {
      console.error("Chat failure:", e);
      setErrorStatus("Failed to safely connect to Gemini's endpoint. Fallback answers enabled.");
      
      // Local fallback simulator if backend goes offline
      setTimeout(() => {
        let simulated = "I can verify that Mehedi Hasan Rony is located in Dhaka, Bangladesh, has 2 years of React & Next.js skill sets, is highly proficient with Git/GitHub, and can write Python script assistants. Email him at ronykhanrkhasan@gmail.com!";
        const query = userText.toLowerCase();
        if (query.includes("next") || query.includes("react") || query.includes("stack")) {
          simulated = "Mehedi Hasan Rony has 2 active years in React.js, Next.js (App routers, SSR optimization) and expert Tailwind CSS design speeds.";
        } else if (query.includes("python")) {
          simulated = "He maintains a solid foundation under Python, primarily utilizing it for task scripting, spreadsheet processing, and minor workflow scripts.";
        }
        setMessages((prev) => [
          ...prev,
          {
            id: Math.random().toString(36).substring(7),
            role: "assistant",
            content: simulated,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
        setIsLoading(false);
      }, 700);
      return;
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSendMessage(input);
  };

  const resetChat = () => {
    setMessages([
      {
        id: "initial-1",
        role: "assistant",
        content: "Reset complete! Ask me anything regarding Mehedi's experience, Dhaka timezone compatibility, NextJS routing, or GitHub workflow setup.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    setErrorStatus(null);
  };

  return (
    <section className="py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-10">
          <div className="inline-flex gap-2 items-center text-teal-400 bg-teal-500/10 px-3 py-1.5 rounded-full border border-teal-500/20 text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Recruitment Hub</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-sans font-bold text-slate-100">
            Ask Mehedi's Recruiting Agent
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm max-w-lg mx-auto mt-2 leading-relaxed">
            Not sure if his Next.js / React workflow fits your open criteria? Let Gemini analyze his traits and deliver straight answers in real time.
          </p>
        </div>

        {/* Chat Card Box */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[520px]">
          {/* Chat Header */}
          <div className="bg-slate-900 border-b border-slate-800/80 px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 bg-teal-500/10 border border-teal-500/20 rounded-xl flex items-center justify-center text-teal-400">
                <Bot className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h3 className="text-sm font-sans font-semibold text-slate-100">Mehedi's Representative</h3>
                <span className="text-[10px] font-mono text-green-400 flex items-center gap-1 mt-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span>Interactive Agent Live</span>
                </span>
              </div>
            </div>

            <button
              onClick={resetChat}
              title="Reset conversation state"
              className="p-2 hover:bg-slate-800 text-slate-500 hover:text-slate-350 rounded-xl border border-transparent hover:border-slate-700/50 transition-all"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Grid Body */}
          <div className="flex-1 overflow-y-auto px-5 py-6 space-y-4">
            <AnimatePresence initial={false}>
              {messages.map((message) => {
                const isUser = message.role === "user";
                return (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed text-left ${
                        isUser
                          ? "bg-teal-500/10 border border-teal-500/30 text-teal-150 rounded-tr-none"
                          : "bg-slate-850 border border-slate-800 text-slate-200 rounded-tl-none"
                      }`}
                    >
                      {/* Avatar labels */}
                      <div className="flex items-center gap-1.5 mb-1 text-[10px] font-mono text-slate-450 uppercase tracking-widest">
                        <span>{isUser ? "Hiring Lead" : "Mehedi's Bot"}</span>
                        <span>•</span>
                        <span>{message.timestamp}</span>
                      </div>
                      <p className="whitespace-pre-wrap">{message.content}</p>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Bubble Bouncing loading indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-850 border border-slate-800 rounded-2xl p-4 max-w-[120px] rounded-tl-none">
                  <div className="flex space-x-1.5 justify-center items-center py-1">
                    <span className="block h-2.5 w-2.5 bg-teal-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="block h-2.5 w-2.5 bg-teal-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="block h-2.5 w-2.5 bg-teal-400 rounded-full animate-bounce" />
                  </div>
                </div>
              </div>
            )}

            {/* Error disclaimer */}
            {errorStatus && (
              <div className="flex justify-center">
                <div className="flex items-center gap-2 bg-rose-500/10 border border-rose-500/20 text-rose-400 px-4 py-2 rounded-xl text-xs font-mono max-w-md">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorStatus}</span>
                </div>
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Prompt quick suggestions list */}
          <div className="bg-slate-900/45 px-5 py-3 border-t border-slate-850 flex flex-wrap gap-2 justify-start items-center">
            <span className="text-[10px] font-mono text-slate-500 uppercase mr-1">Suggestions:</span>
            {CHAT_SUGGESTIONS.map((sug) => (
              <button
                key={sug}
                disabled={isLoading}
                onClick={() => handleSendMessage(sug)}
                className="text-[11px] font-sans text-slate-300 hover:text-teal-400 bg-slate-800 hover:bg-slate-800/80 border border-slate-700/50 hover:border-teal-500/30 px-3 py-1.5 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {sug}
              </button>
            ))}
          </div>

          {/* Form write input */}
          <form
            onSubmit={handleFormSubmit}
            className="p-4 border-t border-slate-800/80 bg-slate-900 flex items-center gap-3"
          >
            <input
              type="text"
              value={input}
              disabled={isLoading}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything (e.g., Is he comfortable with async communications?)"
              className="flex-1 bg-slate-950 border border-slate-800 text-slate-100 rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:border-teal-500/50 transition-colors disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="p-3 bg-teal-500/10 hover:bg-teal-500 text-teal-400 hover:text-slate-950 border border-teal-500/30 hover:border-transparent rounded-xl transition-all disabled:opacity-40 disabled:hover:bg-teal-500/10 disabled:hover:text-teal-400 disabled:hover:border-teal-500/30 font-semibold"
            >
              <Send className="w-4.5 h-4.5" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
