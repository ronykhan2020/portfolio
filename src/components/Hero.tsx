import { motion } from "motion/react";
import { MapPin, Mail, Github, Code, CheckCircle, Award } from "lucide-react";

export default function Hero() {
  const avatarPath = "/src/assets/images/portfolio_avatar_1779965310395.png";

  return (
    <section className="relative overflow-hidden pt-12 pb-20 border-b border-slate-800">
      {/* Visual background lights */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl" />
      <div className="absolute bottom-1/8 right-1/4 -z-10 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Info */}
          <div className="col-span-1 lg:col-span-7 flex flex-col space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-mono w-fit"
            >
              <Award className="w-3.5 h-3.5" />
              <span>International Developer Level</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-2"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-bold tracking-tight text-slate-100">
                Mehedi Hasan Rony
              </h1>
              <h2 className="text-xl sm:text-2xl font-sans font-medium text-slate-400">
                React & Next.js Developer
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl"
            >
              Building pristine full-stack websites with exactly 2 years of experience crafting responsive React structures, Next.js routers, pixel-perfect Tailwind layouts, and robust system scripts. Eager to bring quality code and clean Git workflows to global remote teams.
            </motion.p>

            {/* Geographical and contact pills */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4 items-center text-sm"
            >
              <div className="flex items-center gap-2 text-slate-300 bg-slate-800/40 px-4 py-2 rounded-xl border border-slate-700/50">
                <MapPin className="w-4 h-4 text-rose-500" />
                <span>Dhaka, Bangladesh</span>
              </div>
              <a
                href="mailto:ronykhanrkhasan@gmail.com"
                className="flex items-center gap-2 text-slate-300 bg-slate-800/40 px-4 py-2 rounded-xl border border-slate-700/50 hover:bg-slate-800 transition-colors"
              >
                <Mail className="w-4 h-4 text-teal-400" />
                <span>ronykhanrkhasan@gmail.com</span>
              </a>
              <a
                href="https://github.com/rony-dhaka"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-slate-300 bg-slate-800/40 px-4 py-2 rounded-xl border border-slate-700/50 hover:bg-slate-800 transition-colors"
              >
                <Github className="w-4 h-4 text-purple-400" />
                <span>GitHub Profile</span>
              </a>
            </motion.div>

            {/* Micro details panel / experience badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4"
            >
              <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 text-left">
                <div className="text-2xl font-bold text-teal-400">2 Years</div>
                <div className="text-xs text-slate-400 font-mono mt-1">Vite, React & Next.js</div>
              </div>
              <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 text-left">
                <div className="text-2xl font-bold text-blue-400">Expert</div>
                <div className="text-xs text-slate-400 font-mono mt-1">Tailwind CSS layouts</div>
              </div>
              <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 text-left">
                <div className="text-2xl font-bold text-purple-400">100%</div>
                <div className="text-xs text-slate-400 font-mono mt-1">Clean Git Push practices</div>
              </div>
              <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 text-left">
                <div className="text-2xl font-bold text-amber-400">Basic</div>
                <div className="text-xs text-slate-400 font-mono mt-1">Python Workflows</div>
              </div>
            </motion.div>
          </div>

          {/* Avatar side */}
          <div className="col-span-1 lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative p-2 rounded-3xl bg-slate-850 border border-slate-700 max-w-[340px] shadow-2xl overflow-hidden group"
            >
              {/* Spinning border light highlight */}
              <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/25 to-blue-500/25 opacity-30 group-hover:opacity-50 transition-opacity" />
              <img
                src={avatarPath}
                alt="Mehedi Hasan Rony Abstract Developer Branding avatar"
                referrerPolicy="no-referrer"
                className="relative rounded-2xl w-full h-auto aspect-square object-cover bg-slate-900 z-10 filter brightness-105"
              />
              <div className="pt-4 pb-2 px-3 relative z-20 bg-slate-900/90 rounded-b-xl border-t border-slate-800/80 mt-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs text-slate-300 font-mono font-medium">AVAILABLE FOR WORK</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">UTC +6 (Dhaka)</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
