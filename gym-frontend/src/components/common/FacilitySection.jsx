import SectionHeading from './SectionHeading';
import { FACILITIES } from '../../data/publicContent';

export default function FacilitySection({ showWalkthroughLink = true }) {
  return (
    <section
      id="facilities"
      className="py-section lg:py-section-lg bg-surface-container border-b border-outline"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <SectionHeading
          eyebrow="Facilities & Equipment"
          title="Purpose-built zones for every discipline."
          actionLabel={showWalkthroughLink ? 'Schedule a floor walkthrough' : undefined}
          actionTo={showWalkthroughLink ? '/contact' : undefined}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
          {FACILITIES.map((zone) => (
            <article
              key={zone.id}
              className="bg-surface border border-outline rounded-sm flex flex-col h-full"
            >
              <div className="w-full h-56 md:h-72 bg-charcoal overflow-hidden">
                <img
                  src={zone.imageUrl}
                  alt={zone.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-sm flex-1">
                <p className="font-label text-label-md uppercase text-on-surface-variant">
                  {zone.eyebrow}
                </p>
                <h3 className="font-headline text-headline-md text-on-surface">
                  {zone.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {zone.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
