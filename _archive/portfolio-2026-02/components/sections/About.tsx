"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Calendar, Award, BookOpen } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { achievements } from "@/data/experience";
import { Button } from "@/components/ui/Button";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="about" className="section bg-slate-50 dark:bg-slate-900/50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Image/Avatar Section */}
          <motion.div variants={itemVariants} className="relative">
            <div className="relative w-full max-w-md mx-auto">
              {/* Decorative elements */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl opacity-20 blur-xl" />
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent-500/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary-500/20 rounded-full blur-2xl" />

              {/* Main image container */}
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary-500 to-secondary-500 p-1">
                <div className="w-full h-full rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center">
                  {/* Placeholder for profile image */}
                  <div className="text-8xl">👨‍💻</div>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-2 -right-2 px-4 py-2 bg-white dark:bg-slate-800 rounded-lg shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary-500" />
                  <span className="text-sm font-medium">Dean's List</span>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute -bottom-2 -left-2 px-4 py-2 bg-white dark:bg-slate-800 rounded-lg shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-secondary-500" />
                  <span className="text-sm font-medium">3rd Year</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div>
              <h2 className="section-title">
                About <span className="gradient-text">Me</span>
              </h2>
              <p className="section-subtitle !mx-0 mt-4">
                Get to know me better
              </p>
            </div>

            <div className="prose prose-slate dark:prose-invert max-w-none">
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {personalInfo.bio.split("\n\n")[0]}
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {personalInfo.bio.split("\n\n")[1]}
              </p>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-white dark:bg-slate-800 shadow-sm">
                <MapPin className="w-5 h-5 text-primary-500" />
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Location
                  </p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {personalInfo.location}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-white dark:bg-slate-800 shadow-sm">
                <Calendar className="w-5 h-5 text-secondary-500" />
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Education
                  </p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    SLIIT (2022-2026)
                  </p>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                Achievements
              </h3>
              <div className="space-y-2">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-2 h-2 mt-2 rounded-full bg-primary-500" />
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">
                        {achievement.title}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {achievement.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-4">
              <Button
                variant="primary"
                onClick={() => window.open(personalInfo.resume, "_blank")}
              >
                Download Resume
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  const contactSection = document.getElementById("contact");
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                Get in Touch
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
