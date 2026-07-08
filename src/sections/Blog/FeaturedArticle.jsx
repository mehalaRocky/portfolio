import { Calendar, Clock } from 'lucide-react';
import BlogImage from '../../components/ui/BlogImage/BlogImage';

const FeaturedArticle = ({ article }) => {
  if (!article) return null;

  return (
    <div className="mb-20 overflow-hidden rounded-[40px] bg-gradient-to-r from-violet-600 to-pink-500 text-white">
      <div className="grid items-center gap-10 p-8 sm:p-10 lg:grid-cols-2">

        {/* Cover image */}
        <BlogImage
          src={article.image}
          alt={article.title}
          className="h-72 w-full rounded-3xl object-cover"
          gradient={article.gradient ?? 'from-violet-700 to-pink-600'}
        />

        {/* Content */}
        <div>
          <span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium backdrop-blur-sm">
            ✦ Featured Article
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-snug sm:text-4xl lg:text-5xl">
            {article.title}
          </h2>

          <p className="mt-5 text-white/80 leading-relaxed line-clamp-3">
            {article.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap gap-6 text-sm text-white/70">
            <span className="flex items-center gap-2">
              <Calendar size={15} aria-hidden="true" />
              {article.date}
            </span>
            <span className="flex items-center gap-2">
              <Clock size={15} aria-hidden="true" />
              {article.readTime}
            </span>
          </div>

          <button className="mt-8 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-violet-700 shadow-lg hover:bg-white/90 transition-colors duration-200">
            Read More →
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeaturedArticle;
