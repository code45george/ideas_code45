import { Outlet, Link } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../state/hooks';
import { toggleTheme } from '../state/slices/themeSlice';

export function Layout() {
  const theme = useAppSelector(s => s.theme.mode);
  const dispatch = useAppDispatch();

  return (
    <div className={theme === 'dark' ? 'dark min-h-screen' : 'min-h-screen'}>
      <div className="bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 min-h-screen flex flex-col">
        <header className="border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-4 h-14">
          <nav className="flex gap-4 text-sm">
            <Link to="/" className="hover:underline">Home</Link>
            <Link to="/login" className="hover:underline">Login</Link>
            <Link to="/app" className="hover:underline">Dashboard</Link>
          </nav>
          <button
            onClick={() => dispatch(toggleTheme())}
            className="px-2 py-1 rounded border text-xs"
          >Toggle {theme === 'dark' ? 'Light' : 'Dark'}</button>
        </header>
        <main className="flex-1 p-4"><Outlet /></main>
      </div>
    </div>
  );
}
