import { useCallback, useEffect, useState } from 'react';
import MembershipCard from '../../components/common/MembershipCard';
import { ErrorState, LoadingState } from '../../components/common/StatusFeedback';
import { fetchMembershipPlans } from '../../services/api';

const comparisonRows = [
  {
    feature: 'Duration',
    monthly: '1 month',
    halfYearly: '6 months',
    annual: '12 months',
  },
  {
    feature: 'Physical gym access',
    monthly: 'Included',
    halfYearly: 'Included',
    annual: 'Included',
  },
  {
    feature: 'Member dashboard & attendance history',
    monthly: 'Included',
    halfYearly: 'Included',
    annual: 'Included',
  },
  {
    feature: 'Workout & nutrition plan access',
    monthly: 'Member portal',
    halfYearly: 'Included',
    annual: 'Included',
  },
  {
    feature: 'Assigned trainer support',
    monthly: 'Optional / TBD',
    halfYearly: 'Included',
    annual: 'Included',
  },
];

export default function MembershipPage() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadPlans = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchMembershipPlans();
      setPlans(
        data.map((plan) => ({
          ...plan,
          id: plan._id || plan.id || plan.slug,
          durationLabel: `${plan.durationMonths} ${
            plan.durationMonths === 1 ? 'month' : 'months'
          }`,
          featured: plan.slug === 'half-yearly',
        }))
      );
    } catch (err) {
      setError(err.message || 'Unable to load membership plans.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPlans();
  }, [loadPlans]);

  return (
    <>
      {/* Editorial Page Header */}
      <section className="py-section border-b border-outline bg-surface-container">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="flex flex-col gap-gutter-md max-w-3xl">
            <p className="font-label text-label-md uppercase text-on-surface-variant">
              Membership
            </p>
            <h1 className="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
              Three plans built around consistency.
            </h1>
            <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty">
              Choose the membership duration that fits your training commitment. Online payment and instant activation will be enabled in the checkout integration phase.
            </p>
          </div>
        </div>
      </section>

      {/* 3 Pricing Plans */}
      <section id="plans" className="py-section lg:py-section-lg border-b border-outline">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          {loading ? (
            <LoadingState message="Loading membership plans..." />
          ) : error ? (
            <ErrorState message={error} onRetry={loadPlans} />
          ) : plans.length === 0 ? (
            <div className="border border-outline rounded-sm bg-surface p-gutter-xl text-center font-body text-body-md text-on-surface-variant">
              No active membership plans are currently available.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
              {plans.map((plan) => (
                <MembershipCard key={plan.id} plan={plan} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-section lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Plan comparison
          </h2>
          <div className="w-full overflow-x-auto border border-outline rounded-sm bg-surface">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead className="bg-surface-container border-b border-outline">
                <tr>
                  <th scope="col" className="px-gutter-lg py-gutter-md">
                    <span className="font-label text-label-md uppercase text-on-surface-variant">
                      Feature
                    </span>
                  </th>
                  <th scope="col" className="px-gutter-lg py-gutter-md">
                    <span className="font-label text-label-md uppercase text-on-surface-variant">
                      Monthly (₹999)
                    </span>
                  </th>
                  <th scope="col" className="px-gutter-lg py-gutter-md">
                    <span className="font-label text-label-md uppercase text-on-surface-variant">
                      Half Yearly (₹4,999)
                    </span>
                  </th>
                  <th scope="col" className="px-gutter-lg py-gutter-md">
                    <span className="font-label text-label-md uppercase text-on-surface-variant">
                      Annual (₹8,999)
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline">
                {comparisonRows.map((row) => (
                  <tr key={row.feature}>
                    <td className="px-gutter-lg py-gutter-md font-body text-body-md text-on-surface">
                      {row.feature}
                    </td>
                    <td className="px-gutter-lg py-gutter-md font-body text-body-md text-on-surface-variant">
                      {row.monthly}
                    </td>
                    <td className="px-gutter-lg py-gutter-md font-body text-body-md text-on-surface-variant">
                      {row.halfYearly}
                    </td>
                    <td className="px-gutter-lg py-gutter-md font-body text-body-md text-on-surface">
                      {row.annual}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
