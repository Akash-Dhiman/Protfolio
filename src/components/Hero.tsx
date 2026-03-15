import { motion } from "motion/react";
import { Github, ChevronRight } from "lucide-react";
import { resumeData } from "../data/resume";

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-20 text-center md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="z-10 flex max-w-4xl flex-col items-center"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-6 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-indigo-300 backdrop-blur-md"
        >
          Available for new opportunities
        </motion.div>

        <h1 className="mb-4 text-5xl font-extrabold tracking-tight text-white sm:text-7xl md:text-8xl">
          <span className="block bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
            {resumeData.basics.name}
          </span>
        </h1>

        <h2 className="mb-6 text-xl font-medium text-indigo-400 sm:text-3xl">
          {resumeData.basics.title}
        </h2>

        <p className="mb-10 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          {resumeData.basics.summary}
        </p>

        <div className="flex flex-col gap-4 sm:flex-row">
          <motion.a
            href="#experience"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center justify-center gap-2 rounded-full bg-indigo-600 px-8 py-4 font-semibold text-white shadow-[0_0_20px_rgba(79,70,229,0.4)] transition-all hover:bg-indigo-500 hover:shadow-[0_0_30px_rgba(79,70,229,0.6)]"
          >
            View Experience
            <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </motion.a>
          
          <motion.a
            href={resumeData.basics.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-md transition-all hover:bg-white/10"
          >
            <Github className="h-5 w-5" />
            GitHub Profile
          </motion.a>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-medium uppercase tracking-widest text-zinc-500">Scroll</span>
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-zinc-700 p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="h-2 w-2 rounded-full bg-indigo-500"
          />
        </div>
      </motion.div>
    </section>
  );
}
