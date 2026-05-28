import Hero from "./components/Hero";
import SkillsGrid from "./components/SkillsGrid";
import ProjectList from "./components/ProjectList";
import ExperiencesTimeline from "./components/ExperiencesTimeline";
import RecruiterChat from "./components/RecruiterChat";
import { Github, Mail, Laptop, Globe, MessageSquareCode, Send, Sparkles, Check } from "lucide-react";
import { useState, ChangeEvent, FormEvent } from "react";
import { motion } from "motion/react";

export default function App() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleFormChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setFormData({ name: "", email: "", message: "" });
      }, 5000);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col justify-between selection:bg-teal-500/20 selection:text-teal-400">
      
      {/* Absolute top border indicator */}
      <div className="h-1 bg-gradient-to-r from-teal-500 via-blue-500 to-purple-500 sticky top-0 z-50" />

      {/* Modern Header Navigation */}
      <header className="sticky top-1 bg-[#030712]/80 backdrop-blur-md border-b border-slate-800/60 z-40">
        <div className="container mx-auto px-4 max-w-7xl h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 font-mono font-bold text-sm">
              M
            </div>
            <span className="font-sans font-bold tracking-tight text-slate-100 text-sm sm:text-base">
              Mehedi Hasan Rony
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs sm:text-sm font-medium text-slate-400">
            <a href="#about" className="hover:text-teal-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-teal-400 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-teal-400 transition-colors">Projects</a>
            <a href="#experience" className="hover:text-teal-450 transition-colors">Experience</a>
            <a href="#ai-agent" className="hover:text-teal-400 transition-colors flex items-center gap-1.5 font-semibold text-teal-400 bg-teal-500/5 px-2.5 py-1 rounded-full border border-teal-500/10">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
              Recruitment AI
            </a>
          </nav>

          <a
            href="mailto:ronykhanrkhasan@gmail.com"
            className="text-xs font-sans font-semibold px-4 py-2 bg-slate-800 hover:bg-slate-705 hover:text-slate-100 rounded-xl border border-slate-700/50 transition-colors flex items-center gap-1.5"
          >
            <span>Get in touch</span>
          </a>
        </div>
      </header>

      {/* Main Sections */}
      <main className="flex-1">
        
        {/* HERO SECTION */}
        <div id="about">
          <Hero />
        </div>

        {/* SKILLS SECTION */}
        <div id="skills">
          <SkillsGrid />
        </div>

        {/* PROJECTS SECTION */}
        <div id="projects">
          <ProjectList />
        </div>

        {/* AI AGENT MODULE SECTION */}
        <div id="ai-agent" className="bg-gradient-to-b from-[#030712] via-slate-950 to-[#030712] border-b border-slate-800/80">
          <RecruiterChat />
        </div>

        {/* EXPERIENCE TIMELINE SECTION */}
        <div id="experience">
          <ExperiencesTimeline />
        </div>

        {/* GET IN TOUCH SECTION / DIRECT CONNECT */}
        <section className="py-20 bg-slate-900/10">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              
              {/* Context text side */}
              <div className="space-y-6 text-left">
                <span className="text-xs font-mono uppercase tracking-widest text-teal-400 bg-teal-500/10 px-3 py-1.5 rounded-full border border-teal-500/20 w-fit block">
                  Let's collaborate
                </span>
                <h2 className="text-3xl sm:text-4xl font-sans font-bold text-slate-100 tracking-tight">
                  Ready to optimize your tech workflows?
                </h2>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl">
                  Mehedi stands ready to integrate your design blueprints into pixel-perfect Next.js/React templates or execute Python file formatting workflows. Located in Dhaka, Bangladesh (UTC+6), he maintains extensive coverage across European and Asian working time slots with robust asynchronous updates on GitHub.
                </p>

                <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-teal-400 shrink-0">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono text-slate-500 uppercase">Working hours compatibility</div>
                      <div className="text-sm text-slate-300 font-medium">Remote Global Core (Flexible Overlaps)</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-rose-400 shrink-0">
                      <Laptop className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono text-slate-500 uppercase">Coding Best Practices</div>
                      <div className="text-sm text-slate-300 font-medium">Atomic Components, Clean Git Commits</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-indigo-400 shrink-0">
                      <MessageSquareCode className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono text-slate-500 uppercase">Hiring Coordinates</div>
                      <div className="text-sm text-slate-300 font-medium font-mono">ronykhanrkhasan@gmail.com</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Secure React Contact Form */}
              <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl relative overflow-hidden text-left">
                <h3 className="text-xl font-sans font-bold text-slate-100 mb-2">Send Mehedi a Message</h3>
                <p className="text-slate-400 text-xs sm:text-sm mb-6">
                  Fill in your project info below to dispatch an automated hiring interest log.
                </p>

                {formSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-64 flex flex-col items-center justify-center text-center space-y-4 bg-teal-500/5 rounded-2xl border border-teal-500/20 p-6"
                  >
                    <div className="h-12 w-12 rounded-full bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400">
                      <Check className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-slate-100">Message Dispatched!</h4>
                      <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                        Thank you for reaching out. An invitation has been logged, and Mehedi will get back to you via your email address immediately.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-xs font-mono text-slate-400 uppercase">Your Name</label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleFormChange}
                        placeholder="e.g. Liam Smith"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-100 focus:outline-none focus:border-teal-500/50"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-mono text-slate-400 uppercase">Email Address</label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleFormChange}
                        placeholder="e.g. liam@company.com"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-100 focus:outline-none focus:border-teal-500/50"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="message" className="text-xs font-mono text-slate-400 uppercase">Project Invitation Details</label>
                      <textarea
                        id="message"
                        required
                        value={formData.message}
                        onChange={handleFormChange}
                        rows={4}
                        placeholder="Tell me about your tech requirements, Next.js setups, or schedule timeline..."
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-100 focus:outline-none focus:border-teal-500/50"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 px-4 bg-teal-500 hover:bg-teal-400 text-slate-950 font-sans font-bold text-sm rounded-xl transition-all shadow-lg hover:shadow-teal-500/10 flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Project Invitation</span>
                    </button>
                  </form>
                )}
              </div>

            </div>
          </div>
        </section>

      </main>

      {/* Modern Footer */}
      <footer className="bg-slate-950 border-t border-slate-900/80 py-12">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-md bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 font-mono text-xs font-bold">
                M
              </div>
              <span className="font-sans font-bold text-slate-100 text-xs">
                Mehedi Hasan Rony Portfolio
              </span>
            </div>

            <p className="text-[11px] font-mono text-slate-500">
              © {new Date().getFullYear()} Mehedi Hasan Rony. Designed for global remote standard contracts from Dhaka.
            </p>

            <div className="flex gap-4">
              <a
                href="https://github.com/rony-dhaka"
                target="_blank"
                rel="noreferrer"
                className="text-slate-500 hover:text-slate-300 transition-colors"
                title="GitHub"
              >
                <Github className="w-4.5 h-4.5" />
              </a>
              <a
                href="mailto:ronykhanrkhasan@gmail.com"
                className="text-slate-500 hover:text-slate-300 transition-colors"
                title="Email"
              >
                <Mail className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
