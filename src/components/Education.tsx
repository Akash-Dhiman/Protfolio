import { motion } from "motion/react";
import { GraduationCap, Calendar, MapPin } from "lucide-react";
import { resumeData } from "../data/resume";

export function Education() {
  return (
    <section id="education" className="relative z-10 mx-auto max-w-5xl px-6 py-24 md:px-12 lg:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-white md:text-5xl">
            Education
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-zinc-400">
            Academic background and continuous learning.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {resumeData.education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all hover:-translate-y-2 hover:border-indigo-500/50 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(99,102,241,0.15)]"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-400 shadow-inner">
                <GraduationCap className="h-6 w-6" />
              </div>

              <h3 className="mb-2 text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                {edu.degree}
              </h3>
              
              <p className="mb-4 text-base font-medium text-zinc-300">
                {edu.institution}
              </p>

              <div className="mt-auto flex flex-col gap-2 text-sm text-zinc-400">
                <span className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-indigo-400" />
                  {edu.duration}
                </span>
                {edu.location && (
                  <span className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-indigo-400" />
                    {edu.location}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
