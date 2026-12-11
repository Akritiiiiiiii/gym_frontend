import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import { ErrorState } from '../../components/common/StatusFeedback';
import { useAuth } from '../../hooks/useAuth';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setSubmitting(true);
    try {
      const authenticatedUser = await login({
        email: email.trim(),
        password,
      });
      const fallbackPath =
        authenticatedUser?.role === 'admin' ? '/admin' : '/dashboard';
      const destination = location.state?.from?.pathname || fallbackPath;
      navigate(destination, { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid email or password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto border border-outline rounded-sm bg-surface p-gutter-xl">
      <div className="flex flex-col gap-gutter-xs mb-gutter-xl">
        <p className="font-label text-label-md uppercase text-on-surface-variant">
          Member Portal
        </p>
        <h1 className="font-headline text-headline-lg text-on-surface">
          Sign in to Akriti&apos;s Gym
        </h1>
        <p className="font-body text-body-sm text-on-surface-variant">
          Access your membership, training plans, and attendance history.
        </p>
      </div>

      {error && (
        <div className="mb-gutter-lg">
          <ErrorState message={error} />
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg" noValidate>
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="login-email" className="font-label text-label-md text-on-surface">
            Email Address
          </label>
          <input
            id="login-email"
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
          <label htmlFor="login-password" className="font-label text-label-md text-on-surface">
            Password
          </label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full border border-outline rounded-sm bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none focus:border-black"
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          disabled={submitting}
          className="w-full py-gutter-sm"
        >
          {submitting ? 'Signing in...' : 'Sign In'}
        </Button>
      </form>

      <p className="mt-gutter-lg pt-gutter-lg border-t border-outline font-body text-body-sm text-on-surface-variant text-center">
        New to Akriti&apos;s Gym?{' '}
        <Link to="/register" className="text-on-surface font-medium underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
