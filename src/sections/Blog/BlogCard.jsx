import { Calendar, Clock } from 'lucide-react';

import BlogImage from '../../components/ui/BlogImage/BlogImage';

const BlogCard = ({ blog }) => {
  if (!blog) return null;

  return (
    <article
      className="premium-card overflow-hidden p-0 flex flex-col transition-transform duration-300 hover:-translate-y-2"
    >

      {/* Cover image with fallback */}
      <BlogImage
        src={blog.image}
        alt={blog.title}
        className="h-60 w-full object-cover shrink-0"
        gradient={blog.gradient ?? 'from-violet-500 to-pink-500'}
      />

      <div className="flex flex-col flex-1 p-6">
        {/* Category badge */}
        <span className="w-fit rounded-full bg-violet-500/10 px-3 py-1 text-xs font-semibold capitalize text-violet-600 dark:text-violet-400">
          {blog.category}
        </span>

        {/* Title */}
        <h3 className="mt-4 text-xl font-bold text-[var(--color-text)] leading-snug line-clamp-2">
          {blog.title}
        </h3>

        {/* Excerpt */}
        <p className="mt-3 text-sm text-[var(--color-muted)] leading-relaxed line-clamp-3 flex-1">
          {blog.excerpt}
        </p>

        {/* Meta */}
        <div className="mt-5 flex items-center gap-5 text-xs text-[var(--color-muted)]">
          <span className="flex items-center gap-1.5">
            <Calendar size={13} aria-hidden="true" />
            {blog.date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={13} aria-hidden="true" />
            {blog.readTime}
          </span>
        </div>

        <button className="mt-5 self-start text-sm font-semibold text-violet-600 dark:text-violet-400 hover:text-violet-700 transition-colors duration-200">
          Read More →

        </button>
      </div>
    </article>

  );
};

export default BlogCard;
