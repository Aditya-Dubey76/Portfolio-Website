import { useEffect, useState } from "react";
import { Tilt } from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { SectionWrapper } from "../hoc";

const ServiceCard = ({ index, title, icon, enableTilt }) => {
  const card = (
    <motion.div
      variants={fadeIn("right", "spring", 0.5 * index, 0.75)}
      className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
    >
      <div className="bg-tertiary rounded-[20px] py-5 px-6 sm:px-8 min-h-[220px] sm:min-h-[260px] flex justify-evenly items-center flex-col">
        <img
          src={icon}
          alt={title}
          className="w-14 h-14 sm:w-16 sm:h-16 object-contain"
        />
        <h3 className="text-white text-[16px] sm:text-[18px] font-bold text-center leading-snug">
          {title}
        </h3>
      </div>
    </motion.div>
  );

  if (!enableTilt) {
    return <div className="w-full">{card}</div>;
  }

  return (
    <Tilt options={{ max: 45, scale: 1, speed: 450 }} className="w-full">
      {card}
    </Tilt>
  );
};

const About = () => {
  const [enableTilt, setEnableTilt] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnableTilt(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.div
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 text-secondary text-[15px] sm:text-[17px] max-w-3xl leading-[26px] sm:leading-[30px] space-y-4"
      >
        <p>
          Computer Science graduate from Bennett University and Technical
          Consultant at Rakuten India. I work as a software developer and QA
          engineer - building reliable applications while driving functional,
          regression, and AI-assisted testing.
        </p>
        <p>
          My work spans web development, AI/ML, and data analysis - from React
          apps and ML models to insights with Python and SQL - plus UI/UX design
          in Figma. Focused on quality software, clear interfaces, and practical,
          real-world impact.
        </p>
      </motion.div>

      <div className="mt-10 sm:mt-12 grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 w-full">
        {services.map((service, index) => (
          <ServiceCard
            key={service.title}
            index={index}
            enableTilt={enableTilt}
            {...service}
          />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
