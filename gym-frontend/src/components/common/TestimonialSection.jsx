import { SAMPLE_TESTIMONIALS } from '../../data/publicContent';

export default function TestimonialSection() {
  return (
    <section className="py-section lg:py-section-lg border-b border-outline">
      <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs max-w-xl">
          <p className="font-label text-label-md uppercase text-on-surface-variant">
            Member Stories (Sample Placeholders)
          </p>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Built on consistency.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          {SAMPLE_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between gap-gutter-md p-gutter-lg md:p-gutter-xl border border-outline rounded-sm bg-surface"
            >
              <p className="font-headline text-headline-md text-on-surface text-pretty">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="font-body text-body-sm text-on-surface-variant">
                — {item.author}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
