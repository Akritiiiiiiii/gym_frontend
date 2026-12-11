import Button from '../../components/ui/Button';
import { STITCH_IMAGES } from '../../data/publicContent';

const standards = [
  {
    eyebrow: 'Standard 01',
    title: 'Focused Training Environment',
    description:
      'Dedicated strength and conditioning spaces designed around uninterrupted, deliberate training without visual clutter.',
  },
  {
    eyebrow: 'Standard 02',
    title: 'Coaching & Guidance',
    description:
      'Structured workout programs and diet schedules assigned directly by coaches to support long-term consistency.',
  },
  {
    eyebrow: 'Standard 03',
    title: 'Integrated Member Portal',
    description:
      'Your membership status, workout plans, nutrition schedules, attendance calendar, and renewals live in one place.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Intro & Philosophy */}
      <section className="py-section lg:py-section-lg border-b border-outline bg-surface-container">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <p className="font-label text-label-md uppercase text-on-surface-variant">
              About Akriti&apos;s Gym
            </p>
            <h1 className="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
              Built for people who take their training seriously.
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty">
              Strength. Discipline. Transformation. We operate a single-location physical gym where architectural calm meets disciplined strength and conditioning.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Training Approach */}
      <section className="py-section lg:py-section-lg border-b border-outline">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-4">
            <p className="font-label text-label-md uppercase text-on-surface-variant mb-gutter-sm">
              Mission &amp; Approach
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Measured progression, never guesswork.
            </h2>
          </div>

          <div className="lg:col-span-7 lg:col-start-6 grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-lg text-on-surface">
                Structured Programming
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Members follow clear workout and nutrition tracks aligned with strength, weight loss, muscle building, and overall conditioning—accessible anytime in the member portal.
              </p>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-lg text-on-surface">
                Consistent Accountability
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Integrated attendance tracking, trainer assignments, and timely membership reminders keep your training routine steady across every month.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Photography Gallery */}
      <section className="py-section lg:py-section-lg bg-surface-container border-b border-outline">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <p className="font-label text-label-md uppercase text-on-surface-variant">
              The Space
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Facilities &amp; Equipment Gallery
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
            <div className="lg:col-span-12 bg-charcoal rounded-sm border border-outline overflow-hidden">
              <img
                src={STITCH_IMAGES.heroDesktop}
                alt="Main strength floor at Akriti's Gym"
                className="w-full h-64 md:h-96 object-cover"
              />
            </div>
            <div className="lg:col-span-6 bg-charcoal rounded-sm border border-outline overflow-hidden">
              <img
                src={STITCH_IMAGES.facilityStrength}
                alt="Strength training zone with barbells and benches"
                loading="lazy"
                className="w-full h-64 md:h-72 object-cover"
              />
            </div>
            <div className="lg:col-span-6 bg-charcoal rounded-sm border border-outline overflow-hidden">
              <img
                src={STITCH_IMAGES.facilityConditioning}
                alt="Conditioning studio with turf and rowers"
                loading="lazy"
                className="w-full h-64 md:h-72 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Akriti's Gym */}
      <section className="py-section lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Why choose Akriti&apos;s Gym
            </h2>
            <Button to="/membership" variant="primary">
              Explore Memberships
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
            {standards.map((item) => (
              <article
                key={item.eyebrow}
                className="border border-outline rounded-sm p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-sm bg-surface"
              >
                <p className="font-label text-label-md uppercase text-on-surface-variant">
                  {item.eyebrow}
                </p>
                <h3 className="font-title text-title-lg text-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
