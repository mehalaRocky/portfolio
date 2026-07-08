import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const posts = [
  {
    title:    'Building a Design System at Scale',
    excerpt:  'How we went from scattered components to a unified, token-driven system used by 8 product teams.',
    date:     'Jun 10, 2025',
    readTime: '6 min read',
    tag:      'Design Systems',
  },
  {
    title:    'The Hidden Cost of re-renders in React',
    excerpt:  'A deep dive into profiling, memoization strategies, and the subtle bugs that tank performance.',
    date:     'May 28, 2025',
    readTime: '8 min read',
    tag:      'React',
  },
  {
    title:    'Framer Motion: Beyond the Basics',
    excerpt:  'Shared layout animations, gesture orchestration, and the patterns that make UIs feel alive.',
    date:     'May 5, 2025',
    readTime: '5 min read',
    tag:      'Animation',
  },
];

const Blog = () => {
  return (
    <section id="blog" className="section bg-[var(--color-surface)]">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl font-bold text-[var(--color-text)] mb-4">
            Latest <span className="gradient-text">Articles</span>
          </h2>
          <p className="text-[var(--color-muted)] text-lg">
            Thoughts on frontend engineering, design, and the craft of building software.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {posts.map(({ title, excerpt, date, readTime, tag }, i) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="premium-card flex flex-col gap-3 group cursor-pointer"
            >
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-violet-100 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300 w-fit">
                {tag}
              </span>
              <h3 className="font-display font-bold text-[var(--color-text)] leading-snug group-hover:text-violet-600 transition-colors duration-200">
                {title}
              </h3>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed flex-1">{excerpt}</p>
              <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-[var(--color-muted)]">
                <span>{date} · {readTime}</span>
                <ArrowRight size={14} aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
