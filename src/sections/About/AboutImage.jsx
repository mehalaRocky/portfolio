import { motion } from "framer-motion";
import profile from "../../assets/images/profile1.jpeg";

const AboutImage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="relative mx-auto w-full max-w-sm lg:max-w-none"
    >
      <div className="glass p-3 sm:p-4 rounded-[32px] sm:rounded-[40px]">
        <img
          src={profile}
          alt="About"
          loading="lazy"
          className="rounded-[26px] sm:rounded-[30px] w-full object-cover"
        />
      </div>

      {/* Badge sits inside the padded wrapper — never clips */}
      <div className="glass absolute bottom-4 left-4 sm:bottom-6 sm:left-6 rounded-xl sm:rounded-2xl px-3 py-2 sm:p-4">
        <h4 className="font-bold text-base sm:text-xl">5+ Years</h4>
        <p className="text-xs sm:text-sm">Professional Experience</p>
      </div>
    </motion.div>
  );
};

export default AboutImage;
