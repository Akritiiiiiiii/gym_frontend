import { useCallback, useEffect, useState } from 'react';
import Button from '../../components/ui/Button';
import TrainerCard from '../../components/common/TrainerCard';
import { ErrorState, LoadingState } from '../../components/common/StatusFeedback';
import { fetchTrainers } from '../../services/api';

export default function TrainersPage() {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadTrainers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchTrainers();
      setTrainers(data);
    } catch (err) {
      setError(err.message || 'Unable to load trainers.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTrainers();
  }, [loadTrainers]);

  return (
    <>
      <section className="py-section border-b border-outline bg-surface-container">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="flex flex-col gap-gutter-md max-w-3xl">
            <p className="font-label text-label-md uppercase text-on-surface-variant">
              Coaching Team
            </p>
            <h1 className="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
              Experienced coaches, focused on your form and longevity.
            </h1>
            <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty">
              Members are paired with coaches through the portal for structured workout assignments and nutrition guidance. Profiles below are placeholders until confirmed trainer details are added.
            </p>
          </div>
        </div>
      </section>

      <section className="py-section lg:py-section-lg border-b border-outline">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          {loading ? (
            <LoadingState message="Loading trainers..." />
          ) : error ? (
            <ErrorState message={error} onRetry={loadTrainers} />
          ) : trainers.length === 0 ? (
            <div className="border border-outline rounded-sm bg-surface p-gutter-xl text-center font-body text-body-md text-on-surface-variant">
              No trainer profiles have been published yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
              {trainers.map((trainer) => (
                <TrainerCard
                  key={trainer._id || trainer.id}
                  trainer={trainer}
                  showAction
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-section bg-surface-container">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-on-surface">
              Ready to begin training?
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Compare our Monthly, Half Yearly, and Annual memberships.
            </p>
          </div>
          <Button to="/membership" variant="primary" className="px-gutter-xl py-gutter-md">
            Explore Memberships
          </Button>
        </div>
      </section>
    </>
  );
}
