import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SKILLS } from "../data";
import { Skill } from "../types";
import { ChevronDown, Code, Wind, FileJson, GitPullRequest, Layers, Blocks } from "lucide-react";

// Icon selector helper
function getSkillIcon(name: string) {
  const normalized = name.toLowerCase();
  if (normalized.includes("next")) return <Blocks className="w-5 h-5 text-sky-400" />;
  if (normalized.includes("react")) return <Code className="w-5 h-5 text-cyan-400" />;
  if (normalized.includes("tailwind")) return <Wind className="w-5 h-5 text-teal-400" />;
  if (normalized.includes("git")) return <GitPullRequest className="w-5 h-5 text-purple-400" />;
  if (normalized.includes("html") || normalized.includes("css")) return <Layers className="w-5 h-5 text-orange-400" />;
  return <FileJson className="w-5 h-5 text-amber-500" />;
}

export default function SkillsGrid() {
  const [expandedSkill, setExpandedSkill] = useState<string | null>(null);

  const toggleSkill = (name: string) => {
    setExpandedSkill(expandedSkill === name ? null : name);
  };

  return (
    <section className="py-16 border-b border-slate-800 bg-slate-900/10">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center md:text-left mb-12">
          <h2 className="text-2xl sm:text-3xl font-sans font-bold text-slate-100 mb-2">
            Technical Stack
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl">
            2 years of practice centered on clean UI delivery, component modularity, and rapid responsive workflows. Click a stack card to deep-dive into the sub-skills.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS.map((skill: Skill, idx) => {
            const isExpanded = expandedSkill === skill.name;
            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer text-left select-none ${
                  isExpanded
                    ? "bg-slate-800/80 border-teal-500/50 shadow-lg shadow-teal-500/5"
                    : "bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40"
                }`}
                onClick={() => toggleSkill(skill.name)}
              >
                {/* Header info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-slate-800/90 border border-slate-700/50">
                      {getSkillIcon(skill.name)}
                    </div>
                    <div>
                      <h3 className="font-sans font-semibold text-slate-200">{skill.name}</h3>
                      <span className="text-[11px] font-mono text-slate-400 capitalize bg-slate-800 px-2 py-0.5 rounded">
                        {skill.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-slate-400">
                      {skill.experienceYears} Years
                    </span>
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-slate-500"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.div>
                  </div>
                </div>

                {/* Meter Bar */}
                <div className="mt-5 space-y-1.5">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-slate-500">Proficiency level</span>
                    <span className="text-teal-400">{skill.proficiency}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.proficiency}%` }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="h-full bg-gradient-to-r from-teal-500 to-blue-500 rounded-full"
                    />
                  </div>
                </div>

                {/* Expandable specs */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden mt-4 pt-4 border-t border-slate-800/80"
                    >
                      <h4 className="text-xs font-mono text-slate-400 mb-2 uppercase tracking-wider">Sub-Skills & Focus</h4>
                      <ul className="space-y-2">
                        {skill.details.map((detail, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-2 text-xs text-slate-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-teal-400/80 mt-1.5 shrink-0" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
