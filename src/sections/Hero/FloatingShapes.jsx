import { motion } from "framer-motion";

const FloatingShapes = () => {
  return (
    <>
      <motion.div
        animate={{
          y: [0, -30, 0],
          rotate: [0, 15, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 8,
        }}
        className="
        absolute
        left-10 sm:left-20
        top-40
        h-20 sm:h-28
        w-20 sm:w-28
        rounded-full
        bg-violet-500/20
        blur-2xl sm:blur-3xl
        "
      />

      <motion.div
        animate={{
          y: [0, 30, 0],
          rotate: [0, -15, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 10,
        }}
        className="
        absolute
        right-10 sm:right-20
        top-60
        h-28 sm:h-40
        w-28 sm:w-40
        rounded-full
        bg-pink-500/20
        blur-2xl sm:blur-3xl
        "
      />

      <motion.div
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 7,
        }}
        className="
        absolute
        bottom-20
        left-1/2
        -translate-x-1/2
        h-16 sm:h-24
        w-16 sm:w-24
        rounded-full
        bg-amber-400/20
        blur-xl sm:blur-2xl
        "
      />
    </>
  );
};

export default FloatingShapes;