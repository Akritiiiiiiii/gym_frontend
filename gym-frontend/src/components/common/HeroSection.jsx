import Button from '../ui/Button';
import { STITCH_IMAGES } from '../../data/publicContent';

export default function HeroSection() {
  return (
    <section className="relative bg-black text-white min-h-[520px] lg:min-h-[680px] flex items-end overflow-hidden">
      <picture>
        <source media="(max-width: 767px)" srcSet={STITCH_IMAGES.heroMobile} />
        <img
          src={STITCH_IMAGES.heroDesktop}
          alt="Akriti's Gym minimalist strength training floor"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </picture>
      <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
      <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-lg py-gutter-xl lg:py-section-lg">
        <div className="max-w-2xl flex flex-col gap-gutter-md lg:gap-gutter-lg">
          <p className="font-label text-label-md uppercase tracking-widest text-off-white">
            Strength. Discipline. Transformation.
          </p>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-white text-balance">
            Build Strength. Build Discipline.
          </h1>
          <p className="font-body text-body-md lg:text-body-lg text-off-white text-pretty max-w-prose">
            A single-location boutique strength and conditioning house built for focused, uninterrupted training.
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-sm sm:gap-gutter-md pt-gutter-xs lg:pt-gutter-sm">
            <Button
              to="/membership"
              variant="inverse"
              className="px-gutter-xl py-gutter-md text-center"
            >
              Join Now
            </Button>
            <Button
              to="/about"
              variant="inverse-outline"
              className="px-gutter-xl py-gutter-md text-center"
            >
              Discover Our Gym
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
