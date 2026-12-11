import { Link } from 'react-router-dom';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  actionLabel,
  actionTo,
  as = 'h2',
  titleClassName = '',
}) {
  const HeadingTag = as;

  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
      <div className="flex flex-col gap-gutter-sm max-w-2xl">
        {eyebrow && (
          <p className="font-label text-label-md uppercase text-on-surface-variant">
            {eyebrow}
          </p>
        )}
        <HeadingTag
          className={`font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance ${titleClassName}`}
        >
          {title}
        </HeadingTag>
        {description && (
          <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty">
            {description}
          </p>
        )}
      </div>

      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="font-label text-label-lg text-on-surface underline underline-offset-4 hover:text-on-surface-variant whitespace-nowrap w-fit"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
