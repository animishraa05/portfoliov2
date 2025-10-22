"use client";

import { motion } from "framer-motion";

const projects = [
  {
    id: "SSSOVMS",
    title: "SSSOVMS",
    description:
      "a management system made for national level NGO to manage their volunteers. Over 8k users.",
    href: "https://github.com/animishraa05/vms",
  },
  {
    id: "Jresume",
    title: "Jresume",
    description:
      "application for building resumes with pre-defined templates.",
    href: "https://github.com/animishraa05/resumebuilder",
  },
  {
    id: "sih2025",
    title: "Smart Community Health Monitoring",
    description:
      "A system to tackle health crises in remote areas of Northeast India, for real-time monitoring and early warnings for water-borne diseases.",
    href: "https://github.com/animishraa05/sih2025.git",
  },
  {
    id: "mental-health-quiz",
    title: "Mental Health Quiz",
    description:
      "A Next.js and Supabase app that has helped over 1,000 users assess their mental well-being through a comprehensive quiz.",
    href: "https://github.com/animishraa05/Mental-health-quiz.git",
  },
];

export default function Projects() {
  return (
    <motion.div className="relative flex flex-col gap-4">
      {projects.map((project) => (
        <motion.a
          key={project.id}
          href={project.href}
          target="_blank"
          className="relative z-10 -mx-1 flex cursor-pointer flex-col gap-1 rounded-lg border border-secondary-foreground bg-secondary p-4  hover:bg-secondary/80 hover:shadow-lg"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          rel="noreferrer"
        >
          <h1 className="relative z-10 text-sm font-medium md:text-base">{project.title}</h1>
          <p className="text-sm text-secondary-foreground relative z-10">
            {project.description}
          </p>
        </motion.a>
      ))}
    </motion.div>
  );
}
