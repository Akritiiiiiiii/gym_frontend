import Button from '../../components/ui/Button';

export default function NotFoundPage() {
  return (
    <section className="py-section lg:py-section-lg">
      <div className="max-w-7xl mx-auto px-gutter-lg">
        <div className="max-w-xl border border-outline rounded-sm bg-surface p-gutter-xl flex flex-col gap-gutter-md">
          <p className="font-label text-label-md uppercase text-on-surface-variant">
            404 · Page Not Found
          </p>
          <h1 className="font-headline text-display-md-mobile md:text-display-md text-on-surface">
            This page does not exist.
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            The link you followed may be outdated or the route is unavailable. Return to the main club page or explore memberships.
          </p>
          <div className="flex flex-wrap gap-gutter-md pt-gutter-sm">
            <Button to="/" variant="primary">
              Back to Home
            </Button>
            <Button to="/membership" variant="secondary">
              View Memberships
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
