export default function Card({ children, className = '' }) {
  return (
    <div
      className={`bg-surface border border-outline rounded-sm p-gutter-lg ${className}`}
    >
      {children}
    </div>
  );
}
