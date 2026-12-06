import { useEffect, useState } from 'react';
import { Link, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { dueConcepts, toDay } from './lib/review';
import { useStore } from './state/store';
import Exercise from './pages/Exercise';
import Exercises from './pages/Exercises';
import Glossary from './pages/Glossary';
import Home from './pages/Home';
import Learn from './pages/Learn';
import Lesson from './pages/Lesson';
import Placement from './pages/Placement';
import Project from './pages/Project';
import Projects from './pages/Projects';
import Resources from './pages/Resources';
import Results from './pages/Results';
import Review from './pages/Review';
import Settings from './pages/Settings';

const THEME_KEY = 'bench-to-code:theme';

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
    } catch {
      // Theme just won't persist.
    }
  }, [dark]);
  return (
    <button
      type="button"
      onClick={() => setDark((d) => !d)}
      className="btn btn-secondary px-3 py-1.5"
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {dark ? 'Light' : 'Dark'}
    </button>
  );
}

const navClass = ({ isActive }: { isActive: boolean }) =>
  `shrink-0 whitespace-nowrap rounded-md px-2 py-1.5 text-[13px] font-medium sm:px-2.5 sm:text-sm ${
    isActive
      ? 'bg-slate-200 text-slate-900 dark:bg-slate-800 dark:text-white'
      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
  }`;

export default function App() {
  const { state } = useStore();
  const dueCount = dueConcepts(state.mastery, toDay(new Date())).length;
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-x-2 gap-y-1 px-4 py-2.5">
          <Link to="/" className="mr-auto whitespace-nowrap text-base font-semibold tracking-tight">
            Bench to Code
          </Link>
          <nav className="order-last -mx-1 flex w-full items-center gap-0.5 overflow-x-auto sm:order-none sm:mx-0 sm:w-auto sm:gap-1" aria-label="Main">
            <NavLink to="/" end className={navClass}>
              Home
            </NavLink>
            <NavLink to="/learn" className={navClass}>
              Learn
            </NavLink>
            <NavLink to="/review" className={navClass}>
              Review
              {dueCount > 0 && (
                <span className="ml-1.5 rounded-full bg-teal-700 px-1.5 py-0.5 text-xs font-semibold text-white dark:bg-teal-400 dark:text-slate-950">
                  {dueCount}
                </span>
              )}
            </NavLink>
            <NavLink to="/code" className={navClass}>
              Code
            </NavLink>
            <NavLink to="/projects" className={navClass}>
              Projects
            </NavLink>
            <NavLink to="/glossary" className={navClass}>
              Glossary
            </NavLink>
          </nav>
          <ThemeToggle />
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-6 sm:py-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/placement" element={<Placement />} />
          <Route path="/results" element={<Results />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/lesson/:id" element={<Lesson />} />
          <Route path="/review" element={<Review />} />
          <Route path="/code" element={<Exercises />} />
          <Route path="/code/:id" element={<Exercise />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<Project />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/glossary" element={<Glossary />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="mx-auto flex max-w-3xl flex-wrap gap-x-5 gap-y-1 px-4 pb-10 text-sm">
        <Link to="/resources" className="muted hover:underline">
          Where to go next
        </Link>
        <Link to="/settings" className="muted hover:underline">
          Settings and backup
        </Link>
        <Link to="/results" className="muted hover:underline">
          Placement results
        </Link>
      </footer>
    </div>
  );
}
