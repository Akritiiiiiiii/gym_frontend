import { useCallback, useEffect, useState } from 'react';
import Button from '../../components/ui/Button';
import { ErrorState, LoadingState } from '../../components/common/StatusFeedback';
import { createAdminCoupon, fetchAdminCoupons } from '../../services/api';

export default function CouponsPage() {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [code, setCode] = useState('');
  const [discountType, setDiscountType] = useState('percentage');
  const [discountValue, setDiscountValue] = useState('10');
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setCoupons(await fetchAdminCoupons());
    } catch (err) {
      setError(err.message || 'Unable to load coupons.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const now = new Date();
      const nextYear = new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000);
      await createAdminCoupon({
        code,
        discountType,
        discountValue: Number(discountValue),
        validFrom: now.toISOString(),
        validUntil: nextYear.toISOString(),
      });
      setCode('');
      await load();
    } catch (err) {
      setError(err.message || 'Unable to create coupon.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header>
        <p className="font-label text-label-md uppercase text-on-surface-variant">Admin Console</p>
        <h1 className="font-headline text-display-md-mobile md:text-headline-lg text-on-surface">
          Coupons
        </h1>
      </header>

      {error && <ErrorState message={error} onRetry={load} />}

      <form onSubmit={handleCreate} className="border border-outline rounded-sm bg-surface p-gutter-lg grid grid-cols-1 md:grid-cols-4 gap-gutter-md">
        <input
          type="text"
          required
          placeholder="CODE (e.g. WELCOME10)"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-mono text-mono-md"
        />
        <select
          value={discountType}
          onChange={(e) => setDiscountType(e.target.value)}
          className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
        >
          <option value="percentage">Percentage (%)</option>
          <option value="flat">Flat (paise)</option>
        </select>
        <input
          type="number"
          min={1}
          required
          value={discountValue}
          onChange={(e) => setDiscountValue(e.target.value)}
          className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
        />
        <Button type="submit" variant="primary" disabled={submitting} className="px-gutter-lg py-gutter-sm">
          {submitting ? 'Creating...' : 'Create Coupon'}
        </Button>
      </form>

      {loading ? (
        <LoadingState message="Loading coupons..." />
      ) : coupons.length === 0 ? (
        <div className="border border-outline rounded-sm bg-surface p-gutter-xl text-center font-body text-body-md text-on-surface-variant">
          No coupons created yet.
        </div>
      ) : (
        <div className="border border-outline rounded-sm bg-surface divide-y divide-outline">
          {coupons.map((c) => (
            <div key={c._id} className="p-gutter-lg flex items-center justify-between gap-gutter-md">
              <span className="font-mono text-mono-md font-medium">{c.code}</span>
              <span className="font-body text-body-sm">
                {c.discountType === 'percentage' ? `${c.discountValue}%` : `${c.discountValue} paise`}
              </span>
              <span className="font-label text-label-sm uppercase">
                {c.isActive ? 'Active' : 'Inactive'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
