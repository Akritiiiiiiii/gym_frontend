import { useState } from 'react';
import Button from '../../components/ui/Button';
import { GYM_CONTACT_PLACEHOLDERS } from '../../data/publicContent';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

export default function ContactPage() {
  const [formData, setFormData] = useState(initialForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitState, setSubmitState] = useState(null); // 'error' | 'preview-submitted' | null

  const validate = () => {
    const errors = {};
    if (formData.name.trim().length < 2) {
      errors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (
      formData.phone.trim() &&
      !/^[+\d\s()-]{7,18}$/.test(formData.phone.trim())
    ) {
      errors.phone = 'Please enter a valid phone number.';
    }
    if (formData.message.trim().length < 10) {
      errors.message = 'Please enter an inquiry message (at least 10 characters).';
    }
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitState) {
      setSubmitState(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitState('error');
      return;
    }

    setFieldErrors({});
    setSubmitState('preview-submitted');
    setFormData(initialForm);
  };

  return (
    <>
      <section className="py-section border-b border-outline bg-surface-container">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="flex flex-col gap-gutter-md max-w-3xl">
            <p className="font-label text-label-md uppercase text-on-surface-variant">
              Contact &amp; Location
            </p>
            <h1 className="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
              Visit the floor or send an inquiry.
            </h1>
            <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty">
              Reach out with membership questions or club inquiries. Verified club address and contact details will appear here once finalized.
            </p>
          </div>
        </div>
      </section>

      <section className="py-section lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Contact Details & Map Placeholder */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 gap-gutter-lg border border-outline rounded-sm p-gutter-lg md:p-gutter-xl bg-surface">
              <div className="flex flex-col gap-gutter-xs">
                <p className="font-label text-label-md uppercase text-on-surface-variant">
                  Address
                </p>
                <p className="font-body text-body-md text-on-surface">
                  {GYM_CONTACT_PLACEHOLDERS.address}
                </p>
              </div>

              <div className="flex flex-col gap-gutter-xs pt-gutter-md border-t border-outline">
                <p className="font-label text-label-md uppercase text-on-surface-variant">
                  Opening Hours
                </p>
                <p className="font-body text-body-md text-on-surface">
                  {GYM_CONTACT_PLACEHOLDERS.openingHours}
                </p>
              </div>

              <div className="flex flex-col gap-gutter-xs pt-gutter-md border-t border-outline">
                <p className="font-label text-label-md uppercase text-on-surface-variant">
                  Direct Desk
                </p>
                <p className="font-body text-body-md text-on-surface">
                  Email: {GYM_CONTACT_PLACEHOLDERS.email}
                </p>
                <p className="font-body text-body-md text-on-surface">
                  Phone: {GYM_CONTACT_PLACEHOLDERS.phone}
                </p>
              </div>

              <div className="flex flex-col gap-gutter-xs pt-gutter-md border-t border-outline">
                <p className="font-label text-label-md uppercase text-on-surface-variant">
                  Social
                </p>
                <p className="font-body text-body-md text-on-surface-variant">
                  {GYM_CONTACT_PLACEHOLDERS.social}
                </p>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="border border-outline rounded-sm bg-surface-container p-gutter-xl h-64 flex flex-col items-center justify-center gap-gutter-sm text-center">
              <span
                className="material-symbols-outlined text-headline-md text-on-surface"
                aria-hidden="true"
              >
                location_on
              </span>
              <p className="font-title text-title-md text-on-surface">
                Akriti&apos;s Gym — Location Map Placeholder
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Map embed coordinates: TBD
              </p>
            </div>
          </div>

          {/* Contact Form (Frontend Validation Preview) */}
          <div className="lg:col-span-6 lg:col-start-7 border border-outline rounded-sm p-gutter-lg md:p-gutter-xl bg-surface flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-on-surface">
                Send an inquiry
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Frontend validation preview — backend inquiry delivery will be connected in the backend integration phase.
              </p>
            </div>

            {submitState === 'error' && (
              <div
                role="alert"
                className="p-gutter-md rounded-sm bg-error-container text-on-error-container font-body text-body-sm"
              >
                Please review the highlighted fields before submitting.
              </div>
            )}

            {submitState === 'preview-submitted' && (
              <div
                role="status"
                className="p-gutter-md rounded-sm bg-success-container text-on-success-container font-body text-body-sm"
              >
                Form validated (frontend preview only). No message was transmitted yet because the backend inquiry endpoint is not connected in Phase 2.
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">
                  Full name
                </span>
                <input
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  aria-invalid={Boolean(fieldErrors.name)}
                  className="w-full px-gutter-md py-gutter-sm bg-surface text-on-surface border border-outline-strong rounded-sm text-body-md placeholder:text-grey focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
                {fieldErrors.name && (
                  <span className="font-body text-body-sm text-error">
                    {fieldErrors.name}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">
                  Email
                </span>
                <input
                  name="email"
                  type="email"
                  inputMode="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(fieldErrors.email)}
                  className="w-full px-gutter-md py-gutter-sm bg-surface text-on-surface border border-outline-strong rounded-sm text-body-md placeholder:text-grey focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
                {fieldErrors.email && (
                  <span className="font-body text-body-sm text-error">
                    {fieldErrors.email}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">
                  Phone number (optional)
                </span>
                <input
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Optional contact number"
                  aria-invalid={Boolean(fieldErrors.phone)}
                  className="w-full px-gutter-md py-gutter-sm bg-surface text-on-surface border border-outline-strong rounded-sm text-body-md placeholder:text-grey focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
                {fieldErrors.phone && (
                  <span className="font-body text-body-sm text-error">
                    {fieldErrors.phone}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">
                  Message
                </span>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share your membership question or preferred time to visit."
                  aria-invalid={Boolean(fieldErrors.message)}
                  className="w-full px-gutter-md py-gutter-sm bg-surface text-on-surface border border-outline-strong rounded-sm text-body-md placeholder:text-grey focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
                {fieldErrors.message && (
                  <span className="font-body text-body-sm text-error">
                    {fieldErrors.message}
                  </span>
                )}
              </label>

              <Button type="submit" variant="primary" className="w-full mt-gutter-sm py-gutter-md">
                Validate Inquiry
              </Button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
