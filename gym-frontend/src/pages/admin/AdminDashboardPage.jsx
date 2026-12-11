import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ErrorState, LoadingState } from '../../components/common/StatusFeedback';
import { fetchAdminDashboardStats } from '../../services/api';
import { formatINRFromPaise } from '../../utils/formatters';

const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString('en-IN', { dateStyle: 'medium' }) : '—';

export default function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadStats = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchAdminDashboardStats();
      setData(result);
    } catch (err) {
      setError(err.message || 'Unable to load admin dashboard.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  if (loading) return <LoadingState message="Loading club metrics..." />;
  if (error) return <ErrorState message={error} onRetry={loadStats} />;

  const m = data?.metrics || {};
  const recentRegistrations = data?.recentRegistrations || [];
  const recentPayments = data?.recentPayments || [];

  const kpis = [
    { label: 'Total Members', value: m.totalMembers ?? 0 },
    { label: 'Active Members', value: m.activeMembers ?? 0 },
    { label: 'Expired Memberships', value: m.expiredMemberships ?? 0 },
    { label: 'Expiring Soon (7d)', value: m.expiringSoonMemberships ?? 0 },
    { label: "Today's Attendance", value: m.todayAttendance ?? 0 },
    {
      label: 'Collected Revenue',
      value: formatINRFromPaise(m.totalRevenueInPaise ?? 0),
    },
  ];

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <p className="font-label text-label-md uppercase text-on-surface-variant">
            Admin Console
          </p>
          <h1 className="font-headline text-display-md-mobile md:text-headline-lg text-on-surface">
            Club Overview
          </h1>
        </div>
        <Link
          to="/admin/members"
          className="px-gutter-lg py-gutter-xs bg-primary text-on-primary rounded-sm font-label text-label-md"
        >
          Manage Members
        </Link>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="border border-outline rounded-sm bg-surface p-gutter-lg flex flex-col gap-gutter-xs"
          >
            <span className="font-label text-label-md uppercase text-on-surface-variant">
              {kpi.label}
            </span>
            <span className="font-headline text-headline-lg text-on-surface tabular-nums">
              {kpi.value}
            </span>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
        <div className="border border-outline rounded-sm bg-surface p-gutter-xl flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-on-surface">
            Recent Registrations
          </h2>
          {recentRegistrations.length === 0 ? (
            <p className="font-body text-body-sm text-on-surface-variant">
              No member registrations yet.
            </p>
          ) : (
            <ul className="divide-y divide-outline">
              {recentRegistrations.map((member) => (
                <li
                  key={member._id}
                  className="py-gutter-sm flex items-center justify-between gap-gutter-md"
                >
                  <div>
                    <p className="font-body text-body-md font-medium text-on-surface">
                      {member.name}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {member.email}
                    </p>
                  </div>
                  <span className="font-body text-body-sm text-on-surface-variant shrink-0">
                    {formatDate(member.createdAt)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border border-outline rounded-sm bg-surface p-gutter-xl flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-on-surface">
            Recent Payment Activity
          </h2>
          {recentPayments.length === 0 ? (
            <p className="font-body text-body-sm text-on-surface-variant">
              No payment activity recorded yet.
            </p>
          ) : (
            <ul className="divide-y divide-outline">
              {recentPayments.map((payment) => (
                <li
                  key={payment._id}
                  className="py-gutter-sm flex items-center justify-between gap-gutter-md"
                >
                  <div>
                    <p className="font-body text-body-md font-medium text-on-surface">
                      {payment.userId?.name || 'Member'} ·{' '}
                      {payment.planId?.name || 'Plan'}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant uppercase">
                      {payment.status}
                    </p>
                  </div>
                  <span className="font-body text-body-md font-medium text-on-surface tabular-nums shrink-0">
                    {formatINRFromPaise(payment.finalAmountInPaise ?? 0)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
