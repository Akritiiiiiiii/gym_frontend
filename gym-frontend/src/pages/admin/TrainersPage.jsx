import { useCallback, useEffect, useState } from 'react';
import Button from '../../components/ui/Button';
import { ErrorState, LoadingState } from '../../components/common/StatusFeedback';
import {
  createAdminTrainer,
  fetchAdminTrainers,
  updateAdminTrainer,
} from '../../services/api';

const emptyForm = {
  name: '',
  photoUrl: '',
  specializationsText: '',
  experienceYears: 0,
  certificationsText: '',
  bio: '',
  isActive: true,
};

export default function TrainersPage() {
  const [trainers, setTrainers] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  const loadTrainers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchAdminTrainers({
        ...(search.trim() ? { search: search.trim() } : {}),
        ...(statusFilter ? { status: statusFilter } : {}),
      });
      setTrainers(data);
    } catch (err) {
      setError(err.message || 'Unable to load trainers.');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    loadTrainers();
  }, [loadTrainers]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
    setError('');
    setSuccess('');
  };

  const openEdit = (trainer) => {
    setEditingId(trainer._id);
    setForm({
      name: trainer.name,
      photoUrl: trainer.photoUrl || '',
      specializationsText: (trainer.specializations || []).join(', '),
      experienceYears: trainer.experienceYears ?? 0,
      certificationsText: (trainer.certifications || []).join(', '),
      bio: trainer.bio || '',
      isActive: Boolean(trainer.isActive),
    });
    setShowForm(true);
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const specializations = form.specializationsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (specializations.length === 0) {
      setError('Please enter at least one specialization.');
      return;
    }

    const payload = {
      name: form.name.trim(),
      photoUrl: form.photoUrl.trim(),
      specializations,
      experienceYears: Number(form.experienceYears) || 0,
      certifications: form.certificationsText
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean),
      bio: form.bio.trim(),
      isActive: Boolean(form.isActive),
    };

    setSubmitting(true);
    try {
      if (editingId) {
        await updateAdminTrainer(editingId, payload);
        setSuccess('Trainer profile updated.');
      } else {
        await createAdminTrainer(payload);
        setSuccess('Trainer profile created.');
      }
      setShowForm(false);
      setEditingId(null);
      await loadTrainers();
    } catch (err) {
      const fieldMsg =
        Array.isArray(err.errors) && err.errors.length > 0
          ? err.errors.map((item) => item.message).join(' ')
          : '';
      setError(fieldMsg || err.message || 'Unable to save trainer profile.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleActive = async (trainer) => {
    const nextActive = !trainer.isActive;
    const confirmed = window.confirm(
      `Are you sure you want to ${nextActive ? 'activate' : 'deactivate'} "${trainer.name}"?`
    );
    if (!confirmed) return;

    setError('');
    setSuccess('');
    try {
      await updateAdminTrainer(trainer._id, { isActive: nextActive });
      setSuccess(`Trainer "${trainer.name}" ${nextActive ? 'activated' : 'deactivated'}.`);
      await loadTrainers();
    } catch (err) {
      setError(err.message || 'Unable to update trainer status.');
    }
  };

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <p className="font-label text-label-md uppercase text-on-surface-variant">
            Admin Console
          </p>
          <h1 className="font-headline text-display-md-mobile md:text-headline-lg text-on-surface">
            Trainer Management
          </h1>
        </div>
        <Button type="button" variant="primary" onClick={openCreate} className="px-gutter-lg py-gutter-xs">
          Add Trainer
        </Button>
      </header>

      <section className="border border-outline rounded-sm bg-surface p-gutter-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        <input
          type="search"
          aria-label="Search trainers by name or specialization"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name or specialization..."
          className="border border-outline rounded-sm bg-surface px-gutter-md py-gutter-sm font-body text-body-sm text-on-surface focus:outline-none focus:border-black"
        />
        <select
          aria-label="Filter trainers by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-outline rounded-sm bg-surface px-gutter-md py-gutter-sm font-body text-body-sm text-on-surface focus:outline-none focus:border-black"
        >
          <option value="">All Trainers</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </section>

      {error && <ErrorState message={error} />}
      {success && (
        <div
          role="status"
          className="border border-success rounded-sm bg-success-container text-on-success-container p-gutter-md font-body text-body-sm"
        >
          {success}
        </div>
      )}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="border border-outline rounded-sm bg-surface p-gutter-xl flex flex-col gap-gutter-md"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-on-surface">
              {editingId ? 'Edit Trainer' : 'New Trainer Profile'}
            </h2>
            <Button
              type="button"
              variant="secondary"
              onClick={() => setShowForm(false)}
              className="px-gutter-md py-gutter-xs"
            >
              Cancel
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label className="font-label text-label-md text-on-surface">Full Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label className="font-label text-label-md text-on-surface">Experience (Years)</label>
              <input
                type="number"
                min={0}
                max={60}
                step="0.5"
                required
                value={form.experienceYears}
                onChange={(e) => setForm({ ...form, experienceYears: e.target.value })}
                className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label className="font-label text-label-md text-on-surface">
                Specializations (comma-separated)
              </label>
              <input
                type="text"
                required
                placeholder="Strength, Conditioning"
                value={form.specializationsText}
                onChange={(e) => setForm({ ...form, specializationsText: e.target.value })}
                className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label className="font-label text-label-md text-on-surface">
                Certifications (comma-separated, optional)
              </label>
              <input
                type="text"
                value={form.certificationsText}
                onChange={(e) => setForm({ ...form, certificationsText: e.target.value })}
                className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
              />
            </div>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label className="font-label text-label-md text-on-surface">
              Photo URL (optional)
            </label>
            <input
              type="url"
              value={form.photoUrl}
              onChange={(e) => setForm({ ...form, photoUrl: e.target.value })}
              className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
            />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label className="font-label text-label-md text-on-surface">Biography</label>
            <textarea
              rows={3}
              required
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
            />
          </div>

          <label className="flex items-center gap-gutter-xs font-body text-body-sm">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
            />
            Active (visible on public Trainers page)
          </label>

          <div>
            <Button type="submit" variant="primary" disabled={submitting} className="px-gutter-xl py-gutter-sm">
              {submitting ? 'Saving...' : editingId ? 'Save Changes' : 'Create Trainer'}
            </Button>
          </div>
        </form>
      )}

      {loading ? (
        <LoadingState message="Loading trainers..." />
      ) : trainers.length === 0 ? (
        <div className="border border-outline rounded-sm bg-surface p-gutter-xl text-center font-body text-body-md text-on-surface-variant">
          No trainer profiles found.
        </div>
      ) : (
        <section className="border border-outline rounded-sm bg-surface overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead className="bg-surface-container border-b border-outline">
              <tr>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">
                  Trainer
                </th>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">
                  Specializations
                </th>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">
                  Experience
                </th>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">
                  Status
                </th>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {trainers.map((trainer) => (
                <tr key={trainer._id}>
                  <td className="px-gutter-lg py-gutter-sm font-body text-body-md font-medium text-on-surface">
                    {trainer.name}
                  </td>
                  <td className="px-gutter-lg py-gutter-sm font-body text-body-sm text-on-surface-variant">
                    {(trainer.specializations || []).join(', ')}
                  </td>
                  <td className="px-gutter-lg py-gutter-sm font-body text-body-sm text-on-surface tabular-nums">
                    {trainer.experienceYears} yrs
                  </td>
                  <td className="px-gutter-lg py-gutter-sm font-label text-label-sm uppercase">
                    {trainer.isActive ? 'Active' : 'Inactive'}
                  </td>
                  <td className="px-gutter-lg py-gutter-sm flex items-center gap-gutter-sm">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => openEdit(trainer)}
                      className="px-gutter-sm py-gutter-xs"
                    >
                      Edit
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => handleToggleActive(trainer)}
                      className="px-gutter-sm py-gutter-xs"
                    >
                      {trainer.isActive ? 'Deactivate' : 'Activate'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
