import React from "react";
import ArrowLine from "../components/ArrowLine";
import BackgroundGray from "../components/BackgroundGray";
import Button from "../components/Button";
import { useLanguage } from "../i18n/useLanguage";

const NotFound: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="flex items-center justify-center px-4 pt-36 md:pt-44 pb-28">
      <div className="relative">
        <BackgroundGray>
          <div className="flex flex-col items-center justify-center py-12 px-6 md:p-20 text-center">
            <h1 className="text-gray-200 text-xl md:text-3xl font-semibold tracking-wider drop-shadow-lg">
              {t.notFound.title}
            </h1>

            <p className="mt-2 text-white font-light text-sm md:text-xl">
              {t.notFound.text}
            </p>

            <div className="mt-2">
              <ArrowLine />
            </div>
          </div>
        </BackgroundGray>

        <div className="absolute z-30 -bottom-4 md:-bottom-6 left-1/2 -translate-x-1/2">
          <Button texto={t.notFound.home} link="/" />
        </div>
      </div>
    </section>
  );
};

export default NotFound;
