import { useEffect, useState } from "react";
import { Tilt } from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCardInner = ({
  name,
  description,
  tags,
  image,
  source_code_link,
}) => (
  <>
    <div className="relative w-full aspect-[16/10] sm:h-[230px] sm:aspect-auto">
      <img
        src={image}
        alt={name}
        className="w-full h-full object-cover rounded-2xl"
        loading="lazy"
      />

      <div className="absolute inset-0 flex justify-end m-3 card-img_hover">
        <button
          type="button"
          aria-label={`Open ${name} source code`}
          onClick={() => window.open(source_code_link, "_blank")}
          className="black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer"
        >
          <img
            src={github}
            alt=""
            className="w-1/2 h-1/2 object-contain"
          />
        </button>
      </div>
    </div>

    <div className="mt-5">
      <h3 className="text-white font-bold text-[20px] sm:text-[24px] break-words">
        {name}
      </h3>
      <p className="mt-2 text-secondary text-[14px] leading-relaxed">
        {description}
      </p>
    </div>

    <div className="mt-4 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <p key={tag.name} className={`text-[13px] sm:text-[14px] ${tag.color}`}>
          #{tag.name}
        </p>
      ))}
    </div>
  </>
);

const ProjectCard = ({ index, enableTilt, ...project }) => {
  const shellClass = "bg-tertiary rounded-2xl p-4 sm:p-5 w-full h-full";

  return (
    <motion.div
      variants={fadeIn("up", "spring", 0.5 * index, 0.75)}
      className="w-full"
    >
      {enableTilt ? (
        <Tilt
          options={{ max: 45, scale: 1, speed: 450 }}
          className={shellClass}
        >
          <ProjectCardInner {...project} />
        </Tilt>
      ) : (
        <div className={shellClass}>
          <ProjectCardInner {...project} />
        </div>
      )}
    </motion.div>
  );
};

const Works = () => {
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
        <p className={styles.sectionSubText}>My work</p>
        <h2 className={styles.sectionHeadText}>Projects.</h2>
      </motion.div>

      <div className="w-full flex">
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-3 text-secondary text-[15px] sm:text-[17px] max-w-3xl leading-[26px] sm:leading-[30px]"
        >
          These projects showcase my work in machine learning, deep learning,
          and full-stack AI applications. Each one includes a short description
          and a link to the source code, reflecting how I approach real-world
          problems with practical, measurable results.
        </motion.p>
      </div>

      <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-7">
        {projects.map((project, index) => (
          <ProjectCard
            key={`project-${index}`}
            index={index}
            enableTilt={enableTilt}
            {...project}
          />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "projects");
