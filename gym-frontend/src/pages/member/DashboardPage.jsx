import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import { ErrorState, LoadingState } from '../../components/common/StatusFeedback';
import { fetchMemberDashboard } from '../../services/api';

const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString('en-IN', { dateStyle: 'medium' }) : '—';

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchMemberDashboard();
      setData(result);
    } catch (err) {
      setError(err.message || 'Unable to load dashboard.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  if (loading) return <LoadingState message="Loading your dashboard..." />;
  if (error) return <ErrorState message={error} onRetry={loadDashboard} />;

  const profile = data?.profile;
  const membership = data?.membership;
  const remainingDays = data?.remainingDays ?? 0;
  const attendance = data?.attendanceSummary || {
    totalSessions: 0,
    currentMonthSessions: 0,
  };
  const notifications = data?.recentNotifications || [];

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header className="flex flex-col gap-gutter-xs">
        <p className="font-label text-label-md uppercase text-on-surface-variant">
          Member Overview
        </p>
        <h1 className="font-headline text-display-md-mobile md:text-headline-lg text-on-surface">
          Welcome, {profile?.name || 'Member'}
        </h1>
        <p className="font-body text-body-md text-on-surface-variant">
          Strength. Discipline. Transformation.
        </p>
      </header>

      {/* Key Stats */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
        <div className="border border-outline rounded-sm bg-surface p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md uppercase text-on-surface-variant">
            Membership
          </span>
          <span className="font-headline text-headline-md text-on-surface capitalize">
            {membership ? membership.status : 'None'}
          </span>
          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
            {membership?.status === 'active'
              ? `${remainingDays} days remaining`
              : 'No active plan'}
          </span>
        </div>

        <div className="border border-outline rounded-sm bg-surface p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md uppercase text-on-surface-variant">
            Attendance (Month)
          </span>
          <span className="font-headline text-headline-md text-on-surface tabular-nums">
            {attendance.currentMonthSessions}
          </span>
          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
            {attendance.totalSessions} total sessions
          </span>
        </div>

        <div className="border border-outline rounded-sm bg-surface p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md uppercase text-on-surface-variant">
            Workout Plans
          </span>
          <span className="font-headline text-headline-md text-on-surface tabular-nums">
            {data?.workoutCount ?? 0}
          </span>
          <Link
            to="/dashboard/workouts"
            className="font-body text-body-sm text-on-surface underline"
          >
            View workouts
          </Link>
        </div>

        <div className="border border-outline rounded-sm bg-surface p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md uppercase text-on-surface-variant">
            Nutrition Plans
          </span>
          <span className="font-headline text-headline-md text-on-surface tabular-nums">
            {data?.nutritionCount ?? 0}
          </span>
          <Link
            to="/dashboard/nutrition"
            className="font-body text-body-sm text-on-surface underline"
          >
            View nutrition
          </Link>
        </div>
      </section>

      {/* Membership & Profile Summary */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
        <div className="border border-outline rounded-sm bg-surface p-gutter-xl flex flex-col justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <p className="font-label text-label-md uppercase text-on-surface-variant">
              Current Membership
            </p>
            {membership ? (
              <>
                <h2 className="font-headline text-headline-md text-on-surface">
                  {membership.planSnapshot?.name || 'Membership Plan'}
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Valid from {formatDate(membership.startDate)} to{' '}
                  {formatDate(membership.endDate)}
                </p>
              </>
            ) : (
              <>
                <h2 className="font-headline text-headline-md text-on-surface">
                  No active membership
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  You have not activated a membership plan yet. Explore our Monthly, Half Yearly, and Annual plans.
                </p>
              </>
            )}
          </div>
          <div>
            <Button
              to={membership ? '/dashboard/membership' : '/membership'}
              variant="primary"
              className="px-gutter-lg py-gutter-sm"
            >
              {membership ? 'View Membership Details' : 'Explore Membership Plans'}
            </Button>
          </div>
        </div>

        <div className="border border-outline rounded-sm bg-surface p-gutter-xl flex flex-col justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <p className="font-label text-label-md uppercase text-on-surface-variant">
              Profile Summary
            </p>
            <h2 className="font-headline text-headline-md text-on-surface">
              {profile?.name}
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Email: {profile?.email}
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              Phone: {profile?.phone || 'Not added'}
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              Goal: {profile?.fitnessGoal || 'Not specified'}
            </p>
          </div>
          <div>
            <Button
              to="/dashboard/profile"
              variant="secondary"
              className="px-gutter-lg py-gutter-sm"
            >
              Edit Profile
            </Button>
          </div>
        </div>
      </section>

      {/* Recent Notifications */}
      <section className="border border-outline rounded-sm bg-surface p-gutter-xl flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-md">
          <div>
            <p className="font-label text-label-md uppercase text-on-surface-variant">
              Notifications
            </p>
            <h2 className="font-headline text-headline-md text-on-surface">
              Recent Updates ({data?.unreadNotificationCount ?? 0} unread)
            </h2>
          </div>
          <Link
            to="/dashboard/notifications"
            className="font-label text-label-md text-on-surface underline"
          >
            View all
          </Link>
        </div>

        {notifications.length === 0 ? (
          <p className="font-body text-body-sm text-on-surface-variant">
            No notifications yet.
          </p>
        ) : (
          <ul className="divide-y divide-outline">
            {notifications.map((item) => (
              <li key={item._id} className="py-gutter-sm flex items-start justify-between gap-gutter-md">
                <div>
                  <p className="font-body text-body-md font-medium text-on-surface">
                    {item.title}
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {item.message}
                  </p>
                </div>
                <span className="font-label text-label-sm uppercase text-on-surface-variant shrink-0">
                  {item.isRead ? 'Read' : 'Unread'}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
