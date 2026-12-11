import { useCallback, useEffect, useState } from 'react';
import Button from '../../components/ui/Button';
import { ErrorState, LoadingState } from '../../components/common/StatusFeedback';
import {
  fetchAdminAuditLogs,
  fetchAdminSettings,
  updateAdminSettings,
} from '../../services/api';

export default function SettingsPage() {
  const [settings, setSettings] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [s, l] = await Promise.all([fetchAdminSettings(), fetchAdminAuditLogs()]);
      setSettings(s);
      setLogs(l);
    } catch (err) {
      setError(err.message || 'Unable to load settings.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      const updated = await updateAdminSettings({
        address: settings.address,
        phone: settings.phone,
        email: settings.email,
        operatingHours: settings.operatingHours,
        requireActiveMembershipForCheckIn: settings.requireActiveMembershipForCheckIn,
      });
      setSettings(updated);
      setSuccess('Gym settings updated.');
    } catch (err) {
      setError(err.message || 'Unable to update settings.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingState message="Loading settings..." />;

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header>
        <p className="font-label text-label-md uppercase text-on-surface-variant">Admin Console</p>
        <h1 className="font-headline text-display-md-mobile md:text-headline-lg text-on-surface">
          Gym Settings &amp; Audit Logs
        </h1>
      </header>

      {error && <ErrorState message={error} onRetry={load} />}
      {success && (
        <div role="status" className="border border-success rounded-sm bg-success-container text-on-success-container p-gutter-md font-body text-body-sm">
          {success}
        </div>
      )}

      {settings && (
        <form onSubmit={handleSave} className="border border-outline rounded-sm bg-surface p-gutter-xl flex flex-col gap-gutter-md">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <input
              type="text"
              placeholder="Address"
              value={settings.address || ''}
              onChange={(e) => setSettings({ ...settings, address: e.target.value })}
              className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
            />
            <input
              type="text"
              placeholder="Phone"
              value={settings.phone || ''}
              onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
              className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
            />
            <input
              type="text"
              placeholder="Email"
              value={settings.email || ''}
              onChange={(e) => setSettings({ ...settings, email: e.target.value })}
              className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
            />
            <input
              type="text"
              placeholder="Operating Hours"
              value={settings.operatingHours || ''}
              onChange={(e) => setSettings({ ...settings, operatingHours: e.target.value })}
              className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
            />
          </div>
          <label className="flex items-center gap-gutter-xs font-body text-body-sm">
            <input
              type="checkbox"
              checked={Boolean(settings.requireActiveMembershipForCheckIn)}
              onChange={(e) =>
                setSettings({ ...settings, requireActiveMembershipForCheckIn: e.target.checked })
              }
            />
            Require active membership for self-service check-in
          </label>
          <div>
            <Button type="submit" variant="primary" disabled={saving} className="px-gutter-xl py-gutter-sm">
              {saving ? 'Saving...' : 'Save Settings'}
            </Button>
          </div>
        </form>
      )}

      <section className="border border-outline rounded-sm bg-surface p-gutter-xl flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-md text-on-surface">Recent Audit Logs</h2>
        {logs.length === 0 ? (
          <p className="font-body text-body-sm text-on-surface-variant">No audit logs recorded yet.</p>
        ) : (
          <ul className="divide-y divide-outline">
            {logs.slice(0, 20).map((log) => (
              <li key={log._id} className="py-gutter-sm flex items-center justify-between gap-gutter-md text-body-sm">
                <span className="font-mono text-mono-md">{log.action}</span>
                <span className="text-on-surface-variant">
                  {log.actorUserId?.name || 'Admin'} · {log.targetCollection}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
