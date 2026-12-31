import { motion } from 'framer-motion';
import { DRAWERS, type DrawerId } from '../data/catalog';

interface DrawerCabinetProps {
  activeDrawer: DrawerId;
  onSelectDrawer: (id: DrawerId) => void;
}

function BrassCupPull() {
  return (
    <svg
      className="cup-pull-svg"
      viewBox="0 0 88 30"
      width="82"
      height="28"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="brassBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5da90" />
          <stop offset="32%" stopColor="#d4ab55" />
          <stop offset="72%" stopColor="#8d6522" />
          <stop offset="100%" stopColor="#4c350f" />
        </linearGradient>
        <radialGradient id="cupShadow" cx="50%" cy="28%" r="65%">
          <stop offset="0%" stopColor="#0f0904" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#2a1a0d" stopOpacity="0.35" />
        </radialGradient>
        <radialGradient id="screwGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fff3c9" />
          <stop offset="100%" stopColor="#5c4014" />
        </radialGradient>
      </defs>
      {/* Backplate flange */}
      <path
        d="M6 12 C6 7, 10 5, 16 5 L72 5 C78 5, 82 7, 82 12 L84 19 C84 22, 81 24, 76 24 L12 24 C7 24, 4 22, 4 19 Z"
        fill="url(#brassBody)"
        stroke="#36230a"
        strokeWidth="1.2"
      />
      {/* Dark recessed finger pocket */}
      <path
        d="M21 15 C24 23, 64 23, 67 15 C64 27, 24 27, 21 15 Z"
        fill="url(#cupShadow)"
      />
      {/* Molded domed cup lip */}
      <path
        d="M19 8 C19 6, 23 5, 29 5 L59 5 C65 5, 69 6, 69 8 L70 15 C66 19.5, 22 19.5, 18 15 Z"
        fill="url(#brassBody)"
        stroke="#4f3611"
        strokeWidth="0.8"
      />
      {/* Specular rim highlight */}
      <path
        d="M23 9.5 C32 8, 56 8, 65 9.5"
        fill="none"
        stroke="#fff3cb"
        strokeOpacity="0.72"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Mounting screws */}
      <circle cx="12" cy="14.5" r="2.6" fill="url(#screwGrad)" stroke="#3c280b" strokeWidth="0.7" />
      <line x1="10.4" y1="13.5" x2="13.6" y2="15.5" stroke="#4a310d" strokeWidth="0.8" />
      <circle cx="76" cy="14.5" r="2.6" fill="url(#screwGrad)" stroke="#3c280b" strokeWidth="0.7" />
      <line x1="74.4" y1="15.5" x2="77.6" y2="13.5" stroke="#4a310d" strokeWidth="0.8" />
    </svg>
  );
}

export function DrawerCabinet({ activeDrawer, onSelectDrawer }: DrawerCabinetProps) {
  return (
    <aside className="cabinet" aria-label="Portfolio card catalog drawers">
      <div className="cabinet-crown" aria-hidden="true" />
      <div className="cabinet-head">
        <span>ARCHIVE · ATULYA JUYAL</span>
      </div>

      <div className="drawer-bay" role="tablist" aria-label="Catalog sections" aria-orientation="vertical">
        {DRAWERS.map((drawer) => {
          const isOpen = activeDrawer === drawer.id;

          return (
            <div key={drawer.id} className={`drawer-slot${isOpen ? ' is-open-slot' : ''}`}>
              <div className="drawer-cavity" aria-hidden="true" />
              <motion.button
                type="button"
                role="tab"
                id={`tab-${drawer.id}`}
                aria-selected={isOpen}
                aria-controls={`panel-${drawer.id}`}
                className={`drawer-btn${isOpen ? ' is-open' : ''}`}
                onClick={() => onSelectDrawer(drawer.id)}
                animate={{
                  x: isOpen ? 16 : 0,
                  y: isOpen ? -2 : 0,
                }}
                whileHover={{ x: isOpen ? 18 : 5 }}
                whileTap={{ x: isOpen ? 12 : 2, scale: 0.992 }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              >
                <span className="brass-holder">
                  <span className="holder-rivet tl" aria-hidden="true" />
                  <span className="holder-rivet tr" aria-hidden="true" />
                  <span className="holder-rivet bl" aria-hidden="true" />
                  <span className="holder-rivet br" aria-hidden="true" />
                  <span className="paper-slip">
                    <span className="paper-slip-text">{drawer.label}</span>
                  </span>
                </span>
                <span className="drawer-pull-wrap" aria-hidden="true">
                  <BrassCupPull />
                  <span className="drawer-pull-hint">{isOpen ? 'OPEN' : 'PULL'}</span>
                </span>
              </motion.button>
            </div>
          );
        })}
      </div>

      <div className="cabinet-plinth" aria-hidden="true">
        <span>↑ / ↓ cycle drawers</span>
        <span>Press 1–6</span>
      </div>
    </aside>
  );
}
