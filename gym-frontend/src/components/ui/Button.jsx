import { Link } from 'react-router-dom';

const variantClasses = {
  primary:
    'bg-primary text-on-primary border border-primary hover:bg-charcoal',
  secondary:
    'bg-surface text-on-surface border border-outline-strong hover:bg-surface-container',
  inverse:
    'bg-white text-black border border-white hover:bg-off-white',
  'inverse-outline':
    'bg-transparent text-white border border-white hover:bg-charcoal',
  ghost:
    'bg-transparent text-on-surface border border-transparent hover:bg-surface-container',
};

export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  to,
  className = '',
  ...props
}) {
  const baseClass = `inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-sm font-label text-label-lg transition-colors duration-state-change whitespace-nowrap ${
    variantClasses[variant] || variantClasses.primary
  } ${className}`;

  if (to) {
    return (
      <Link to={to} className={baseClass} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={baseClass} {...props}>
      {children}
    </button>
  );
}
