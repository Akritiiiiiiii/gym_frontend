import { useCallback, useEffect, useState } from 'react';
import { ErrorState, LoadingState } from '../../components/common/StatusFeedback';
import { fetchMemberWorkouts } from '../../services/api';

export default function WorkoutPlansPage() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadWorkouts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchMemberWorkouts();
      setPlans(result);
    } catch (err) {
      setError(err.message || 'Unable to load workout plans.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWorkouts();
  }, [loadWorkouts]);

  if (loading) return <LoadingState message="Loading workout plans..." />;
  if (error) return <ErrorState message={error} onRetry={loadWorkouts} />;

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header className="flex flex-col gap-gutter-xs">
        <p className="font-label text-label-md uppercase text-on-surface-variant">
          Member Portal
        </p>
        <h1 className="font-headline text-display-md-mobile md:text-headline-lg text-on-surface">
          Workout Plans
        </h1>
      </header>

      {plans.length === 0 ? (
        <div className="border border-outline rounded-sm bg-surface p-gutter-xl">
          <h2 className="font-headline text-headline-md text-on-surface mb-gutter-xs">
            No workout plans assigned
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Your assigned training routines will appear here once configured by your coach or gym administrator.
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
                  {plan.description && (
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {plan.description}
                    </p>
                  )}
                </div>
                <span className="px-gutter-md py-gutter-xs border border-outline rounded-sm font-label text-label-sm uppercase">
                  {plan.difficulty}
                </span>
              </div>

              {Array.isArray(plan.schedule) && plan.schedule.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md pt-gutter-md border-t border-outline">
                  {plan.schedule.map((day, idx) => (
                    <div
                      key={`${plan._id}-day-${idx}`}
                      className="border border-outline rounded-sm p-gutter-md bg-surface-container"
                    >
                      <p className="font-label text-label-md uppercase text-on-surface">
                        {day.dayLabel} {day.focus ? `— ${day.focus}` : ''}
                      </p>
                      {Array.isArray(day.exercises) && day.exercises.length > 0 && (
                        <ul className="mt-gutter-sm flex flex-col gap-gutter-xs">
                          {day.exercises.map((ex, exIdx) => (
                            <li
                              key={`${plan._id}-ex-${idx}-${exIdx}`}
                              className="font-body text-body-sm text-on-surface-variant"
                            >
                              <span className="text-on-surface font-medium">{ex.name}</span>
                              {ex.sets ? ` · ${ex.sets} sets` : ''}
                              {ex.reps ? ` × ${ex.reps}` : ''}
                              {ex.restSeconds ? ` (${ex.restSeconds}s rest)` : ''}
                            </li>
                          ))}
                        </ul>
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
