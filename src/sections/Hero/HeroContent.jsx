import { motion } from "framer-motion";
import Button from "../../components/ui/Button/Button";
import scrollToSection from "../../utils/scrollToSection";

const HeroContent = () => {
  return (
    <div className="max-w-3xl mx-auto text-center lg:text-left">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="hero-title mt-5 sm:mt-8"
      >
        Hi, I'm{" "}
        <span className="gradient-text">Mehala  RAMACHANDRAN</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-4 sm:mt-6 max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed text-[var(--color-muted)]"
      >
Data Analyst with a strong foundation in GIS, data processing, and operations analytics. Experienced in managing large datasets, ensuring data accuracy, and improving workflows using Python, SQL, and analytical tools. Currently contributing as an Operations Analyst, driving SLA adherence, resolving operational challenges, and enhancing process efficiency.
      </motion.p>

      <div className="mt-7 sm:mt-10 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start">
        <Button
          className="w-full sm:w-auto justify-center"
          type="button"
          aria-label="View Projects"
          onClick={() => scrollToSection("projects")}
        >
          View Projects
        </Button>

        <motion.a
          href="/Mehala Ramachandran .pdf"
          download
          rel="noopener noreferrer"
          aria-label="Download Resume PDF"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className="btn-secondary w-full sm:w-auto justify-center"
        >
          Download Resume
        </motion.a>
      </div>
    </div>
  );
};

export default HeroContent;

