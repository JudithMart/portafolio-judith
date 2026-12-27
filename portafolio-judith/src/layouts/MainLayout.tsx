import React, { Suspense, useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
// import Footer from "./Footer";

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  // Cada página nueva empieza arriba; atrás y adelante conservan su posición.
  useEffect(() => {
    if (navigationType !== "POP") window.scrollTo(0, 0);
  }, [pathname, navigationType]);

  return (
    <div className="min-h-screen relative bg-[#090A0A] overflow-x-hidden">
      <div className="absolute -top-40 w-[600px] h-[500px] rounded-full bg-[#6C958D]/20 blur-[120px] pointer-events-none" />

      <div className="absolute right-0 bottom-4 w-[600px] h-[500px] rounded-full bg-[#6C958D]/20 blur-[120px] pointer-events-none" />

      <Navbar />

      <main className="relative z-10 ">
        <Suspense fallback={<div className="min-h-screen" />}>
          {children}
        </Suspense>
      </main>

      <Footer />
    </div>
  );
};

export default MainLayout;
