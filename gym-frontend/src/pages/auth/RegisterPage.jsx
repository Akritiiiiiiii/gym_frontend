import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import { ErrorState } from '../../components/common/StatusFeedback';
import { useAuth } from '../../hooks/useAuth';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Name must be at least 2 characters.');
      return;
    }
    if (!email.trim()) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      await register({
        name: name.trim(),
        email: email.trim(),
        password,
        ...(phone.trim() ? { phone: phone.trim() } : {}),
      });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      const fieldMessages = Array.isArray(err.errors) && err.errors.length > 0
        ? err.errors.map((item) => item.message).join(' ')
        : '';
      setError(fieldMessages || err.message || 'Unable to create account.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto border border-outline rounded-sm bg-surface p-gutter-xl">
      <div className="flex flex-col gap-gutter-xs mb-gutter-xl">
        <p className="font-label text-label-md uppercase text-on-surface-variant">
          Membership
        </p>
        <h1 className="font-headline text-headline-lg text-on-surface">
          Create your account
        </h1>
        <p className="font-body text-body-sm text-on-surface-variant">
          Register as a member to manage your plans and training.
        </p>
      </div>

      {error && (
        <div className="mb-gutter-lg">
          <ErrorState message={error} />
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="reg-name" className="font-label text-label-md text-on-surface">
            Full Name
          </label>
          <input
            id="reg-name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full border border-outline rounded-sm bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none focus:border-black"
          />
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="reg-email" className="font-label text-label-md text-on-surface">
            Email Address
          </label>
          <input
            id="reg-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full border border-outline rounded-sm bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none focus:border-black"
          />
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="reg-phone" className="font-label text-label-md text-on-surface">
            Phone Number <span className="text-on-surface-variant">(Optional)</span>
          </label>
          <input
            id="reg-phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 9876543210"
            className="w-full border border-outline rounded-sm bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none focus:border-black"
          />
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="reg-password" className="font-label text-label-md text-on-surface">
            Password
          </label>
          <input
            id="reg-password"
            type="password"
            autoComplete="new-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 8 characters"
            className="w-full border border-outline rounded-sm bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none focus:border-black"
          />
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="reg-confirm" className="font-label text-label-md text-on-surface">
            Confirm Password
          </label>
          <input
            id="reg-confirm"
            type="password"
            autoComplete="new-password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter password"
            className="w-full border border-outline rounded-sm bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none focus:border-black"
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          disabled={submitting}
          className="w-full py-gutter-sm mt-gutter-xs"
        >
          {submitting ? 'Creating account...' : 'Create Account'}
        </Button>
      </form>

      <p className="mt-gutter-lg pt-gutter-lg border-t border-outline font-body text-body-sm text-on-surface-variant text-center">
        Already have an account?{' '}
        <Link to="/login" className="text-on-surface font-medium underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
