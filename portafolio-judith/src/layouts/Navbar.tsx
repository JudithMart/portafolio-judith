import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Github, Linkedin } from "lucide-react";
import LanguageToggle from "../components/LanguageToggle";
import { useLanguage } from "../i18n/useLanguage";

const Navbar: React.FC = () => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const activeSection = pathname.slice(1);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="  fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-5xl z-50 ">
      {/* ================================================================
          NAVBAR
      ================================================================= */}

      <div className=" w-full flex items-center justify-between px-5 py-3 rounded-2xl bg-gray-100/30 backdrop-blur-lg border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.20)]  ">
        <Link
          to="/"
          className=" text-white italic text-xl hover:opacity-70 transition-opacity"
        >
          Agui <span className="font-bold text-[#B4CBC1]">;</span>
        </Link>

        {/* ==============================================================
            LINKS DESKTOP
        =============================================================== */}

        <div className="hidden md:flex items-center gap-8">
          {/* ABOUT */}

          <Link
            to="/about"
            onClick={closeMenu}
            className="group relative py-2 text-white/70 text-base tracking-wider hover:text-white transition-colors duration-300"
          >
            {t.nav.about}
            {/* Bolita */}
            <span
              className={` absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-2 h-2 rounded-full bg-[#B4CBC1]  transition-all duration-300 ease-out
                ${
                  activeSection === "about"
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100"
                }
              `}
            />
          </Link>

          {/* RESUME */}

          <Link
            to="/resume"
            onClick={closeMenu}
            className=" group relative py-2 text-white/70 text-base tracking-wider hover:text-white transition-colors duration-300"
          >
            {t.nav.resume}
            {/* Bolita */}
            <span
              className={` absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-2 h-2 rounded-full bg-[#B4CBC1] transition-all duration-30  ease-out
                ${
                  activeSection === "resume"
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100"
                }
              `}
            />
          </Link>

          {/* CONTACT */}

          <Link
            to="/contact"
            onClick={closeMenu}
            className=" group relative py-2 text-white/70 text-base tracking-wider hover:text-white transition-colors  duration-300 "
          >
            {t.nav.contact}
            {/* Bolita */}
            <span
              className={`  absolute  left-1/2  -translate-x-1/2  -bottom-0.5 w-2  h-2 rounded-full bg-[#B4CBC1] transition-all  duration-300  ease-out

                ${
                  activeSection === "contact"
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100"
                }
              `}
            />
          </Link>
        </div>

        {/* ==============================================================
            ACCIONES
        =============================================================== */}

        <div className="hidden md:flex items-center gap-2">
          <LanguageToggle />

          {/* GitHub */}

          <a
            href="https://github.com/JudithMart"
            aria-label="GitHub"
            className=" w-9 h-9 flex items-center justify-center rounded-lg bg-white/[0.08] border border-white/[0.08] text-white/90
             hover:bg-white/[0.15] hover:text-white  hover:-translate-y-0.5 transition-all duration-300"
          >
            <Github size={16} />
          </a>

          {/* LinkedIn */}

          <a
            href="https://www.linkedin.com/in/aguimartinezg"
            aria-label="LinkedIn"
            className=" w-9 h-9  flex items-center justify-center rounded-lg bg-white/[0.08] border border-white/[0.08] text-[#9CCBFF]
              hover:bg-white/[0.15] hover:text-white hover:-translate-y-0.5 transition-all duration-300"
          >
            <Linkedin size={16} />
          </a>
        </div>

        {/* ==============================================================
            MOBILE BUTTON
        =============================================================== */}

        <div className="md:hidden flex items-center gap-3">
          <LanguageToggle />

          <button
            className="text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* ================================================================
          MOBILE MENU
      ================================================================= */}

      {isOpen && (
        <div
          className=" md:hidden mt-2 p-5 rounded-2xl bg-black/40  backdrop-blur-xl border border-white/[0.12] shadow-[0_8px_32px_rgba(0,0,0,0.25)]
           flex flex-col gap-5 text-white "
        >
          {/* ABOUT */}

          <Link
            to="/about"
            onClick={closeMenu}
            className="flex items-center justify-between"
          >
            <span
              className={
                activeSection === "about" ? "text-white " : "text-white/70"
              }
            >
              {t.nav.about}
            </span>
            <span
              className={` w-3 h-3 rounded-full bg-secondary  transition-all duration-300
                ${
                  activeSection === "about"
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-0"
                }
              `}
            />
          </Link>

          {/* RESUME */}

          <Link
            to="/resume"
            onClick={closeMenu}
            className="flex items-center justify-between"
          >
            <span
              className={
                activeSection === "resume" ? "text-white" : "text-white/70"
              }
            >
              {t.nav.resume}
            </span>

            <span
              className={` w-3 h-3 rounded-full bg-secondary transition-all duration-300
                ${
                  activeSection === "resume"
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-0"
                }
              `}
            />
          </Link>

          {/* CONTACT */}

          <Link
            to="/contact"
            onClick={closeMenu}
            className="flex items-center justify-between"
          >
            <span
              className={
                activeSection === "contact" ? "text-white" : "text-white/70"
              }
            >
              {t.nav.contact}
            </span>

            <span
              className={`  w-3 h-3 rounded-full bg-secondary transition-all duration-300
               ${
                  activeSection === "contact"
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-0"
                }
              `}
            />
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
