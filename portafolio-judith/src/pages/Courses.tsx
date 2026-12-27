import React from "react";
import Button from "../components/Button";

import BackgroundGray from "../components/BackgroundGray";
import { motion } from "motion/react";
import { useContent } from "../content/useContent";
import { useLanguage } from "../i18n/useLanguage";
import Course from "../components/Course";

const Courses: React.FC = () => {
  const { courses } = useContent();
  const { t } = useLanguage();

  return (
    <>
      <section className="pt-36 md:pt-32 pb-28 flex items-center justify-center">
        <div className=" relative flex flex-col    ">
          <BackgroundGray className="">
            <div className="mt-4 p-6 pb-16 md:pb-20 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 md:gap-x-10 md:gap-y-8">
              {courses.map((course) => (
                <Course
                  key={course.title}
                  image={course.image}
                  pdf={course.pdf}
                  title={course.title}
                 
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
            text-white text-sm md:text-base font-semibold shadow-lg md:left-60 left-2
 "
          >
            {t.sections.courses}
          </motion.div>
          <div
            className="
             absolute
            z-30

            -bottom-6
            sm:bottom-[40px]
            md:bottom-[-14px]

            left-1/2
            -translate-x-1/2

            flex
            flex-wrap
            justify-center
            items-center

            gap-4
            sm:gap-8
            md:gap-16

            w-full
          "
          >
            <button
              className="  h-10
          w-24
          md:h-12
          md:w-32"
            />
            <Button texto={t.sections.projects} link="/projects" />
            <Button texto={t.sections.tools} link="/tools" />
          </div>
        </div>
      </section>
    </>
  );
};

export default Courses;
