import { useState } from 'react';
import Button from '../../components/ui/Button';
import { ErrorState } from '../../components/common/StatusFeedback';
import { useAuth } from '../../hooks/useAuth';
import { updateUserProfile } from '../../services/api';

export default function ProfilePage() {
  const { user, setUser } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [emergencyContact, setEmergencyContact] = useState(
    user?.emergencyContact || ''
  );
  const [fitnessGoal, setFitnessGoal] = useState(user?.fitnessGoal || '');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (name.trim().length < 2) {
      setError('Name must be at least 2 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const updatedUser = await updateUserProfile({
        name: name.trim(),
        phone: phone.trim(),
        emergencyContact: emergencyContact.trim(),
        fitnessGoal: fitnessGoal.trim(),
      });
      setUser(updatedUser);
      setSuccess('Profile updated successfully.');
    } catch (err) {
      const fieldMessages =
        Array.isArray(err.errors) && err.errors.length > 0
          ? err.errors.map((item) => item.message).join(' ')
          : '';
      setError(fieldMessages || err.message || 'Unable to update profile.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-gutter-xl max-w-2xl">
      <header className="flex flex-col gap-gutter-xs">
        <p className="font-label text-label-md uppercase text-on-surface-variant">
          Member Portal
        </p>
        <h1 className="font-headline text-display-md-mobile md:text-headline-lg text-on-surface">
          Profile Settings
        </h1>
        <p className="font-body text-body-md text-on-surface-variant">
          Manage your personal contact details and training goal.
        </p>
      </header>

      {error && <ErrorState message={error} />}
      {success && (
        <div
          role="status"
          className="border border-success rounded-sm bg-success-container text-on-success-container p-gutter-md font-body text-body-sm"
        >
          {success}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="border border-outline rounded-sm bg-surface p-gutter-xl flex flex-col gap-gutter-lg"
        noValidate
      >
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="profile-email" className="font-label text-label-md text-on-surface">
            Email Address
          </label>
          <input
            id="profile-email"
            type="email"
            value={user?.email || ''}
            disabled
            className="w-full border border-outline rounded-sm bg-surface-container px-gutter-md py-gutter-sm font-body text-body-md text-on-surface-variant cursor-not-allowed"
          />
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="profile-name" className="font-label text-label-md text-on-surface">
            Full Name
          </label>
          <input
            id="profile-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-outline rounded-sm bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none focus:border-black"
          />
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="profile-phone" className="font-label text-label-md text-on-surface">
            Phone Number
          </label>
          <input
            id="profile-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 9876543210"
            className="w-full border border-outline rounded-sm bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none focus:border-black"
          />
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="profile-emergency" className="font-label text-label-md text-on-surface">
            Emergency Contact
          </label>
          <input
            id="profile-emergency"
            type="text"
            value={emergencyContact}
            onChange={(e) => setEmergencyContact(e.target.value)}
            placeholder="Name and phone number"
            className="w-full border border-outline rounded-sm bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none focus:border-black"
          />
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="profile-goal" className="font-label text-label-md text-on-surface">
            Fitness Goal
          </label>
          <input
            id="profile-goal"
            type="text"
            value={fitnessGoal}
            onChange={(e) => setFitnessGoal(e.target.value)}
            placeholder="e.g., Strength, Weight loss, Conditioning"
            className="w-full border border-outline rounded-sm bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none focus:border-black"
          />
        </div>

        <div>
          <Button
            type="submit"
            variant="primary"
            disabled={submitting}
            className="px-gutter-xl py-gutter-sm"
          >
            {submitting ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </form>
    </div>
  );
}
