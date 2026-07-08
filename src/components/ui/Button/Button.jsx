import { motion } from 'framer-motion';
import { cn } from '../../../utils/cn';

const variantClasses = {
  primary:   'btn-primary',
  secondary: 'btn-secondary',
  ghost:     'px-4 py-2 rounded-full text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-200',
};

const Button = ({
  children,
  variant = 'primary',
  className = '',
  asChild = false,
  ...props
}) => {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={cn(variantClasses[variant], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
