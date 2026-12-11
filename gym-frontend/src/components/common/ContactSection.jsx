import Button from '../ui/Button';
import { GYM_CONTACT_PLACEHOLDERS } from '../../data/publicContent';

export default function ContactSection() {
  return (
    <section id="contact" className="py-section lg:py-section-lg">
      <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <p className="font-label text-label-md uppercase text-on-surface-variant">
            Visit The Club
          </p>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Begin with a quiet walkthrough.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose">
            Address: {GYM_CONTACT_PLACEHOLDERS.address} · Opening Hours:{' '}
            {GYM_CONTACT_PLACEHOLDERS.openingHours}
          </p>
        </div>

        <div className="lg:col-span-6 flex flex-wrap lg:justify-end gap-gutter-md">
          <Button to="/membership" variant="primary" className="px-gutter-xl py-gutter-md">
            Explore Memberships
          </Button>
          <Button to="/contact" variant="secondary" className="px-gutter-xl py-gutter-md">
            Contact Desk
          </Button>
        </div>
      </div>
    </section>
  );
}
