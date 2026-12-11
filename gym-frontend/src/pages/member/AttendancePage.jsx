import { useCallback, useEffect, useState } from 'react';
import { ErrorState, LoadingState } from '../../components/common/StatusFeedback';
import { fetchMemberAttendance } from '../../services/api';

const formatTime = (value) =>
  value
    ? new Date(value).toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      })
    : '—';

export default function AttendancePage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadAttendance = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchMemberAttendance();
      setData(result);
    } catch (err) {
      setError(err.message || 'Unable to load attendance history.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAttendance();
  }, [loadAttendance]);

  if (loading) return <LoadingState message="Loading attendance history..." />;
  if (error) return <ErrorState message={error} onRetry={loadAttendance} />;

  const records = data?.records || [];
  const summary = data?.summary || {
    totalSessions: 0,
    currentMonthSessions: 0,
  };

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header className="flex flex-col gap-gutter-xs">
        <p className="font-label text-label-md uppercase text-on-surface-variant">
          Member Portal
        </p>
        <h1 className="font-headline text-display-md-mobile md:text-headline-lg text-on-surface">
          Attendance History
        </h1>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
        <div className="border border-outline rounded-sm bg-surface p-gutter-lg">
          <p className="font-label text-label-md uppercase text-on-surface-variant">
            This Month
          </p>
          <p className="font-headline text-headline-lg text-on-surface tabular-nums">
            {summary.currentMonthSessions} sessions
          </p>
        </div>
        <div className="border border-outline rounded-sm bg-surface p-gutter-lg">
          <p className="font-label text-label-md uppercase text-on-surface-variant">
            All Time
          </p>
          <p className="font-headline text-headline-lg text-on-surface tabular-nums">
            {summary.totalSessions} sessions
          </p>
        </div>
      </section>

      {records.length === 0 ? (
        <div className="border border-outline rounded-sm bg-surface p-gutter-xl">
          <h2 className="font-headline text-headline-md text-on-surface mb-gutter-xs">
            No attendance records yet
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Your gym check-in and check-out history will appear here once recorded.
          </p>
        </div>
      ) : (
        <div className="border border-outline rounded-sm bg-surface p-gutter-xl overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="border-b border-outline">
              <tr>
                <th className="py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">
                  Date
                </th>
                <th className="py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">
                  Check-In
                </th>
                <th className="py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">
                  Check-Out
                </th>
                <th className="py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {records.map((rec) => (
                <tr key={rec._id}>
                  <td className="py-gutter-sm font-mono text-mono-md text-on-surface">
                    {rec.dateKey}
                  </td>
                  <td className="py-gutter-sm font-body text-body-sm text-on-surface tabular-nums">
                    {formatTime(rec.checkInTime)}
                  </td>
                  <td className="py-gutter-sm font-body text-body-sm text-on-surface tabular-nums">
                    {formatTime(rec.checkOutTime)}
                  </td>
                  <td className="py-gutter-sm font-label text-label-sm uppercase text-on-surface">
                    {rec.status.replace('_', ' ')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
