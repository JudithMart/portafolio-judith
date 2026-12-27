import React from "react";
import { motion, type Variants } from "motion/react";
import { useLanguage } from "../i18n/useLanguage";

const Project_pasitos: React.FC = () => {
  const { language, t } = useLanguage();
  const scrollReveal: Variants = {
    hidden: {
      opacity: 0,
      y: 32,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const galleryItem: Variants = {
    hidden: {
      opacity: 0,
      y: 24,
    },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };
  return (
    <article>
      <motion.div
        variants={scrollReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-4xl text-center"
      >
        <h1 className="text-gray-200 text-2xl md:text-4xl font-semibold tracking-wider">
          {t.pasitos.title}
        </h1>

        <p className="mt-4 text-gray-300 text-sm md:text-base leading-relaxed">
          {t.pasitos.intro}
        </p>

        <p className="mt-4 text-[#8FC9BD] text-sm md:text-base font-semibold">
          Unity · C# · Orbbec Astra · Nuitrack
        </p>
      </motion.div>

      {/* HOW IT WORKS */}
      <motion.div
        variants={scrollReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-4xl mt-4"
      >
        <h2 className="text-gray-300 text-xl  font-semibold tracking-wider">
          {t.pasitos.howItWorks}
        </h2>
        {/* La infografía tiene el texto en inglés dentro de la imagen. */}
        {language === "en" ? (
          <img
            src="/Projects/Pasitos/HOW-IT-WORKS.png"
            alt={t.pasitos.steps
              .map((step) => `${step.title}: ${step.text}`)
              .join(" ")}
            className=" w-full "
          />
        ) : (
          <ol className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {t.pasitos.steps.map((step, index) => (
              <li
                key={step.title}
                className="flex flex-col overflow-hidden rounded-2xl border-2 border-[#6C958D] bg-[#1D1D1B] text-center"
              >
                <span className="pt-4 text-2xl font-semibold text-[#8FC9BD]">
                  0{index + 1}
                </span>
                <p className="flex-1 p-4 text-sm leading-relaxed text-white">
                  {step.text}
                </p>
                <h3 className="bg-[#6C958D] px-3 py-3 text-sm font-semibold uppercase text-white">
                  {step.title}
                </h3>
              </li>
            ))}
          </ol>
        )}
      </motion.div>

      {/* Video  */}
      <motion.div
        variants={scrollReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="w-full max-w-4xl mt-2"
      >
        <h2 className="text-gray-300 text-xl  font-semibold tracking-wider">
          {t.pasitos.presented}
        </h2>

        <div className="mt-4 overflow-hidden rounded-2xl ">
          <video controls className="w-full h-80">
            <source src="/Projects/Pasitos/Presentation-web.mp4" type="video/mp4" />
            {t.pasitos.noVideo}
          </video>
        </div>
      </motion.div>
      {/* MY CONTRIBUTION */}
      <motion.div
        variants={scrollReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-4xl mt-10"
      >
        <h2 className="text-gray-300 text-xl  font-semibold tracking-wider">
          {t.pasitos.contribution}
        </h2>
        <p className="mt-4 text-gray-300 text-sm md:text-base leading-relaxed">
          {t.pasitos.contributionText}
        </p>
      </motion.div>

      {/* MANUAL */}
      <div className="w-full max-w-4xl mt-10">
        <h2 className="text-gray-300 text-xl  font-semibold tracking-wider">
          {t.pasitos.manual}
        </h2>

        <div
          className=" mt-5  flex flex-col md:flex-row  items-center justify-between gap-5 p-6 rounded-2xl
      bg-white/10 border border-white/10"
        >
          <div>
            <h3 className="text-white font-semibold">{t.pasitos.manualTitle}</h3>

            <p className="mt-1 text-sm text-white/60">
              {t.pasitos.manualText}
            </p>
          </div>

          <a
            href="/Projects/Pasitos/manualPasitos-web.pdf"
            target="_blank"
            rel="noreferrer"
            className=" px-5 py-3 rounded-xl  bg-[#6C958D] text-white text-sm font-semibold hover:scale-105 transition-transform  "
          >
            {t.pasitos.openManual}
          </a>
        </div>
      </div>

      {/* GALLERY */}
      <div className="w-full max-w-4xl mt-14">
        <h2 className="text-gray-300 text-xl font-semibold tracking-wider">
          {t.pasitos.gallery}
        </h2>

        <p className="mt-2 text-sm text-white/50">
          {t.pasitos.galleryText}
        </p>

       
        <div className="w-full max-w-4xl mt-6">
          <div className=" grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[140px] md:auto-rows-[150px]">
            {/* FOTO 1 */}
            <motion.div
              custom={0}
              variants={galleryItem}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className=" col-span-2 row-span-2 overflow-hidden rounded-2xl group "
            >
              <img
                src="/Projects/Pasitos/Pasitos1.jpeg"
                alt="Pasitos presentation at CRIT Michoacán"
                className=" w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </motion.div>

            {/* FOTO 2 */}
            <motion.div
              custom={1}
              variants={galleryItem}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className=" col-span-1 row-span-1 overflow-hidden rounded-2xl group"
            >
              <img
                src="/Projects/Pasitos/Pasitos2.jpeg"
                alt="Pasitos"
                className=" w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 "
              />
            </motion.div>

            {/* FOTO 3 */}
            <motion.div
              custom={2}
              variants={galleryItem}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className=" col-span-1 row-span-1 overflow-hidden rounded-2xl group  "
            >
              <img
                src="/Projects/Pasitos/Pasitos3.jpeg"
                alt="Pasitos project"
                className=" w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 "
              />
            </motion.div>

            {/* FOTO 4 */}
            <motion.div
              custom={3}
              variants={galleryItem}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className=" col-span-1 row-span-1 overflow-hidden rounded-2xl group "
            >
              <img
                src="/Projects/Pasitos/Pasitos4.jpeg"
                alt="Pasitos project presentation"
                className=" w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </motion.div>

            {/* FOTO 5 */}
            <motion.div
              custom={4}
              variants={galleryItem}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className=" col-span-1 row-span-1 overflow-hidden rounded-2xl group"
            >
              <img
                src="/Projects/Pasitos/Pasitos5.jpeg"
                alt="Pasitos"
                className=" w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 "
              />
            </motion.div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default Project_pasitos;
