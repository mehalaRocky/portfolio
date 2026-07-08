const UNSPLASH_FALLBACK =
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80';

const FeaturedProject = ({ project }) => {

  if (!project) return null;

  return (
    <div className="mb-12 sm:mb-16 lg:mb-20 overflow-hidden rounded-[28px] sm:rounded-[40px] bg-gradient-to-r from-violet-600 to-pink-500 text-white">
      <div className="grid gap-6 sm:gap-8 lg:gap-10 p-5 sm:p-8 lg:p-10 lg:grid-cols-2 items-center">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          onError={(e) => {
            // Prevent broken-image UI by swapping to a known-good fallback
            e.currentTarget.onerror = null;
            // eslint-disable-next-line no-param-reassign
            e.currentTarget.src =
              'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80';
          }}

          className="w-full rounded-2xl sm:rounded-3xl object-cover aspect-video lg:aspect-auto"
        />

        <div>
          <span className="text-sm font-medium text-white/80">
            Featured Project
          </span>

          <h2 className="mt-3 sm:mt-4 text-2xl sm:text-3xl lg:text-5xl font-bold leading-tight">
            {project.title}
          </h2>

          <p className="mt-3 sm:mt-6 text-sm sm:text-base text-white/90 leading-relaxed">
            {project.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProject;
