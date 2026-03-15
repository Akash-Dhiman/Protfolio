import { motion } from "motion/react";
import { Mail, Phone, Linkedin, Github } from "lucide-react";
import { resumeData } from "../data/resume";

export function Footer() {
  return (
    <footer id="contact" className="relative z-10 border-t border-white/10 bg-black/50 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-12 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid gap-12 md:grid-cols-2 lg:grid-cols-4"
        >
          <div className="col-span-1 md:col-span-2">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white">
              Let's build something amazing together.
            </h2>
            <p className="mb-8 max-w-md text-zinc-400">
              {resumeData.basics.summary.split(".")[0]}.
            </p>
            <div className="flex gap-4">
              <a
                href={`mailto:${resumeData.basics.email}`}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition-all hover:bg-indigo-500 hover:text-white hover:shadow-[0_0_20px_rgba(99,102,241,0.5)]"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href={resumeData.basics.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition-all hover:bg-indigo-500 hover:text-white hover:shadow-[0_0_20px_rgba(99,102,241,0.5)]"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={`tel:${resumeData.basics.phone}`}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition-all hover:bg-indigo-500 hover:text-white hover:shadow-[0_0_20px_rgba(99,102,241,0.5)]"
              >
                <Phone className="h-5 w-5" />
              </a>
              <a
                href={resumeData.basics.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition-all hover:bg-indigo-500 hover:text-white hover:shadow-[0_0_20px_rgba(99,102,241,0.5)]"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Quick Links</h3>
            <ul className="space-y-3 text-zinc-400">
              <li>
                <a href="#experience" className="transition-colors hover:text-indigo-400">Experience</a>
              </li>
              <li>
                <a href="#projects" className="transition-colors hover:text-indigo-400">Projects</a>
              </li>
              <li>
                <a href="#achievements" className="transition-colors hover:text-indigo-400">Achievements</a>
              </li>
              <li>
                <a href="#skills" className="transition-colors hover:text-indigo-400">Skills</a>
              </li>
              <li>
                <a href="#education" className="transition-colors hover:text-indigo-400">Education</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Contact Info</h3>
            <ul className="space-y-3 text-zinc-400">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-indigo-400" />
                <a href={`mailto:${resumeData.basics.email}`} className="transition-colors hover:text-white">
                  {resumeData.basics.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-indigo-400" />
                <a href={`tel:${resumeData.basics.phone}`} className="transition-colors hover:text-white">
                  {resumeData.basics.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Linkedin className="h-4 w-4 text-indigo-400" />
                <a href={resumeData.basics.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                  LinkedIn Profile
                </a>
              </li>
            </ul>
          </div>
        </motion.div>

        <div className="mt-16 border-t border-white/10 pt-8 text-center text-sm text-zinc-500">
          <p>© {new Date().getFullYear()} {resumeData.basics.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
