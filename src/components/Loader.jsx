import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="loader-container"
        >
          <div className="relative flex items-center justify-center mb-8">
            <div className="loader-ring" />
            <div className="absolute loader-ring-inner" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center"
          >
            <h2 className="text-xl font-bold gradient-text mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>M. Thanusikan</h2>
            <p className="text-sm text-slate-500">Loading Portfolio...</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
