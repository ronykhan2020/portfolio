import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROJECTS } from "../data";
import { Project } from "../types";
import { ExternalLink, Github, Code, ArrowRight, X, Sparkles } from "lucide-react";

export default function ProjectList() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section className="py-16 border-b border-slate-800">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 text-left">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-sans font-bold text-slate-100">
              Featured Case Studies
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl">
              Production-ready demonstrations built to resolve performance hurdles, layout responsiveness, and automate system tasks.
            </p>
          </div>
          <span className="text-xs font-mono text-teal-400/80 mt-2 md:mt-0 bg-teal-500/10 border border-teal-500/20 px-3 py-1 rounded-full w-fit">
            *Code structures verified in actual Git repos
          </span>
        </div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project: Project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-slate-900/40 rounded-2xl border border-slate-800/80 overflow-hidden hover:border-slate-700/80 transition-all duration-300 group flex flex-col hover:shadow-xl hover:shadow-slate-950/20 text-left"
            >
              {/* Thumbnail image with dark blur overlay */}
              <div className="relative overflow-hidden aspect-video bg-slate-950">
                <img
                  src={project.imageSrc}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                <span className="absolute top-3 right-3 text-[10px] uppercase font-mono tracking-wider font-semibold text-teal-300 bg-slate-900/90 border border-teal-500/30 px-2.5 py-1 rounded-full shadow-lg">
                  {project.category}
                </span>
              </div>

              {/* Contents */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-sans font-semibold text-slate-100 group-hover:text-teal-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm mt-2 leading-relaxed h-16 overflow-hidden line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Tech tags and action buttons */}
                <div className="mt-6 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono text-slate-400 bg-slate-800 px-2.5 py-0.5 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-800/60">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-400 hover:text-slate-200 transition-colors flex items-center gap-1.5 text-xs font-mono"
                    >
                      <Github className="w-4 h-4" />
                      <span>Repository</span>
                    </a>

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-teal-400 hover:text-teal-300 text-xs font-sans font-semibold flex items-center gap-1 transition-colors group/btn"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Detail Modal (Case Study description overlay) */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl relative text-left"
              >
                {/* Header background card */}
                <div className="relative h-44 sm:h-52 bg-slate-950">
                  <img
                    src={selectedProject.imageSrc}
                    alt={selectedProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-60 filter saturate-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 border border-slate-700/50 text-slate-400 hover:text-slate-200"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Body Content */}
                <div className="p-6 sm:p-8 space-y-6">
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-teal-400 font-semibold bg-teal-500/10 border border-teal-500/20 px-2.5 py-1 rounded-full">
                      {selectedProject.category}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-sans font-bold text-slate-100 mt-2.5">
                      {selectedProject.title}
                    </h3>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widwider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                      <span>Architectural Overview & Highlights</span>
                    </h4>
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      {selectedProject.longDescription}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widwider">Technologies Utilized</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((t) => (
                        <span
                          key={t}
                          className="text-xs font-mono text-slate-300 bg-slate-800 px-3 py-1 rounded-lg border border-slate-700/40"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-800 items-center justify-between">
                    <span className="text-xs text-slate-500 font-mono italic">
                      Author: Mehedi Hasan Rony
                    </span>
                    <div className="flex gap-3">
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 text-slate-300 px-4 py-2 rounded-xl text-xs sm:text-sm font-mono transition-all"
                      >
                        <Github className="w-4 h-4" />
                        <span>GitHub Source</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
