import { lazy, Suspense, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ResumeModal } from './components/common/ResumeModal';
import { DeveloperTerminalModal } from './components/common/DeveloperTerminalModal';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import { Home } from './pages/Home';

const ProjectDetails = lazy(() =>
  import('./pages/ProjectDetails').then((m) => ({ default: m.ProjectDetails })),
);
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));

const SECTION_IDS = [
  'home',
  'about',
  'experience',
  'skills',
  'projects',
  'research',
  'education',
  'certifications',
  'github',
  'contact',
];

export default function App() {
  const { theme, setTheme } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-200">
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onThemeChange={setTheme}
        onOpenResume={() => setResumeOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <main id="main-content" className="flex-1">
        <Suspense
          fallback={
            <div className="flex min-h-[60vh] items-center justify-center font-mono text-xs text-[var(--text-secondary)]">
              Loading view...
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home onOpenResume={() => setResumeOpen(true)} />} />
            <Route path="/projects/:slug" element={<ProjectDetails />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      <DeveloperTerminalModal isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </div>
  );
}
