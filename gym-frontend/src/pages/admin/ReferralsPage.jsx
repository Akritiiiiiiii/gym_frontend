import { useCallback, useEffect, useState } from 'react';
import Button from '../../components/ui/Button';
import { ErrorState, LoadingState } from '../../components/common/StatusFeedback';
import { fetchAdminReferrals, updateAdminReferral } from '../../services/api';

export default function ReferralsPage() {
  const [referrals, setReferrals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setReferrals(await fetchAdminReferrals());
    } catch (err) {
      setError(err.message || 'Unable to load referrals.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleReward = async (id) => {
    try {
      await updateAdminReferral(id, { status: 'rewarded' });
      await load();
    } catch (err) {
      setError(err.message || 'Unable to update referral.');
    }
  };

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header>
        <p className="font-label text-label-md uppercase text-on-surface-variant">Admin Console</p>
        <h1 className="font-headline text-display-md-mobile md:text-headline-lg text-on-surface">
          Referrals
        </h1>
      </header>

      {error && <ErrorState message={error} onRetry={load} />}
      {loading ? (
        <LoadingState message="Loading referrals..." />
      ) : referrals.length === 0 ? (
        <div className="border border-outline rounded-sm bg-surface p-gutter-xl text-center font-body text-body-md text-on-surface-variant">
          No referrals recorded yet.
        </div>
      ) : (
        <div className="border border-outline rounded-sm bg-surface divide-y divide-outline">
          {referrals.map((r) => (
            <div key={r._id} className="p-gutter-lg flex items-center justify-between gap-gutter-md">
              <div>
                <p className="font-body text-body-md font-medium">
                  {r.referrerUserId?.name || 'Referrer'} → {r.referredUserId?.name || 'Referred'}
                </p>
                <p className="font-mono text-mono-md text-on-surface-variant">{r.referralCodeUsed}</p>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <span className="font-label text-label-sm uppercase">{r.status}</span>
                {r.status !== 'rewarded' && (
                  <Button type="button" variant="secondary" onClick={() => handleReward(r._id)} className="px-gutter-sm py-gutter-xs">
                    Mark Rewarded
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
