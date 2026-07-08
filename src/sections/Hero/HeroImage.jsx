import { motion } from "framer-motion";
import profile from "../../assets/images/profile.jpeg";

const HeroImage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7 }}
      className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[460px] mx-auto lg:mx-0"
    >
      <div className="glass relative overflow-hidden rounded-[32px] sm:rounded-[40px] p-3 sm:p-4">
        <img
          src={profile}
          alt="Profile"
          className="w-full rounded-[26px] sm:rounded-[32px] object-cover aspect-[3/4]"
        />
      </div>

      {/* Floating badge — left */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 3 }}
        className="glass absolute -bottom-4 left-3 sm:left-6 rounded-xl sm:rounded-2xl px-3 py-2 sm:p-4"
      >
        <h4 className="text-sm sm:text-base font-bold">2+ Years</h4>
        <p className="text-xs sm:text-sm">Experience</p>
      </motion.div>

      {/* Floating badge — right */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="glass absolute -bottom-4 right-3 sm:right-6 rounded-xl sm:rounded-2xl px-3 py-2 sm:p-4"
      >
        <h4 className="text-sm sm:text-base font-bold">20+</h4>
        <p className="text-xs sm:text-sm">Projects</p>
      </motion.div>
    </motion.div>
  );
};

export default HeroImage;
