"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Briefcase, Calendar, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { cn } from "@/lib/utils";

export function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <section id="experience" className="section bg-slate-50 dark:bg-slate-900/50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 className="section-title">
              Experience & <span className="gradient-text">Education</span>
            </h2>
            <p className="section-subtitle">
              My professional journey and academic background
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative max-w-4xl mx-auto">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 transform md:-translate-x-px h-full w-0.5 bg-gradient-to-b from-primary-500 via-secondary-500 to-accent-500" />

            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                variants={itemVariants}
                className={cn(
                  "relative flex items-center mb-8 last:mb-0",
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                )}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full border-4 border-white dark:border-slate-900 bg-primary-500 z-10" />

                {/* Content */}
                <div
                  className={cn(
                    "ml-8 md:ml-0 md:w-1/2",
                    index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12 md:text-left"
                  )}
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-6 rounded-xl bg-white dark:bg-slate-800 shadow-card border border-slate-200 dark:border-slate-700 hover:shadow-card-hover transition-shadow"
                  >
                    {/* Icon */}
                    <div
                      className={cn(
                        "inline-flex items-center justify-center w-10 h-10 rounded-lg mb-4",
                        exp.type === "education"
                          ? "bg-secondary-100 dark:bg-secondary-900/30"
                          : "bg-primary-100 dark:bg-primary-900/30"
                      )}
                    >
                      {exp.type === "education" ? (
                        <GraduationCap className="w-5 h-5 text-secondary-600 dark:text-secondary-400" />
                      ) : (
                        <Briefcase className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">
                      {exp.title}
                    </h3>

                    {/* Organization */}
                    <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">
                      {exp.organization}
                    </p>

                    {/* Meta */}
                    <div
                      className={cn(
                        "flex flex-wrap gap-3 text-sm text-slate-500 dark:text-slate-400 mb-3",
                        index % 2 === 0 ? "md:justify-end" : "md:justify-start"
                      )}
                    >
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                      </span>
                      {exp.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {exp.location}
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-3">
                      {exp.description}
                    </p>

                    {/* Highlights */}
                    {exp.highlights && (
                      <ul
                        className={cn(
                          "space-y-1",
                          index % 2 === 0 ? "md:text-right" : "md:text-left"
                        )}
                      >
                        {exp.highlights.map((highlight, i) => (
                          <li
                            key={i}
                            className="text-sm text-slate-600 dark:text-slate-400 flex items-start gap-2"
                          >
                            <span className="w-1.5 h-1.5 mt-2 rounded-full bg-primary-500 flex-shrink-0" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
