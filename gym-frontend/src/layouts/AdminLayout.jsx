import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import PortalSidebar from '../components/layout/PortalSidebar';
import Button from '../components/ui/Button';
import { useAuth } from '../hooks/useAuth';

const adminNavItems = [
  { to: '/admin', label: 'Overview', icon: 'analytics', end: true },
  { to: '/admin/members', label: 'Members', icon: 'group' },
  { to: '/admin/plans', label: 'Membership Plans', icon: 'card_membership' },
  { to: '/admin/trainers', label: 'Trainers', icon: 'sports' },
  { to: '/admin/workouts', label: 'Workouts', icon: 'fitness_center' },
  { to: '/admin/nutrition', label: 'Nutrition', icon: 'restaurant' },
  { to: '/admin/attendance', label: 'Attendance', icon: 'fact_check' },
  { to: '/admin/payments', label: 'Payments', icon: 'payments' },
  { to: '/admin/coupons', label: 'Coupons', icon: 'sell' },
  { to: '/admin/referrals', label: 'Referrals', icon: 'share' },
  { to: '/admin/settings', label: 'Settings', icon: 'settings' },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface-container text-on-surface">
      <PortalSidebar
        title="AKRITI'S GYM"
        badge="Admin"
        items={adminNavItems}
        dark
      />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="min-h-20 py-gutter-md bg-surface border-b border-outline px-gutter-lg lg:px-gutter-xl flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle admin navigation"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden border border-outline rounded-sm p-gutter-xs text-on-surface"
            >
              <span className="material-symbols-outlined">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
            <div>
              <p className="font-label text-label-md uppercase text-on-surface-variant">
                Operations
              </p>
              <h2 className="font-headline text-headline-md text-on-surface">
                Admin Console
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-gutter-md">
            <div className="hidden sm:block text-right">
              <p className="font-body text-body-sm font-medium text-on-surface leading-tight">
                {user?.name || 'Administrator'}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant leading-tight">
                {user?.email || ''}
              </p>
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
            aria-label="Mobile admin navigation"
            className="lg:hidden bg-black text-white border-b border-charcoal p-gutter-md flex flex-col gap-gutter-xs"
          >
            {adminNavItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg ${
                    isActive
                      ? 'bg-white text-black'
                      : 'text-off-white hover:bg-charcoal'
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

        <main className="p-gutter-lg lg:p-gutter-xl max-w-7xl w-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
