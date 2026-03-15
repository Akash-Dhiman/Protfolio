import { motion } from "motion/react";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { resumeData } from "../data/resume";
import { useState } from "react";
import { cn } from "../lib/utils";

export function Experience() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="relative z-10 mx-auto max-w-5xl px-6 py-24 md:px-12 lg:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="mb-12 text-center text-4xl font-bold tracking-tight text-white md:text-5xl">
          Professional Experience
        </h2>

        <div className="relative border-l border-white/10 pl-6 md:pl-8">
          {resumeData.experience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="mb-12 relative"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[33px] md:-left-[41px] top-1 flex h-4 w-4 items-center justify-center rounded-full border border-indigo-500 bg-black shadow-[0_0_10px_rgba(99,102,241,0.8)]">
                <div className="h-2 w-2 rounded-full bg-indigo-400" />
              </div>

              <div
                className={cn(
                  "group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md transition-all duration-300 hover:border-indigo-500/50 hover:bg-white/10",
                  expandedIndex === index ? "border-indigo-500/30 bg-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)]" : ""
                )}
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
              >
                <div className="p-6 md:p-8">
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                      <h3 className="text-2xl font-semibold text-white group-hover:text-indigo-300 transition-colors">
                        {exp.role}
                      </h3>
                      <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-zinc-400">
                        <span className="flex items-center gap-1 font-medium text-zinc-300">
                          <Briefcase className="h-4 w-4 text-indigo-400" />
                          {exp.company}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {exp.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <motion.div
                    initial={false}
                    animate={{ height: expandedIndex === index ? "auto" : 0, opacity: expandedIndex === index ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pt-6">
                      <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-indigo-400">
                        Key Responsibilities
                      </h4>
                      <ul className="mb-6 space-y-2 text-zinc-300">
                        {exp.responsibilities.slice(0, 6).map((resp, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                            <span className="leading-relaxed">{resp}</span>
                          </li>
                        ))}
                      </ul>

                      <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-purple-400">
                        Major Work & Impact
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.majorWork.map((work, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-200 backdrop-blur-sm"
                          >
                            {work}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
