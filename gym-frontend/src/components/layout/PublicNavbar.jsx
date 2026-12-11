import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/membership', label: 'Membership' },
  { to: '/trainers', label: 'Trainers' },
  { to: '/workout', label: 'Workout' },
  { to: '/contact', label: 'Contact' },
];

export default function PublicNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline">
      <div className="max-w-7xl mx-auto px-gutter-lg h-16 lg:h-20 flex items-center justify-between gap-gutter-md lg:gap-gutter-lg">
        <Link
          to="/"
          onClick={closeMenu}
          className="font-headline text-title-lg tracking-tight text-on-surface whitespace-nowrap"
        >
          AKRITI&apos;S GYM
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-xl">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `font-label text-label-lg py-1 transition-colors duration-state-change whitespace-nowrap ${
                  isActive
                    ? 'text-on-surface border-b border-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-gutter-md">
          <Link
            to="/login"
            className="font-label text-label-lg text-on-surface px-gutter-md py-gutter-sm hover:bg-surface-container rounded-sm transition-colors duration-state-change whitespace-nowrap"
          >
            Login
          </Link>
          <Link
            to="/membership"
            className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm bg-primary text-on-primary rounded-sm border border-primary hover:bg-charcoal transition-colors duration-state-change font-label text-label-lg whitespace-nowrap"
          >
            Join Now
          </Link>
        </div>

        <div className="flex lg:hidden items-center gap-gutter-sm">
          <Link
            to="/membership"
            onClick={closeMenu}
            className="inline-flex items-center justify-center px-gutter-md py-gutter-xs bg-primary text-on-primary rounded-sm font-label text-label-md whitespace-nowrap"
          >
            Join Now
          </Link>
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 bg-surface text-on-surface border border-outline rounded-sm hover:bg-surface-container transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-outline bg-surface px-gutter-lg py-gutter-md flex flex-col gap-gutter-sm"
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={closeMenu}
              className={({ isActive }) =>
                `font-label text-label-lg py-gutter-xs transition-colors duration-state-change ${
                  isActive ? 'text-on-surface font-semibold' : 'text-on-surface-variant'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-gutter-sm border-t border-outline flex items-center gap-gutter-md">
            <Link
              to="/login"
              onClick={closeMenu}
              className="font-label text-label-lg text-on-surface py-gutter-xs"
            >
              Member Login
            </Link>
            <Link
              to="/register"
              onClick={closeMenu}
              className="font-label text-label-lg text-on-surface-variant hover:text-on-surface py-gutter-xs"
            >
              Register
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
