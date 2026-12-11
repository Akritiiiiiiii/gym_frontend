import { useCallback, useEffect, useState } from 'react';
import Button from '../../components/ui/Button';
import { ErrorState, LoadingState } from '../../components/common/StatusFeedback';
import { createAdminNutrition, fetchAdminNutrition } from '../../services/api';

export default function NutritionPage() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [title, setTitle] = useState('');
  const [goal, setGoal] = useState('');
  const [calories, setCalories] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setPlans(await fetchAdminNutrition());
    } catch (err) {
      setError(err.message || 'Unable to load nutrition plans.');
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
      await createAdminNutrition({
        title,
        goal,
        ...(calories ? { dailyCalorieTarget: Number(calories) } : {}),
      });
      setTitle('');
      setGoal('');
      setCalories('');
      await load();
    } catch (err) {
      setError(err.message || 'Unable to create nutrition plan.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header>
        <p className="font-label text-label-md uppercase text-on-surface-variant">Admin Console</p>
        <h1 className="font-headline text-display-md-mobile md:text-headline-lg text-on-surface">
          Nutrition Plans
        </h1>
      </header>

      {error && <ErrorState message={error} onRetry={load} />}

      <form onSubmit={handleCreate} className="border border-outline rounded-sm bg-surface p-gutter-lg grid grid-cols-1 md:grid-cols-4 gap-gutter-md">
        <input
          type="text"
          required
          placeholder="Plan title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
        />
        <input
          type="text"
          placeholder="Goal (e.g. Fat loss)"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
        />
        <input
          type="number"
          min={0}
          placeholder="Daily kcal"
          value={calories}
          onChange={(e) => setCalories(e.target.value)}
          className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
        />
        <Button type="submit" variant="primary" disabled={submitting} className="px-gutter-lg py-gutter-sm">
          {submitting ? 'Creating...' : 'Create Nutrition Plan'}
        </Button>
      </form>

      {loading ? (
        <LoadingState message="Loading nutrition plans..." />
      ) : plans.length === 0 ? (
        <div className="border border-outline rounded-sm bg-surface p-gutter-xl text-center font-body text-body-md text-on-surface-variant">
          No nutrition plans created yet.
        </div>
      ) : (
        <div className="border border-outline rounded-sm bg-surface divide-y divide-outline">
          {plans.map((p) => (
            <div key={p._id} className="p-gutter-lg flex items-center justify-between gap-gutter-md">
              <div>
                <p className="font-body text-body-md font-medium text-on-surface">{p.title}</p>
                <p className="font-body text-body-sm text-on-surface-variant">{p.goal || '—'}</p>
              </div>
              <span className="font-mono text-mono-md tabular-nums">
                {p.dailyCalorieTarget != null ? `${p.dailyCalorieTarget} kcal` : '—'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
