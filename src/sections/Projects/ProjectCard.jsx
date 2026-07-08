import { motion } from 'framer-motion';
import { GitBranch, ExternalLink } from 'lucide-react';
import Tilt from 'react-parallax-tilt';
import TechBadge from './TechBadge';

const UNSPLASH_FALLBACK =
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80';

const ProjectCard = ({ project, openModal }) => {

  if (!project) return null;

  return (
    <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} glareEnable={false}>
      <motion.div
        whileHover={{ y: -10 }}
        className="premium-card group overflow-hidden p-0 cursor-pointer"
      >
        {/* Image */}
        <div className="relative overflow-hidden">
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

            className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Hover overlay */}
          <div className="absolute inset-0 flex items-center justify-center gap-4 bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} on GitHub`}
                onClick={(e) => e.stopPropagation()}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm hover:bg-white/30 transition-colors"
              >
                <GitBranch size={18} aria-hidden="true" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} live demo`}
                onClick={(e) => e.stopPropagation()}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm hover:bg-white/30 transition-colors"
              >
                <ExternalLink size={18} aria-hidden="true" />
              </a>
            )}
          </div>

          {/* Category badge */}
          <span className="absolute left-4 top-4 rounded-full bg-violet-600/90 px-3 py-1 text-xs font-medium capitalize text-white backdrop-blur-sm">
            {project.category}
          </span>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-[var(--color-text)]">{project.title}</h3>
          <p className="mt-2 text-sm text-[var(--color-muted)] line-clamp-2">{project.description}</p>

          {/* Tags */}
          {(project.tags ?? project.technologies ?? []).length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {(project.tags ?? project.technologies).map((tech) => (
                <TechBadge key={tech} technology={tech} />
              ))}
            </div>
          )}

          <button
            onClick={() => openModal?.(project)}
            className="mt-5 text-sm font-semibold text-violet-600 dark:text-violet-400 hover:text-violet-700 transition-colors"
          >
            View Case Study →
          </button>
        </div>
      </motion.div>
    </Tilt>
  );
};

export default ProjectCard;
