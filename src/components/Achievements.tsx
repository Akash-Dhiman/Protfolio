import { motion } from "motion/react";
import { Award, Zap, TrendingUp, CheckCircle } from "lucide-react";
import { resumeData } from "../data/resume";

export function Achievements() {
  const topImpacts = [
    {
      icon: <TrendingUp className="h-6 w-6 text-emerald-400" />,
      title: "Promotion",
      description: "Promoted from Backend Developer to Frontend Developer due to exceptional performance.",
      color: "from-emerald-500/20 to-emerald-500/5",
      borderColor: "border-emerald-500/30"
    },
    {
      icon: <Zap className="h-6 w-6 text-amber-400" />,
      title: "Enterprise Delivery",
      description: "Successfully delivered complex enterprise Angular applications used by thousands.",
      color: "from-amber-500/20 to-amber-500/5",
      borderColor: "border-amber-500/30"
    },
    {
      icon: <CheckCircle className="h-6 w-6 text-blue-400" />,
      title: "System Architecture",
      description: "Built complex POS and product management systems from scratch.",
      color: "from-blue-500/20 to-blue-500/5",
      borderColor: "border-blue-500/30"
    }
  ];

  return (
    <section id="achievements" className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:px-12 lg:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-white md:text-5xl">
            Key Achievements
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-zinc-400">
            Delivering high-impact solutions and driving technical excellence.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {topImpacts.map((impact, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className={`group relative overflow-hidden rounded-3xl border ${impact.borderColor} bg-gradient-to-b ${impact.color} p-8 backdrop-blur-xl transition-all hover:shadow-[0_0_40px_rgba(255,255,255,0.1)]`}
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/5 blur-3xl transition-all group-hover:bg-white/10" />
              
              <div className="mb-6 inline-flex rounded-2xl bg-black/40 p-4 shadow-inner">
                {impact.icon}
              </div>
              
              <h3 className="mb-3 text-xl font-bold text-white">
                {impact.title}
              </h3>
              
              <p className="text-zinc-300 leading-relaxed">
                {impact.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md md:p-12"
        >
          <div className="flex items-center gap-4 mb-8">
            <Award className="h-8 w-8 text-indigo-400" />
            <h3 className="text-2xl font-bold text-white">All Achievements</h3>
          </div>
          
          <ul className="grid gap-4 md:grid-cols-2">
            {resumeData.achievements.map((achievement, i) => (
              <li key={i} className="flex items-start gap-3 rounded-xl bg-black/20 p-4 transition-colors hover:bg-black/40">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-400">
                  <CheckCircle className="h-4 w-4" />
                </span>
                <span className="text-zinc-200">{achievement}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}
