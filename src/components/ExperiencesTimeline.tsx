import { WORK_HISTORY } from "../data";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export default function ExperiencesTimeline() {
  return (
    <section className="py-16 border-b border-slate-800 bg-slate-900/10">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center md:text-left mb-12">
          <h2 className="text-2xl sm:text-3xl font-sans font-bold text-slate-100 mb-2">
            Work Experience
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl">
            A chronological timeline detailing hand-on project work, framework optimization, and remote work systems.
          </p>
        </div>

        {/* Timeline track */}
        <div className="relative border-l border-slate-800 ml-4 md:ml-6 pl-6 sm:pl-8 space-y-12 max-w-4xl text-left">
          {WORK_HISTORY.map((milestone, idx) => (
            <motion.div
              key={milestone.role}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative group "
            >
              {/* Timeline bubble bullet */}
              <div className="absolute -left-[39px] sm:-left-[47px] top-1 bg-slate-900 border-2 border-slate-700/80 p-1.5 sm:p-2.5 rounded-full text-slate-400 group-hover:border-teal-400 group-hover:text-teal-400 transition-colors z-10 shadow-lg">
                <Briefcase className="w-4 h-4" />
              </div>

              {/* Main content box */}
              <div className="bg-slate-900/40 border border-slate-850 p-6 sm:p-8 rounded-2xl relative overflow-hidden group-hover:border-slate-800 transition-all shadow-inner">
                {/* Visual decoration side glow */}
                <div className="absolute top-0 right-0 h-20 w-20 bg-teal-500/5 blur-xl group-hover:bg-teal-500/10 transition-colors" />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-lg font-sans font-bold text-slate-100 group-hover:text-teal-400 transition-colors">
                      {milestone.role}
                    </h3>
                    <div className="text-sm text-slate-400 font-medium">
                      {milestone.company}
                    </div>
                  </div>

                  <div className="flex flex-col items-start sm:items-end text-xs font-mono text-slate-400/80 gap-1 shrink-0">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-teal-500/80" />
                      <span>{milestone.period}</span>
                    </div>
                    <div className="flex items-center gap-0.5 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-rose-400/80" />
                      <span>{milestone.location}</span>
                    </div>
                  </div>
                </div>

                {/* Sub-descriptions checklist */}
                <ul className="space-y-3 mt-4">
                  {milestone.description.map((bullet, bidx) => (
                    <li key={bidx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-teal-400/80 mt-0.5 shrink-0" />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tag pills list */}
                <div className="mt-6 pt-4 border-t border-slate-800/80">
                  <div className="flex flex-wrap gap-1.5 items-center">
                    <span className="text-[10px] font-mono uppercase text-slate-500 mr-2">Skills verified:</span>
                    {milestone.skillsTested.map((el) => (
                      <span
                        key={el}
                        className="text-[10px] font-mono text-teal-300/90 bg-teal-950/40 border border-teal-900/40 px-2 py-0.5 rounded-md"
                      >
                        {el}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
