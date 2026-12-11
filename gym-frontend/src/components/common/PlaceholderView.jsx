import Card from '../ui/Card';

export default function PlaceholderView({
  eyebrow,
  title,
  description,
  routePath,
  stitchRef,
}) {
  return (
    <section className="py-gutter-xl">
      <Card className="max-w-3xl flex flex-col gap-gutter-md">
        <p className="font-label text-label-md uppercase text-on-surface-variant">
          {eyebrow}
        </p>
        <h1 className="font-headline text-headline-lg text-on-surface">
          {title}
        </h1>
        <p className="font-body text-body-md text-on-surface-variant">
          {description}
        </p>
        <div className="pt-gutter-md border-t border-outline flex flex-wrap gap-gutter-lg text-body-sm text-on-surface-variant">
          <span>
            Route: <code className="font-mono text-on-surface">{routePath}</code>
          </span>
          {stitchRef && (
            <span>
              Stitch Reference:{' '}
              <code className="font-mono text-on-surface">{stitchRef}</code>
            </span>
          )}
        </div>
      </Card>
    </section>
  );
}
