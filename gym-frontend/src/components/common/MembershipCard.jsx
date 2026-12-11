import Button from '../ui/Button';
import { formatINRFromPaise } from '../../utils/formatters';

export default function MembershipCard({
  plan,
  compact = false,
  ctaTo = '/register',
}) {
  const isFeatured = Boolean(plan.featured);

  return (
    <article
      className={`border rounded-sm p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full ${
        isFeatured
          ? 'bg-black text-white border-black'
          : 'bg-surface text-on-surface border-outline'
      }`}
    >
      <div className="flex flex-col gap-gutter-md">
        <header className="flex flex-col gap-gutter-xs">
          <p
            className={`font-label text-label-md uppercase ${
              isFeatured ? 'text-off-white' : 'text-on-surface-variant'
            }`}
          >
            {plan.name}
          </p>
          <p
            className={`font-headline ${
              compact ? 'text-headline-lg' : 'text-headline-lg md:text-display-md'
            } tabular-nums ${isFeatured ? 'text-white' : 'text-on-surface'}`}
          >
            {formatINRFromPaise(plan.priceInPaise)}
          </p>
          <p
            className={`font-body text-body-sm md:text-body-md ${
              isFeatured ? 'text-off-white' : 'text-on-surface-variant'
            }`}
          >
            {plan.durationLabel}
          </p>
        </header>

        <ul
          className={`flex flex-col gap-gutter-sm pt-gutter-md border-t font-body text-body-md ${
            isFeatured
              ? 'border-charcoal text-off-white'
              : 'border-outline text-on-surface-variant'
          }`}
        >
          {plan.benefits.map((benefit) => (
            <li key={benefit}>{benefit}</li>
          ))}
        </ul>
      </div>

      <footer className="pt-gutter-sm">
        <Button
          to={`${ctaTo}?plan=${encodeURIComponent(plan.id)}`}
          variant={isFeatured ? 'inverse' : 'secondary'}
          className="w-full py-gutter-md"
        >
          Join Now
        </Button>
      </footer>
    </article>
  );
}
