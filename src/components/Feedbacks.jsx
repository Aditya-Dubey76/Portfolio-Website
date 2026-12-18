import { motion } from "framer-motion";
import { SectionWrapper } from "../hoc";

import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";
import { testimonials } from "../constants";

const FeedbackCard = ({
  index,
  testimonial,
  name,
  designation,
  company,
  image,
}) => {
  return (
    <motion.div
      variants={fadeIn("", "spring", index * 0.5, 0.75)}
      className="bg-black-200 p-6 sm:p-8 md:p-10 rounded-3xl w-full"
    >
      <p className="text-white font-black text-[36px] sm:text-[48px]">&quot;</p>

      <div className="mt-1">
        <p className="text-white tracking-wider text-[15px] sm:text-[18px] leading-relaxed">
          {testimonial}
        </p>

        <div className="mt-6 sm:mt-7 flex justify-between items-center gap-3">
          <div className="flex-1 flex flex-col min-w-0">
            <p className="text-white font-medium text-[15px] sm:text-[16px] truncate">
              <span className="blue-text-gradient">@</span> {name}
            </p>
            <p className="mt-1 text-secondary text-[12px] break-words">
              {designation} of {company}
            </p>
          </div>

          <img
            src={image}
            alt={`feedback-by-${name}`}
            className="w-10 h-10 rounded-full object-cover shrink-0"
            loading="lazy"
          />
        </div>
      </div>
    </motion.div>
  );
};

const Feedbacks = () => {
  return (
    <div className="bg-black-100 rounded-[20px] overflow-hidden">
      <div
        className={`${styles.padding} bg-tertiary rounded-2xl min-h-[200px] sm:min-h-[240px]`}
      >
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>What others say</p>
          <h2 className={styles.sectionHeadText}>Testimonials.</h2>
        </motion.div>
      </div>

      <div
        className={`${styles.paddingX} -mt-12 sm:-mt-16 pb-10 sm:pb-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-7`}
      >
        {testimonials.map((testimonial, index) => (
          <FeedbackCard
            key={testimonial.name}
            {...testimonial}
            index={index}
          />
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(Feedbacks, "testimonials");
