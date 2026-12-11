import { useState } from 'react';
import Button from '../../components/ui/Button';
import { WORKOUT_TRACKS } from '../../data/publicContent';

export default function WorkoutPage() {
  const [activeKey, setActiveKey] = useState(WORKOUT_TRACKS[0].key);
  const activeTrack =
    WORKOUT_TRACKS.find((track) => track.key === activeKey) || WORKOUT_TRACKS[0];

  return (
    <>
      <section className="py-section border-b border-outline bg-surface-container">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="flex flex-col gap-gutter-md max-w-3xl">
            <p className="font-label text-label-md uppercase text-on-surface-variant">
              Training Disciplines
            </p>
            <h1 className="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
              Four core tracks, structured around clear goals.
            </h1>
            <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty">
              Explore our four primary workout categories below. Individualized workout plans are assigned to members inside the member portal.
            </p>
          </div>
        </div>
      </section>

      <section className="py-section lg:py-section-lg border-b border-outline">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch"
            role="tablist"
            aria-label="Workout categories"
          >
            {WORKOUT_TRACKS.map((track) => {
              const isSelected = track.key === activeKey;
              return (
                <button
                  key={track.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveKey(track.key)}
                  className={`text-left p-gutter-lg rounded-sm border flex flex-col gap-gutter-xs transition-colors duration-state-change ${
                    isSelected
                      ? 'border-primary bg-primary text-on-primary'
                      : 'border-outline bg-surface text-on-surface hover:border-outline-strong'
                  }`}
                >
                  <span
                    className={`font-label text-label-md uppercase ${
                      isSelected ? 'text-off-white' : 'text-on-surface-variant'
                    }`}
                  >
                    {track.trackLabel}
                  </span>
                  <span className="font-title text-title-lg">{track.title}</span>
                  <span
                    className={`font-body text-body-sm ${
                      isSelected ? 'text-off-white' : 'text-on-surface-variant'
                    }`}
                  >
                    {track.summary}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Track Overview Panel */}
          <div
            role="tabpanel"
            className="border border-outline rounded-sm bg-surface p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-gutter-md border-b border-outline pb-gutter-md">
              <div>
                <p className="font-label text-label-md uppercase text-on-surface-variant">
                  {activeTrack.sessionSubtitle}
                </p>
                <h2 className="font-headline text-headline-md text-on-surface mt-gutter-xs">
                  {activeTrack.sessionTitle}
                </h2>
              </div>
              <span className="font-mono text-mono-md text-on-surface-variant">
                {activeTrack.meta}
              </span>
            </div>

            <p className="font-body text-body-md text-on-surface-variant max-w-3xl">
              {activeTrack.description}
            </p>

            <div className="w-full overflow-x-auto border border-outline rounded-sm">
              <table className="w-full text-left border-collapse min-w-[480px]">
                <thead className="bg-surface-container border-b border-outline">
                  <tr>
                    <th className="px-gutter-lg py-gutter-md font-label text-label-md uppercase text-on-surface-variant">
                      Exercise
                    </th>
                    <th className="px-gutter-lg py-gutter-md font-label text-label-md uppercase text-on-surface-variant">
                      Sets × Reps
                    </th>
                    <th className="px-gutter-lg py-gutter-md font-label text-label-md uppercase text-on-surface-variant">
                      Rest
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline font-body text-body-md">
                  {activeTrack.exercises.map((exercise) => (
                    <tr key={exercise.name}>
                      <td className="px-gutter-lg py-gutter-md text-on-surface">
                        {exercise.name}
                      </td>
                      <td className="px-gutter-lg py-gutter-md tabular-nums">
                        {exercise.setsReps}
                      </td>
                      <td className="px-gutter-lg py-gutter-md tabular-nums text-on-surface-variant">
                        {exercise.rest}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pt-gutter-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <p className="font-body text-body-sm text-on-surface-variant">
                Note: Sample outlines are introductory informational examples only and do not constitute personalized medical or fitness prescriptions.
              </p>
              <Button to="/membership" variant="primary" className="w-fit">
                Join Now
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
