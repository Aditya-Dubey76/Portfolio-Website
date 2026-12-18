import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import RingsCanvas from "./canvas/Rings";

const Hero = () => {
  const sectionRef = useRef(null);
  const [showCanvas, setShowCanvas] = useState(true);
  const [allow3D, setAllow3D] = useState(true);

  useEffect(() => {
    const media =
      typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;

    const update = () => setAllow3D(!(media?.matches ?? false));
    update();

    media?.addEventListener?.("change", update);
    return () => media?.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowCanvas(entry.isIntersecting);
      },
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen min-h-[560px] min-h-svh-screen mx-auto overflow-hidden"
    >
      <div
        className={`${styles.paddingX} absolute inset-0 top-[100px] xs:top-[110px] sm:top-[120px] max-w-7xl mx-auto flex flex-row items-start gap-3 xs:gap-5 z-20 pointer-events-none`}
      >
        <div className="flex flex-col justify-center items-center mt-4 sm:mt-5 shrink-0">
          <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#915eff]" />
          <div className="w-1 sm:h-80 h-36 violet-gradient" />
        </div>

        <div className="min-w-0 pr-2">
          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I&apos;m <span className="text-[#915eff]">Aditya</span>
          </h1>
        </div>
      </div>

      <div className="absolute inset-x-0 top-[28%] xs:top-[30%] bottom-[10%] sm:bottom-[8%] z-0 bg-transparent overflow-hidden pointer-events-none">
        {showCanvas && allow3D ? <RingsCanvas /> : null}
      </div>

      <div className="absolute bottom-[max(0.75rem,env(safe-area-inset-bottom))] w-full flex justify-center items-center z-20">
        <a href="#about" aria-label="Scroll to about">
          <div className="w-[30px] h-[54px] sm:w-[35px] sm:h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop" }}
              className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
