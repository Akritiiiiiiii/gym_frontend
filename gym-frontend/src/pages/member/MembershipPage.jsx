import { useCallback, useEffect, useState } from 'react';
import Button from '../../components/ui/Button';
import { ErrorState, LoadingState } from '../../components/common/StatusFeedback';
import { fetchMemberMembership } from '../../services/api';
import { formatINRFromPaise } from '../../utils/formatters';

const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString('en-IN', { dateStyle: 'medium' }) : '—';

export default function MembershipPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadMembership = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchMemberMembership();
      setData(result);
    } catch (err) {
      setError(err.message || 'Unable to load membership details.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMembership();
  }, [loadMembership]);

  if (loading) return <LoadingState message="Loading membership..." />;
  if (error) return <ErrorState message={error} onRetry={loadMembership} />;

  const current = data?.currentMembership;
  const remainingDays = data?.remainingDays ?? 0;
  const history = data?.history || [];

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header className="flex flex-col gap-gutter-xs">
        <p className="font-label text-label-md uppercase text-on-surface-variant">
          Member Portal
        </p>
        <h1 className="font-headline text-display-md-mobile md:text-headline-lg text-on-surface">
          My Membership
        </h1>
      </header>

      {current ? (
        <section className="border border-outline rounded-sm bg-surface p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div>
              <p className="font-label text-label-md uppercase text-on-surface-variant">
                Current Plan
              </p>
              <h2 className="font-headline text-headline-lg text-on-surface">
                {current.planSnapshot?.name || 'Membership'}
              </h2>
            </div>
            <span className="px-gutter-md py-gutter-xs border border-outline rounded-sm font-label text-label-md uppercase">
              {current.status}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg pt-gutter-lg border-t border-outline">
            <div>
              <p className="font-label text-label-sm uppercase text-on-surface-variant">
                Start Date
              </p>
              <p className="font-body text-body-md text-on-surface">
                {formatDate(current.startDate)}
              </p>
            </div>
            <div>
              <p className="font-label text-label-sm uppercase text-on-surface-variant">
                Expiry Date
              </p>
              <p className="font-body text-body-md text-on-surface">
                {formatDate(current.endDate)}
              </p>
            </div>
            <div>
              <p className="font-label text-label-sm uppercase text-on-surface-variant">
                Remaining Days
              </p>
              <p className="font-body text-body-md text-on-surface tabular-nums">
                {remainingDays} days
              </p>
            </div>
          </div>
        </section>
      ) : (
        <section className="border border-outline rounded-sm bg-surface p-gutter-xl flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-on-surface">
            No membership on record
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            You do not have an active or past membership yet. Review our public plans to choose a duration that fits your goals.
          </p>
          <div>
            <Button to="/membership" variant="primary" className="px-gutter-lg py-gutter-sm">
              View Public Plans
            </Button>
          </div>
        </section>
      )}

      {history.length > 0 && (
        <section className="border border-outline rounded-sm bg-surface p-gutter-xl flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-on-surface">
            Membership History
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="border-b border-outline">
                <tr>
                  <th className="py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">
                    Plan
                  </th>
                  <th className="py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">
                    Amount
                  </th>
                  <th className="py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">
                    Period
                  </th>
                  <th className="py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline">
                {history.map((item) => (
                  <tr key={item._id}>
                    <td className="py-gutter-sm font-body text-body-md text-on-surface">
                      {item.planSnapshot?.name || 'Plan'}
                    </td>
                    <td className="py-gutter-sm font-body text-body-md text-on-surface tabular-nums">
                      {item.planSnapshot?.priceInPaise != null
                        ? formatINRFromPaise(item.planSnapshot.priceInPaise)
                        : '—'}
                    </td>
                    <td className="py-gutter-sm font-body text-body-sm text-on-surface-variant">
                      {formatDate(item.startDate)} – {formatDate(item.endDate)}
                    </td>
                    <td className="py-gutter-sm font-label text-label-sm uppercase text-on-surface">
                      {item.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
