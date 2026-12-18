import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

import { BallCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { styles } from "../styles";
import { textVariant } from "../utils/motion";

const canUseWebGL = () => {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
};

/** Desktop with fine pointer only — phones/tablets can't host 14 WebGL contexts. */
const shouldUse3DBalls = () => {
  if (typeof window === "undefined") return false;
  const desktop = window.matchMedia("(min-width: 1024px)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return desktop && finePointer && !reduced && canUseWebGL();
};

const StaticSkill = ({ name, icon }) => (
  <div className="w-24 h-24 sm:w-28 sm:h-28 flex flex-col items-center justify-center gap-2">
    <div className="w-16 h-16 sm:w-[4.5rem] sm:h-[4.5rem] rounded-2xl bg-tertiary/80 border border-white/5 flex items-center justify-center shadow-card">
      <img
        src={icon}
        alt={name}
        className="w-9 h-9 sm:w-11 sm:h-11 object-contain"
        loading="lazy"
      />
    </div>
    <span className="text-[11px] text-secondary text-center leading-tight max-w-[5.5rem] truncate">
      {name}
    </span>
  </div>
);

const Tech = () => {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(false);
  const [use3D, setUse3D] = useState(false);

  useEffect(() => {
    const update = () => setUse3D(shouldUse3DBalls());
    update();

    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    const mqFine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    mqDesktop.addEventListener("change", update);
    mqFine.addEventListener("change", update);
    mqReduced.addEventListener("change", update);
    return () => {
      mqDesktop.removeEventListener("change", update);
      mqFine.removeEventListener("change", update);
      mqReduced.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Unmount 3D balls when off-screen to free WebGL for Earth/Contact.
        setActive(entry.isIntersecting);
      },
      { rootMargin: "120px 0px", threshold: 0.05 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const showBalls = active && use3D;

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>What I work with</p>
        <h2 className={styles.sectionHeadText}>Skills.</h2>
      </motion.div>

      <div
        ref={sectionRef}
        className="mt-10 sm:mt-12 flex flex-row flex-wrap justify-center gap-6 sm:gap-10 min-h-[112px]"
      >
        {showBalls
          ? technologies.map((technology) => (
              <div
                className="w-24 h-24 sm:w-28 sm:h-28"
                key={technology.name}
                title={technology.name}
              >
                <BallCanvas icon={technology.icon} />
              </div>
            ))
          : technologies.map((technology) => (
              <StaticSkill
                key={technology.name}
                name={technology.name}
                icon={technology.icon}
              />
            ))}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "skills");
