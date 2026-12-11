import { useCallback, useEffect, useState } from 'react';
import { ErrorState, LoadingState } from '../../components/common/StatusFeedback';
import { fetchMemberNutrition } from '../../services/api';

export default function NutritionPage() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadNutrition = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchMemberNutrition();
      setPlans(result);
    } catch (err) {
      setError(err.message || 'Unable to load nutrition plans.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNutrition();
  }, [loadNutrition]);

  if (loading) return <LoadingState message="Loading nutrition plans..." />;
  if (error) return <ErrorState message={error} onRetry={loadNutrition} />;

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header className="flex flex-col gap-gutter-xs">
        <p className="font-label text-label-md uppercase text-on-surface-variant">
          Member Portal
        </p>
        <h1 className="font-headline text-display-md-mobile md:text-headline-lg text-on-surface">
          Nutrition Plans
        </h1>
      </header>

      {plans.length === 0 ? (
        <div className="border border-outline rounded-sm bg-surface p-gutter-xl">
          <h2 className="font-headline text-headline-md text-on-surface mb-gutter-xs">
            No nutrition plans assigned
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Your meal schedule and calorie guidelines will appear here once assigned.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-gutter-lg">
          {plans.map((plan) => (
            <article
              key={plan._id}
              className="border border-outline rounded-sm bg-surface p-gutter-xl flex flex-col gap-gutter-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                <div>
                  <h2 className="font-headline text-headline-md text-on-surface">
                    {plan.title}
                  </h2>
                  {plan.goal && (
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Goal: {plan.goal}
                    </p>
                  )}
                </div>
                {plan.dailyCalorieTarget != null && (
                  <span className="px-gutter-md py-gutter-xs border border-outline rounded-sm font-label text-label-sm uppercase tabular-nums">
                    {plan.dailyCalorieTarget} kcal / day
                  </span>
                )}
              </div>

              {Array.isArray(plan.meals) && plan.meals.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md pt-gutter-md border-t border-outline">
                  {plan.meals.map((meal, idx) => (
                    <div
                      key={`${plan._id}-meal-${idx}`}
                      className="border border-outline rounded-sm p-gutter-md bg-surface-container"
                    >
                      <p className="font-label text-label-md uppercase text-on-surface">
                        {meal.mealName}
                        {meal.timeWindow ? ` · ${meal.timeWindow}` : ''}
                      </p>
                      {Array.isArray(meal.items) && meal.items.length > 0 && (
                        <ul className="mt-gutter-xs list-disc list-inside font-body text-body-sm text-on-surface-variant">
                          {meal.items.map((item, itemIdx) => (
                            <li key={`${plan._id}-item-${idx}-${itemIdx}`}>{item}</li>
                          ))}
                        </ul>
                      )}
                      {meal.notes && (
                        <p className="mt-gutter-xs font-body text-body-sm text-on-surface-variant">
                          {meal.notes}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
