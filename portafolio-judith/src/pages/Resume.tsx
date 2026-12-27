import React from "react";
import { motion } from "motion/react";
import { Download } from "lucide-react";
import BackgroundGray from "../components/BackgroundGray";
import Skill from "../components/Resume/Skill";
import SectionTitle from "../components/Resume/SectionTitle";
import Achievement from "../components/Resume/Achievement";
import ProjectCard from "../components/Resume/ProjectCard";
import Experience from "../components/Resume/Experience";
import { useContent } from "../content/useContent";
import { useLanguage } from "../i18n/useLanguage";

const Resume: React.FC = () => {
  const { resume } = useContent();
  const { language, t } = useLanguage();

  // Primero el CV en el idioma del sitio, y solo los que existan.
  const downloads = (
    language === "es" ? (["es", "en"] as const) : (["en", "es"] as const)
  ).filter((pdfLanguage) => resume.pdfs[pdfLanguage]);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="pt-36 md:pt-32 pb-32 px-4"
    >
      <div className="w-full max-w-5xl mx-auto relative">
        <BackgroundGray>
          <div className="w-full p-6 sm:p-10 md:p-14 text-gray-300">
            {/* =========================
                HEADER
            ========================== */}
            <motion.header
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="border-b border-white/10 pb-8"
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium text-gray-200">
                {resume.name}
              </h1>

              <p className="mt-2 text-lg md:text-xl text-[#8FC9BD]">
                {resume.headline}
              </p>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-400">
                {resume.location && <span>{resume.location}</span>}
                {resume.phone && <span>{resume.phone}</span>}

                {resume.email && (
                  <a
                    href={`mailto:${resume.email}`}
                    className="hover:text-[#8FC9BD] transition-colors"
                  >
                    {resume.email}
                  </a>
                )}

                {resume.linkedin && (
                  <a
                    href={resume.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#8FC9BD] transition-colors"
                  >
                    LinkedIn
                  </a>
                )}

                {resume.github && (
                  <a
                    href={resume.github}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#8FC9BD] transition-colors"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </motion.header>

            {/* =========================
                SUMMARY
            ========================== */}
            <motion.section
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mt-10"
            >
              <SectionTitle title={t.resume.summary} />

              {resume.summary.map((paragraph, index) => (
                <p
                  key={index}
                  className={`${index === 0 ? "mt-4" : "mt-3"} text-sm md:text-base leading-7 text-gray-400`}
                >
                  {paragraph}
                </p>
              ))}
            </motion.section>

            {/* =========================
                EXPERIENCE
            ========================== */}
            <motion.section
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="mt-12"
            >
              <SectionTitle title={t.resume.experience} />

              <div className="mt-6 space-y-8">
                {resume.experience.map((job, index) => (
                  <Experience key={index} {...job} />
                ))}
              </div>
            </motion.section>

            {/* =========================
                PROJECTS
            ========================== */}
            <motion.section
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="mt-12"
            >
              <SectionTitle title={t.resume.projects} />

              <div className="mt-6 grid md:grid-cols-2 gap-5">
                {resume.projects.map((project, index) => (
                  <ProjectCard key={index} {...project} />
                ))}
              </div>
            </motion.section>

            {/* =========================
                EDUCATION + ACHIEVEMENTS
            ========================== */}
            <div className="mt-12 grid md:grid-cols-2 gap-10">
              {/* EDUCATION */}
              <motion.section
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
              >
                <SectionTitle title={t.resume.education} />

                {resume.education.map((item, index) => (
                  <div key={index} className="mt-5">
                    <h3 className="text-gray-200 font-semibold">
                      {item.school}
                    </h3>

                    <p className="mt-1 text-[#8FC9BD] text-sm">{item.degree}</p>

                    <p className="text-gray-400 text-sm mt-1">{item.detail}</p>

                    <p className="text-gray-500 text-sm mt-2">{item.dates}</p>
                  </div>
                ))}
              </motion.section>

              {/* ACHIEVEMENTS */}
              <motion.section
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <SectionTitle title={t.resume.achievements} />

                <div className="mt-5 space-y-4">
                  {resume.achievements.map((achievement, index) => (
                    <Achievement key={index} {...achievement} />
                  ))}
                </div>
              </motion.section>
            </div>

            {/* =========================
                TECHNICAL SKILLS
            ========================== */}
            <motion.section
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="mt-12"
            >
              <SectionTitle title={t.resume.skills} />

              <div className="mt-6 space-y-4">
                {resume.skills.map((group, index) => (
                  <Skill key={index} {...group} />
                ))}
              </div>
            </motion.section>

            {/* =========================
                DOWNLOAD
            ========================== */}
            {downloads.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65 }}
                className="mt-12 pt-8 border-t border-white/10 flex flex-wrap justify-center gap-4"
              >
                {downloads.map((pdfLanguage) => (
                  <a
                    key={pdfLanguage}
                    href={resume.pdfs[pdfLanguage] ?? undefined}
                    download
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#6C958D] text-white font-semibold text-sm shadow-lg hover:scale-105 hover:bg-[#7da99f] transition-all duration-300"
                  >
                    <Download size={16} aria-hidden="true" />
                    {t.resume.download[pdfLanguage]}
                  </a>
                ))}
              </motion.div>
            )}
          </div>
        </BackgroundGray>
      </div>
    </motion.main>
  );
};

export default Resume;
