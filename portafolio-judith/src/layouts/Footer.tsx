import React from "react";
import { FaLinkedin, FaInstagram, FaGithub, FaWhatsapp } from "react-icons/fa";
import { motion } from "motion/react";

import DogBlink from "../components/DogBlink";
import { useLanguage } from "../i18n/useLanguage";

const Footer: React.FC = () => {
  const { t } = useLanguage();
  const socialLinks = [
    {
      name: "GITHUB",
      icon: FaGithub,
      link: "https://github.com/JudithMart",
    },
    {
      name: "LINKEDIN",
      icon: FaLinkedin,
      link: "https://www.linkedin.com/in/aguimartinezg",
    },
    {
      name: "INSTAGRAM",
      icon: FaInstagram,
      link: "https://www.instagram.com/aguimtz16/",
    },
    {
      icon: FaWhatsapp,
      name: "Whatsapp",
       link: `https://wa.me/524591237833?text=${encodeURIComponent(t.whatsappMessage)}`,
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="relative w-full overflow-hidden px-5 pt-8 pb-4 md:px-16 md:pt-10"
    >
      {/* =====================================================
          TOP LINE
      ====================================================== */}

      <motion.div
        variants={{
          hidden: { opacity: 0, scaleX: 0.92 },
          visible: {
            opacity: 1,
            scaleX: 1,
            transition: { duration: 0.5, ease: "easeOut" },
          },
        }}
        className="relative flex items-center w-full origin-center"
      >
        <div className="h-[2px] w-full bg-[#6C958D]" />

        {/* LEFT DIAMOND */}

        <div className=" absolute left-0 w-3 h-3 bg-[#6C958D] rotate-45" />

        {/* RIGHT DIAMOND */}

        <div className=" absolute right-0 w-3 h-3 bg-[#6C958D] rotate-45 " />
      </motion.div>

      {/* =====================================================
          MAIN TITLE
      ====================================================== */}

      <motion.div
        variants={{
          hidden: { opacity: 0, y: 18 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.55, ease: "easeOut", delay: 0.1 },
          },
        }}
        className="relative grid grid-cols-2 items-start mt-8 md:mt-10"
      >
        {/* LEFT */}

        <div
          className=" text-[#24312F] font-black italic uppercase leading-[0.82] tracking-[-0.06em]
             text-[4rem] sm:text-[5rem]  md:text-[7rem] lg:text-[8rem]6  "
        >
          {t.footer.title.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        {/* RIGHT */}

        <div className=" flex flex-col items-end justify-start text-[#24312F] font-black italic uppercase leading-[0.8] ">
          <p className=" text-2xl sm:text-4xl md:text-5xl lg:text-6xl">
            {t.footer.by}
          </p>

          <div className="relative">
            <p className="  relative text-3xl  sm:text-5xl  md:text-6xl  lg:text-7xl tracking-tight ">
              MARTÍNEZ
            </p>
          </div>
        </div>
      </motion.div>

      {/* =====================================================
          DESCRIPTION
      ====================================================== */}

      <motion.div
        variants={{
          hidden: { opacity: 0, y: 10 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.45, ease: "easeOut", delay: 0.2 },
          },
        }}
        className="flex flex-col items-center justify-center mt-7 md:-mt-2"
      >
        <p className=" text-[#9A9A9A]  text-[9px] sm:text-xs  md:text-sm  uppercase  tracking-[0.3em]  text-center  ">
          {t.footer.role}
        </p>

        {/* SMALL LINE */}

        <div className="mt-3 w-5 h-[2px] bg-[#6C958D]" />
      </motion.div>

      {/* =====================================================
          SOCIAL LINKS
      ====================================================== */}

      <motion.div
        variants={{
          hidden: { opacity: 0, y: 8 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.45, ease: "easeOut", delay: 0.3 },
          },
        }}
        className="flex flex-wrap items-center justify-center mt-5 md:mt-6"
      >
        {socialLinks.map((social, index) => {
          const Icon = social.icon;

          return (
            <React.Fragment key={social.name}>
              <a
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className=" group  flex items-center gap-2 px-3  md:px-5  text-[#9A9A9A]  text-[9px]
                  md:text-xs tracking-[0.15em] transition-all duration-300 hover:text-[#8FC9BD]"
              >
                <Icon className="  text-sm md:text-base transition-transform  duration-300 group-hover:-translate-y-1 " />
                <span className="hidden md:block">{social.name}</span>
              </a>

              {index < socialLinks.length - 1 && (
                <span className="text-[#6C958D]/50">|</span>
              )}
            </React.Fragment>
          );
        })}
      </motion.div>

      {/* =====================================================
          BOTTOM AREA
      ====================================================== */}

      <motion.div
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { duration: 0.4, ease: "easeOut", delay: 0.4 },
          },
        }}
        className="relative mt-5 md:mt-4 border-t border-white/[0.08] pt-3 md:pt-4 flex items-end justify-between"
      >
        {/* COPYRIGHT */}

        <p className=" text-[#777] text-[8px] md:text-[10px] uppercase tracking-[0.25em]">
          © 2026 AGUI MARTÍNEZ
        </p>

        {/* =================================================
            DOGS
        ================================================== */}

        <div className=" absolute left-1/2 -translate-x-1/2 bottom-[-25px] flex items-end gap-8 md:gap-44 ">
          <DogBlink
            openImage="/dogs/Chiquitin/open.webp"
            closedImage="/dogs/Chiquitin/close.webp"
            className=" hidden  md:block  md:w-20  md:h-20"
          />

          <DogBlink
            openImage="/dogs/Chase/ChaseOpen.webp"
            closedImage="/dogs/Chase/ChaseClose.webp"
            className="hidden md:block  md:w-20  md:h-20 "
          />
        </div>

        {/* BACK TO TOP */}

        <button
          onClick={scrollToTop}
          className=" group flex items-center gap-2  text-[#777] text-[8px] md:text-[10px]
          uppercase tracking-[0.25em] transition-colors duration-300  hover:text-[#8FC9BD] "
        >
          <span>{t.footer.backToTop}</span>

          <span className=" flex items-center justify-center w-6 h-6 md:w-7 md:h-7 rounded-full border border-[#6C958D]/70 text-[#6C958D] transition-all duration-300 group-hover:-translate-y-1
              group-hover:border-[#8FC9BD]
            "
          >
            ↑
          </span>
        </button>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;
