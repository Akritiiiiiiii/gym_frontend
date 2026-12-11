import { NavLink } from 'react-router-dom';

export default function PortalSidebar({ title, badge, items, dark = false }) {
  return (
    <aside
      className={`hidden lg:flex w-64 min-h-screen flex-col justify-between shrink-0 border-r ${
        dark
          ? 'bg-black text-white border-charcoal'
          : 'bg-surface text-on-surface border-outline'
      }`}
    >
      <div className="flex flex-col">
        <div
          className={`h-20 px-gutter-lg border-b flex items-center justify-between ${
            dark ? 'border-charcoal' : 'border-outline'
          }`}
        >
          <span className="font-headline text-title-lg">{title}</span>
          {badge && (
            <span className="font-label text-label-md uppercase text-off-white">
              {badge}
            </span>
          )}
        </div>
        <nav aria-label="Portal navigation" className="p-gutter-md flex flex-col gap-gutter-xs">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => {
                if (dark) {
                  return `flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg transition-colors duration-state-change ${
                    isActive
                      ? 'bg-white text-black'
                      : 'text-off-white hover:bg-charcoal'
                  }`;
                }
                return `flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg transition-colors duration-state-change ${
                  isActive
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                }`;
              }}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
}
