import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full border border-[#d89b5b]/35 bg-[#121217]/95 px-4 py-2.5 text-xs font-medium tracking-wide text-[#f4f0e8] shadow-[0_18px_50px_rgba(0,0,0,0.6)] backdrop-blur-md"
        >
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#d89b5b]/20 text-[#d89b5b]">
            <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
          </span>
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
