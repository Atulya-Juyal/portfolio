import { AnimatePresence, motion } from 'framer-motion';
import { type ReactNode } from 'react';
import { DRAWERS, type DrawerId } from '../data/catalog';

interface IndexCardStackProps {
  activeDrawer: DrawerId;
  children: ReactNode;
}

export function IndexCardStack({ activeDrawer, children }: IndexCardStackProps) {
  const drawer = DRAWERS.find((d) => d.id === activeDrawer) ?? DRAWERS[0];

  return (
    <section
      className="card-stage"
      id={`panel-${activeDrawer}`}
      role="tabpanel"
      aria-labelledby={`tab-${activeDrawer}`}
    >
      <motion.div
        className="stack-card-back"
        aria-hidden="true"
        animate={{ rotate: activeDrawer === 'myrag' ? 2.4 : activeDrawer === 'mypr' ? 1.5 : 1.9 }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
      />
      <motion.div
        className="stack-card-mid"
        aria-hidden="true"
        animate={{ rotate: activeDrawer === 'mypr' ? -1.8 : activeDrawer === 'negd' ? -0.7 : -1.1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
      />

      {/* Simultaneous overlap: incoming card deals directly over the departing card (zero blank frame) */}
      <AnimatePresence initial={false} mode="sync">
        <motion.article
          key={drawer.id}
          className="linen-card linen-surface"
          initial={{ y: 26, x: -10, rotate: -1.1, opacity: 1, zIndex: 4 }}
          animate={{ y: 0, x: 0, rotate: 0, opacity: 1, zIndex: 3 }}
          exit={{ y: 12, x: 8, rotate: 1.3, opacity: 0, zIndex: 1, transition: { duration: 0.22, ease: 'easeOut' } }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.article>
      </AnimatePresence>
    </section>
  );
}
