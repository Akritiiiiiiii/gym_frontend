import { useCallback, useEffect, useState } from 'react';
import Button from '../../components/ui/Button';
import { ErrorState, LoadingState } from '../../components/common/StatusFeedback';
import { createAdminWorkout, fetchAdminWorkouts } from '../../services/api';

export default function WorkoutsPage() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [title, setTitle] = useState('');
  const [difficulty, setDifficulty] = useState('beginner');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setPlans(await fetchAdminWorkouts());
    } catch (err) {
      setError(err.message || 'Unable to load workout plans.');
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
      await createAdminWorkout({ title, difficulty, description });
      setTitle('');
      setDescription('');
      await load();
    } catch (err) {
      setError(err.message || 'Unable to create workout plan.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header>
        <p className="font-label text-label-md uppercase text-on-surface-variant">Admin Console</p>
        <h1 className="font-headline text-display-md-mobile md:text-headline-lg text-on-surface">
          Workout Plans
        </h1>
      </header>

      {error && <ErrorState message={error} onRetry={load} />}

      <form onSubmit={handleCreate} className="border border-outline rounded-sm bg-surface p-gutter-lg grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
        <input
          type="text"
          required
          placeholder="Plan title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
        />
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
        >
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
        <Button type="submit" variant="primary" disabled={submitting} className="px-gutter-lg py-gutter-sm">
          {submitting ? 'Creating...' : 'Create Workout Plan'}
        </Button>
        <input
          type="text"
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="md:col-span-3 border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
        />
      </form>

      {loading ? (
        <LoadingState message="Loading workout plans..." />
      ) : plans.length === 0 ? (
        <div className="border border-outline rounded-sm bg-surface p-gutter-xl text-center font-body text-body-md text-on-surface-variant">
          No workout plans created yet.
        </div>
      ) : (
        <div className="border border-outline rounded-sm bg-surface divide-y divide-outline">
          {plans.map((p) => (
            <div key={p._id} className="p-gutter-lg flex items-center justify-between gap-gutter-md">
              <div>
                <p className="font-body text-body-md font-medium text-on-surface">{p.title}</p>
                <p className="font-body text-body-sm text-on-surface-variant">{p.description || '—'}</p>
              </div>
              <span className="font-label text-label-sm uppercase">{p.difficulty}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
