import { useCallback, useEffect, useState } from 'react';
import { ErrorState, LoadingState } from '../../components/common/StatusFeedback';
import { fetchAdminAttendance } from '../../services/api';

export default function AttendancePage() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setRecords(await fetchAdminAttendance());
    } catch (err) {
      setError(err.message || 'Unable to load attendance logs.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header>
        <p className="font-label text-label-md uppercase text-on-surface-variant">Admin Console</p>
        <h1 className="font-headline text-display-md-mobile md:text-headline-lg text-on-surface">
          Attendance Logs
        </h1>
      </header>

      {error && <ErrorState message={error} onRetry={load} />}
      {loading ? (
        <LoadingState message="Loading attendance..." />
      ) : records.length === 0 ? (
        <div className="border border-outline rounded-sm bg-surface p-gutter-xl text-center font-body text-body-md text-on-surface-variant">
          No attendance records found.
        </div>
      ) : (
        <div className="border border-outline rounded-sm bg-surface overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container border-b border-outline">
              <tr>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">Member</th>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">Date</th>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {records.map((r) => (
                <tr key={r._id}>
                  <td className="px-gutter-lg py-gutter-sm font-body text-body-md">{r.userId?.name || 'Member'}</td>
                  <td className="px-gutter-lg py-gutter-sm font-mono text-mono-md">{r.dateKey}</td>
                  <td className="px-gutter-lg py-gutter-sm font-label text-label-sm uppercase">{r.status.replace('_', ' ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
