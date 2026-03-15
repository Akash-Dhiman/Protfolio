import { motion } from "motion/react";
import { resumeData } from "../data/resume";
import { Code2, Database, Wrench, Sparkles, Server, Cpu } from "lucide-react";

export function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      icon: <Code2 className="h-6 w-6 text-blue-400" />,
      skills: resumeData.skills.frontend,
      color: "from-blue-500/20 to-blue-500/5",
      border: "border-blue-500/30"
    },
    {
      title: "Backend",
      icon: <Server className="h-6 w-6 text-emerald-400" />,
      skills: resumeData.skills.backend,
      color: "from-emerald-500/20 to-emerald-500/5",
      border: "border-emerald-500/30"
    },
    {
      title: "Database",
      icon: <Database className="h-6 w-6 text-indigo-400" />,
      skills: resumeData.skills.database,
      color: "from-indigo-500/20 to-indigo-500/5",
      border: "border-indigo-500/30"
    },
    {
      title: "Architecture",
      icon: <Cpu className="h-6 w-6 text-rose-400" />,
      skills: resumeData.skills.architecture,
      color: "from-rose-500/20 to-rose-500/5",
      border: "border-rose-500/30"
    },
    {
      title: "Tools",
      icon: <Wrench className="h-6 w-6 text-amber-400" />,
      skills: resumeData.skills.tools,
      color: "from-amber-500/20 to-amber-500/5",
      border: "border-amber-500/30"
    },
    {
      title: "AI Tools",
      icon: <Sparkles className="h-6 w-6 text-purple-400" />,
      skills: resumeData.skills.aiTools,
      color: "from-purple-500/20 to-purple-500/5",
      border: "border-purple-500/30"
    }
  ];

  return (
    <section id="skills" className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:px-12 lg:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-white md:text-5xl">
            Technical Arsenal
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-zinc-400">
            A comprehensive toolkit for building scalable, high-performance web applications.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-3xl border ${category.border} bg-gradient-to-b ${category.color} p-8 backdrop-blur-xl transition-all hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)]`}
            >
              <div className="mb-6 flex items-center gap-4">
                <div className="rounded-2xl bg-black/40 p-3 shadow-inner">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-medium text-zinc-300 backdrop-blur-md transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
