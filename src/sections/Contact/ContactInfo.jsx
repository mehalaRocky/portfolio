import { motion } from "framer-motion";

import { staggerContainer } from "../../animations/stagger";
import { slideUp } from "../../animations/slide";
import { contactInfo } from "../../data/contact";

import ContactCard from "./ContactCard";
import SocialLinks from "./SocialLinks";

const ContactInfo = () => {
  return (
    <div className="glass flex h-full flex-col rounded-[40px] p-6 sm:p-8 lg:p-10">
      {/* Header */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        <motion.p
          variants={slideUp}
          className="font-medium uppercase tracking-[0.28em] text-violet-600"
        >
          Contact Information
        </motion.p>

        <motion.h3
          variants={slideUp}
          className="mt-3 font-poppins text-3xl font-bold tracking-tight text-[var(--color-text)] md:text-4xl"
        >
          Let's Build Something Great
        </motion.h3>

        <motion.p
          variants={slideUp}
          className="mt-4 text-base leading-7 text-[var(--color-muted)]"
        >
          Whether you need a website, product design, consulting, or development
          support, I'd love to hear about your project.
        </motion.p>
      </motion.div>

      {/* Cards — grow to fill space */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
        className="mt-8 flex flex-1 flex-col gap-4"
      >
        {contactInfo.map((item) => (
          <ContactCard
            key={item.id}
            {...item}
          />
        ))}
      </motion.div>

      {/* Social icons pinned at the bottom */}
      <div className="mt-8 border-t border-white/10 pt-8">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
          Find Me Online
        </p>
        <SocialLinks />
      </div>
    </div>
  );
};

export default ContactInfo;
