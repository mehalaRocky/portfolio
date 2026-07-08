import { motion } from 'framer-motion';

const experiences = [
  { role: 'Senior Frontend Engineer', company: 'Vercel',    period: '2023 – Present', desc: 'Led the redesign of the dashboard UI serving 500k+ developers.' },
  { role: 'Full-Stack Developer',     company: 'Stripe',    period: '2021 – 2023',    desc: 'Built payment flow components processing $2B+ in annual transactions.' },
  { role: 'UI Engineer',              company: 'Figma',     period: '2019 – 2021',    desc: 'Developed core canvas rendering features used by 4M+ designers.' },
];

const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl font-bold text-[var(--color-text)] mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-[var(--color-muted)] text-lg">
            A track record of delivering impact at world-class companies.
          </p>
        </motion.div>

        <div className="relative mx-auto max-w-3xl">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500 to-pink-500 opacity-30" aria-hidden="true" />

          <div className="flex flex-col gap-10 pl-14">
            {experiences.map(({ role, company, period, desc }, i) => (
              <motion.div
                key={role}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative"
              >
                {/* Dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[2.65rem] top-1.5 h-3 w-3 rounded-full border-2 border-violet-500 bg-[var(--color-bg)]"
                />
                <p className="text-xs font-medium text-[var(--color-muted)] mb-1">{period}</p>
                <h3 className="font-display font-semibold text-[var(--color-text)] text-lg">{role}</h3>
                <p className="text-sm font-medium text-violet-600 dark:text-violet-400 mb-2">{company}</p>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
