import React from "react";
import Button from "../components/Button";

import BackgroundGray from "../components/BackgroundGray";
import { motion } from "motion/react";
import { useContent } from "../content/useContent";
import { useLanguage } from "../i18n/useLanguage";
import CardProjects from "../components/CardProjects";

const Projects: React.FC = () => {
  const { projects } = useContent();
  const { t } = useLanguage();

  return (
    <>
      <section className="pt-36 md:pt-32 pb-28 flex items-center justify-center">
        <div className="relative  flex flex-col items-center ">
          <BackgroundGray className="">
            <div className="p-6 pb-16 md:pb-20 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 md:gap-x-10 md:gap-y-8">
              {projects.map((project) => (
                <CardProjects
                  key={project.title}
                  image={project.image}
                  demo={project.demo}
                  title={project.title}
                  description={project.description}
                  github={project.github}
                  doc={project.doc}
                  technologies={project.technologies}
                />
              ))}
            </div>
          </BackgroundGray>
          <motion.div
            initial={{ y: 60 }}
            animate={{ y: -20 }}
            transition={{
              duration: 0.6,
              ease: "easeOut",
            }}
            className="z-30 absolute h-8 w-24  md:h-12 md:w-32 bg-[#6C958D] rounded-2xl flex items-center justify-center
            text-white text-sm md:text-base font-semibold shadow-lg "
          >
            {t.sections.projects}
          </motion.div>
          <div
            className=" absolute z-30 -bottom-6 sm:bottom-[40px] md:bottom-[-14px] left-1/2
            -translate-x-1/2 flex flex-wrap justify-center items-center gap-12  sm:gap-8  md:gap-56 w-full"
          >
            <Button texto={t.sections.courses} link="/courses" />
            <Button texto={t.sections.tools} link="/tools" />
          </div>
        </div>
      </section>
    </>
  );
};

export default Projects;
