import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const UNSPLASH_FALLBACK =
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80';

const ProjectModal = ({ project, onClose }) => {

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/70 p-0 sm:p-6"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.92, y: 40 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.92, y: 40 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="relative w-full sm:max-w-3xl max-h-[92dvh] overflow-y-auto rounded-t-[28px] sm:rounded-3xl bg-[var(--color-bg)] p-5 sm:p-8"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full glass text-[var(--color-muted)] hover:text-violet-600 transition-colors"
            >
              <X size={16} aria-hidden="true" />
            </button>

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

              className="mb-5 w-full rounded-xl sm:rounded-2xl object-cover aspect-video"
            />

            <h2 className="text-xl sm:text-3xl font-bold pr-8">
              {project.title}
            </h2>

            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[var(--color-muted)] leading-relaxed">
              {project.description}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
