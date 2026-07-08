import { motion } from "framer-motion";
import TimelineSummary from "./TimelineSummary";

const AboutContent = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
    >
      <p className="section-subtitle gradient-text">About Me</p>

      <h2 className="section-title mt-3 sm:mt-4">
       Turning Data into Meaningful Insights
      </h2>

      <p className="mt-5 sm:mt-8 text-base sm:text-lg leading-relaxed text-[var(--color-muted)]">
        I am a Data Analyst with experience in data analysis, GIS, and real-time operations management.
         Skilled in Python, SQL, Excel, and analytical tools,
         I focus on improving processes, ensuring data accuracy, and delivering data-driven solutions.
      </p>

      <div className="mt-7 sm:mt-10 space-y-5 sm:space-y-6">
        <div>
          <h3 className="text-lg sm:text-xl font-semibold">Mission</h3>
          <p className="mt-2 text-sm sm:text-base text-[var(--color-muted)]">
            Leverage data to improve business performance and support informed decision-making.
          </p>
        </div>

        <div>
          <h3 className="text-lg sm:text-xl font-semibold">Vision</h3>
          <p className="mt-2 text-sm sm:text-base text-[var(--color-muted)]">
            Become a trusted Data Analyst known for delivering 
            impactful insights and innovative solutions.
          </p>
        </div>
      </div>

      <TimelineSummary />
    </motion.div>
  );
};

export default AboutContent;
