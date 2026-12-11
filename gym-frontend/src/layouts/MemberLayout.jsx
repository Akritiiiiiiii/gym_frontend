import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import PortalSidebar from '../components/layout/PortalSidebar';
import Button from '../components/ui/Button';
import { useAuth } from '../hooks/useAuth';

const memberNavItems = [
  { to: '/dashboard', label: 'Overview', icon: 'dashboard', end: true },
  { to: '/dashboard/membership', label: 'Membership', icon: 'card_membership' },
  { to: '/dashboard/workouts', label: 'Workout Plans', icon: 'fitness_center' },
  { to: '/dashboard/nutrition', label: 'Nutrition', icon: 'restaurant' },
  { to: '/dashboard/attendance', label: 'Attendance', icon: 'calendar_today' },
  { to: '/dashboard/notifications', label: 'Notifications', icon: 'notifications' },
  { to: '/dashboard/profile', label: 'Profile', icon: 'settings' },
];

export default function MemberLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  const initials = (user?.name || 'M')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface-container text-on-surface">
      <PortalSidebar title="AKRITI'S GYM" items={memberNavItems} />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="min-h-20 py-gutter-md bg-surface border-b border-outline px-gutter-lg lg:px-gutter-xl flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle member navigation"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden border border-outline rounded-sm p-gutter-xs text-on-surface"
            >
              <span className="material-symbols-outlined">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
            <div>
              <p className="font-label text-label-md uppercase text-on-surface-variant">
                Member Portal
              </p>
              <h2 className="font-headline text-headline-md text-on-surface">
                Akriti&apos;s Gym
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-gutter-md">
            <div className="hidden sm:flex items-center gap-gutter-sm">
              <div className="w-9 h-9 rounded-sm bg-black text-white flex items-center justify-center font-label text-label-md">
                {initials}
              </div>
              <div className="text-right">
                <p className="font-body text-body-sm font-medium text-on-surface leading-tight">
                  {user?.name || 'Member'}
                </p>
                <p className="font-body text-body-sm text-on-surface-variant leading-tight">
                  {user?.email || ''}
                </p>
              </div>
            </div>
            <Button
              type="button"
              variant="secondary"
              onClick={handleLogout}
              className="px-gutter-md py-gutter-xs"
            >
              Logout
            </Button>
          </div>
        </header>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile member navigation"
            className="lg:hidden bg-surface border-b border-outline p-gutter-md flex flex-col gap-gutter-xs"
          >
            {memberNavItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg ${
                    isActive
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:bg-surface-container'
                  }`
                }
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        )}

        <main className="p-gutter-lg lg:p-gutter-xl max-w-6xl w-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
