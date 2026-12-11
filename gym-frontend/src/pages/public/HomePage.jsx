import HeroSection from '../../components/common/HeroSection';
import SectionHeading from '../../components/common/SectionHeading';
import FacilitySection from '../../components/common/FacilitySection';
import TrainerCard from '../../components/common/TrainerCard';
import MembershipCard from '../../components/common/MembershipCard';
import TestimonialSection from '../../components/common/TestimonialSection';
import ContactSection from '../../components/common/ContactSection';
import {
  MEMBERSHIP_PLANS,
  PLACEHOLDER_TRAINERS,
} from '../../data/publicContent';

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* About Section (Asymmetric Editorial Grid) */}
      <section id="about" className="py-section lg:py-section-lg border-b border-outline">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <p className="font-label text-label-md uppercase text-on-surface-variant">
              The Philosophy
            </p>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
              Quiet focus over loud distractions.
            </h2>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 flex flex-col gap-gutter-lg">
            <p className="font-body text-body-lg text-on-surface text-pretty">
              Akriti&apos;s Gym is built on a straightforward standard: purposeful training requires quality equipment, attentive coaching, and an environment that respects your focus.
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Members receive structured workout programming, nutrition guidance, and attendance tracking inside one unified portal so progress stays consistent week after week.
            </p>

            <div className="grid grid-cols-3 gap-gutter-md sm:gap-gutter-lg pt-gutter-lg border-t border-outline">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface tabular-nums">
                  3
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Membership plans
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface tabular-nums">
                  4
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Training tracks
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                  TBD
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Daily opening hours
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FacilitySection />

      {/* Featured Trainers Section */}
      <section id="trainers" className="py-section lg:py-section-lg border-b border-outline">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <SectionHeading
            eyebrow="Coaching Team"
            title="Led by practitioners, not influencers."
            actionLabel="View all trainers"
            actionTo="/trainers"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
            {PLACEHOLDER_TRAINERS.map((trainer) => (
              <TrainerCard key={trainer.id} trainer={trainer} />
            ))}
          </div>
        </div>
      </section>

      {/* Membership Pricing Preview */}
      <section
        id="membership"
        className="py-section lg:py-section-lg bg-surface-container border-b border-outline"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <SectionHeading
            eyebrow="Membership Plans"
            title="Transparent pricing. Zero hidden fees."
            actionLabel="Compare all plans"
            actionTo="/membership"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
            {MEMBERSHIP_PLANS.map((plan) => (
              <MembershipCard key={plan.id} plan={plan} compact />
            ))}
          </div>
        </div>
      </section>

      <TestimonialSection />
      <ContactSection />
    </>
  );
}
