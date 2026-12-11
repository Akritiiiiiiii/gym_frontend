import { useCallback, useEffect, useState } from 'react';
import { ErrorState, LoadingState } from '../../components/common/StatusFeedback';
import { fetchAdminPayments } from '../../services/api';
import { formatINRFromPaise } from '../../utils/formatters';

export default function PaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setPayments(await fetchAdminPayments());
    } catch (err) {
      setError(err.message || 'Unable to load payments.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header>
        <p className="font-label text-label-md uppercase text-on-surface-variant">Admin Console</p>
        <h1 className="font-headline text-display-md-mobile md:text-headline-lg text-on-surface">
          Payments
        </h1>
      </header>

      {error && <ErrorState message={error} onRetry={load} />}
      {loading ? (
        <LoadingState message="Loading payments..." />
      ) : payments.length === 0 ? (
        <div className="border border-outline rounded-sm bg-surface p-gutter-xl text-center font-body text-body-md text-on-surface-variant">
          No payment transactions recorded yet.
        </div>
      ) : (
        <div className="border border-outline rounded-sm bg-surface overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container border-b border-outline">
              <tr>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">Member</th>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">Plan</th>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">Amount</th>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {payments.map((p) => (
                <tr key={p._id}>
                  <td className="px-gutter-lg py-gutter-sm font-body text-body-md">{p.userId?.name || 'Member'}</td>
                  <td className="px-gutter-lg py-gutter-sm font-body text-body-sm">{p.planId?.name || 'Plan'}</td>
                  <td className="px-gutter-lg py-gutter-sm font-body text-body-md tabular-nums">
                    {formatINRFromPaise(p.finalAmountInPaise ?? 0)}
                  </td>
                  <td className="px-gutter-lg py-gutter-sm font-label text-label-sm uppercase">{p.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
