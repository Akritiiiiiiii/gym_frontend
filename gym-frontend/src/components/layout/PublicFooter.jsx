import { Link } from 'react-router-dom';
import { GYM_CONTACT_PLACEHOLDERS } from '../../data/publicContent';

export default function PublicFooter() {
  return (
    <footer className="bg-black text-white py-section border-t border-charcoal">
      <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 md:grid-cols-4 gap-gutter-xl">
        <div className="md:col-span-2 flex flex-col gap-gutter-sm">
          <Link to="/" className="font-headline text-title-lg text-white w-fit">
            AKRITI&apos;S GYM
          </Link>
          <p className="font-body text-body-sm text-off-white max-w-sm">
            Strength. Discipline. Transformation. A single-location physical gym and membership platform.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <p className="font-label text-label-md uppercase text-off-white">Navigation</p>
          <Link to="/about" className="font-body text-body-sm text-off-white hover:text-white w-fit">
            About
          </Link>
          <Link to="/membership" className="font-body text-body-sm text-off-white hover:text-white w-fit">
            Membership
          </Link>
          <Link to="/trainers" className="font-body text-body-sm text-off-white hover:text-white w-fit">
            Trainers
          </Link>
          <Link to="/workout" className="font-body text-body-sm text-off-white hover:text-white w-fit">
            Workout
          </Link>
          <Link to="/contact" className="font-body text-body-sm text-off-white hover:text-white w-fit">
            Contact
          </Link>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <p className="font-label text-label-md uppercase text-off-white">Connect</p>
          <span className="font-body text-body-sm text-off-white">
            Address: {GYM_CONTACT_PLACEHOLDERS.address}
          </span>
          <span className="font-body text-body-sm text-off-white">
            Hours: {GYM_CONTACT_PLACEHOLDERS.openingHours}
          </span>
          <span className="font-body text-body-sm text-off-white">
            Email: {GYM_CONTACT_PLACEHOLDERS.email} · Phone: {GYM_CONTACT_PLACEHOLDERS.phone}
          </span>
          <span className="font-body text-body-sm text-grey">
            Social: {GYM_CONTACT_PLACEHOLDERS.social}
          </span>
        </div>
      </div>
    </footer>
  );
}
