import { Link, Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-surface-container text-on-surface">
      <header className="h-20 bg-surface border-b border-outline px-gutter-lg flex items-center justify-between">
        <Link to="/" className="font-headline text-title-lg text-on-surface">
          AKRITI&apos;S GYM
        </Link>
        <Link
          to="/"
          className="font-label text-label-lg text-on-surface-variant hover:text-on-surface"
        >
          Back to Website
        </Link>
      </header>
      <main className="flex-1 flex items-center justify-center p-gutter-lg">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
