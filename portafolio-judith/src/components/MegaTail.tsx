import React, { useEffect, useState } from "react";
import { useLanguage } from "../i18n/useLanguage";

const tailFrames = [
  "/dogs/Mega/image1.webp",
  "/dogs/Mega/image2.webp",

 
];

const MegaTail: React.FC = () => {
  const { t } = useLanguage();
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrame((current) => (current + 1) % tailFrames.length);
    },900);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="dog-tail-container">
      <img
        src={tailFrames[frame]}
        alt={t.home.megaAlt}
        className="dog-tail"
      />
    </div>
  );
};

export default MegaTail;