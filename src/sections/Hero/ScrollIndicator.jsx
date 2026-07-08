import { motion } from "framer-motion";

import { Mouse } from "lucide-react";

const ScrollIndicator = () => {
  return (
    <motion.div
      animate={{
        y: [0, 12, 0],
      }}
      transition={{
        repeat: Infinity,
        duration: 2,
      }}
      className="
      absolute
      bottom-8
      left-1/2
      -translate-x-1/2
      "
    >
      <Mouse size={30} />
    </motion.div>
  );
};

export default ScrollIndicator;