import { motion } from 'framer-motion';

export const MovieCardSkeleton = () => (
  <div className="animate-pulse">
    <div className="bg-gray-700 h-96 rounded-lg"></div>
    <div className="mt-3 space-y-2">
      <div className="bg-gray-700 h-6 rounded w-3/4"></div>
      <div className="bg-gray-700 h-4 rounded w-1/2"></div>
    </div>
  </div>
);

export const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full"
    />
  </div>
);
