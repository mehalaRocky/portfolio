import { motion } from "framer-motion";

const SectionTitle = ({
  title,
  subtitle,
  center = true,
}) => {
  return (
    <div
      className={`mb-16 ${
        center ? "text-center" : ""
      }`}
    >
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mb-4 font-medium text-violet-600"
      >
        {subtitle}
      </motion.p>

      <motion.h2
        initial={{
          opacity: 0,
          y: 30,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
        className="font-poppins text-3xl sm:text-4xl md:text-5xl font-bold"
      >
        {title}
      </motion.h2>
    </div>
  );
};

export default SectionTitle;