import { motion } from "framer-motion";

const ProgressBar = ({ value }) => {
  return (
    <div
      className="
      mt-4
      h-2
      overflow-visible
      rounded-full
      bg-slate-200
      "
    >
      <motion.div
        initial={{
          width: 0,
        }}
        whileInView={{
          width: `${value}%`,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 1.2,
        }}
        className="
        h-full
        rounded-full
        bg-gradient-to-r
        from-violet-600
        to-pink-500
        "
      />
    </div>
  );
};

export default ProgressBar;