import { useCallback, useEffect, useState } from 'react';
import { Download, Github, Linkedin } from 'lucide-react';
import { DRAWERS, PROFILE, type DrawerId } from './data/catalog';
import { DrawerCabinet } from './components/DrawerCabinet';
import { IndexCardStack } from './components/IndexCardStack';
import { OverviewCard } from './components/cards/OverviewCard';
import { CredentialsCard } from './components/cards/CredentialsCard';
import { MyRagCard } from './components/cards/MyRagCard';
import { MyPrCard } from './components/cards/MyPrCard';
import { NegdCard } from './components/cards/NegdCard';
import { ResumeCard } from './components/cards/ResumeCard';

export default function App() {
  const [activeDrawer, setActiveDrawer] = useState<DrawerId>('overview');
  const [copied, setCopied] = useState<boolean>(false);

  // Keyboard navigation: 1-6 jump drawers, ArrowUp/Down cycle
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if (inInput) return;

      const num = Number(e.key);
      if (num >= 1 && num <= DRAWERS.length && !e.metaKey && !e.ctrlKey && !e.altKey) {
        setActiveDrawer(DRAWERS[num - 1].id);
        return;
      }

      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const focusedInTabs = target?.closest('[role="tablist"]');
        if (!focusedInTabs) return;
        e.preventDefault();
        const idx = DRAWERS.findIndex((d) => d.id === activeDrawer);
        const nextIdx =
          e.key === 'ArrowDown'
            ? (idx + 1) % DRAWERS.length
            : (idx - 1 + DRAWERS.length) % DRAWERS.length;
        const nextDrawer = DRAWERS[nextIdx];
        setActiveDrawer(nextDrawer.id);
        document.getElementById(`tab-${nextDrawer.id}`)?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDrawer]);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }, []);

  const renderActiveCard = () => {
    switch (activeDrawer) {
      case 'overview':
        return (
          <OverviewCard
            onSelectDrawer={setActiveDrawer}
            onCopyEmail={handleCopyEmail}
            copied={copied}
          />
        );
      case 'credentials':
        return <CredentialsCard />;
      case 'myrag':
        return <MyRagCard />;
      case 'mypr':
        return <MyPrCard />;
      case 'negd':
        return <NegdCard />;
      case 'resume':
        return <ResumeCard onCopyEmail={handleCopyEmail} copied={copied} />;
    }
  };

  return (
    <div className="room-shell">
      <header className="room-header">
        <nav className="room-nav" aria-label="Primary links">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="room-nav-link"
          >
            <Github size={14} aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="room-nav-link hide-sm"
          >
            <Linkedin size={14} aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            className="room-resume-btn"
          >
            <Download size={13} aria-hidden="true" />
            <span>RESUME PDF</span>
          </a>
        </nav>
      </header>

      <main className="catalog-main">
        <div className="catalog-stage">
          <DrawerCabinet activeDrawer={activeDrawer} onSelectDrawer={setActiveDrawer} />
          <IndexCardStack activeDrawer={activeDrawer}>{renderActiveCard()}</IndexCardStack>
        </div>
      </main>
    </div>
  );
}
