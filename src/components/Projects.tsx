import { motion } from "motion/react";
import { FolderGit2, Calendar, ExternalLink } from "lucide-react";
import { resumeData } from "../data/resume";

export function Projects() {
  return (
    <section id="projects" className="relative z-10 mx-auto max-w-5xl px-6 py-24 md:px-12 lg:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-white md:text-5xl">
            Featured Projects
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-zinc-400">
            Showcasing scalable applications and technical solutions.
          </p>
        </div>

        <div className="grid gap-8">
          {resumeData.projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all hover:border-indigo-500/50 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(99,102,241,0.15)]"
            >
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="flex-1">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400 shadow-inner">
                      <FolderGit2 className="h-5 w-5" />
                    </div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {project.name}
                    </h3>
                  </div>
                  
                  <div className="mb-6 flex flex-wrap items-center gap-4 text-sm text-zinc-400">
                    <span className="flex items-center gap-1 font-medium text-indigo-400">
                      {project.tech}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {project.date}
                    </span>
                  </div>

                  <ul className="space-y-3 text-zinc-300">
                    {project.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
