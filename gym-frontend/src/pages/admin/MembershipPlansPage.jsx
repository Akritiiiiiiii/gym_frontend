import { useCallback, useEffect, useState } from 'react';
import Button from '../../components/ui/Button';
import { ErrorState, LoadingState } from '../../components/common/StatusFeedback';
import {
  createAdminPlan,
  deleteAdminPlan,
  fetchAdminPlans,
  updateAdminPlan,
} from '../../services/api';
import { formatINRFromPaise } from '../../utils/formatters';

const emptyForm = {
  name: '',
  durationMonths: 1,
  priceInRupees: '',
  description: '',
  benefitsText: '',
  displayOrder: 0,
  isActive: true,
};

export default function MembershipPlansPage() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  const loadPlans = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchAdminPlans();
      setPlans(data);
    } catch (err) {
      setError(err.message || 'Unable to load membership plans.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPlans();
  }, [loadPlans]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
    setError('');
    setSuccess('');
  };

  const openEdit = (plan) => {
    setEditingId(plan._id);
    setForm({
      name: plan.name,
      durationMonths: plan.durationMonths,
      priceInRupees: Math.round(plan.priceInPaise / 100),
      description: plan.description || '',
      benefitsText: (plan.benefits || []).join('\n'),
      displayOrder: plan.displayOrder ?? 0,
      isActive: Boolean(plan.isActive),
    });
    setShowForm(true);
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const rupees = Number(form.priceInRupees);
    if (!Number.isFinite(rupees) || rupees < 0) {
      setError('Please enter a valid non-negative price in INR.');
      return;
    }

    const payload = {
      name: form.name.trim(),
      durationMonths: Number(form.durationMonths),
      priceInPaise: Math.round(rupees * 100),
      description: form.description.trim(),
      benefits: form.benefitsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      displayOrder: Number(form.displayOrder) || 0,
      isActive: Boolean(form.isActive),
    };

    setSubmitting(true);
    try {
      if (editingId) {
        await updateAdminPlan(editingId, payload);
        setSuccess('Membership plan updated.');
      } else {
        await createAdminPlan(payload);
        setSuccess('Membership plan created.');
      }
      setShowForm(false);
      setEditingId(null);
      await loadPlans();
    } catch (err) {
      const fieldMsg =
        Array.isArray(err.errors) && err.errors.length > 0
          ? err.errors.map((item) => item.message).join(' ')
          : '';
      setError(fieldMsg || err.message || 'Unable to save membership plan.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleActive = async (plan) => {
    const nextActive = !plan.isActive;
    const confirmed = window.confirm(
      `Are you sure you want to ${nextActive ? 'activate' : 'deactivate'} "${plan.name}"?`
    );
    if (!confirmed) return;

    setError('');
    setSuccess('');
    try {
      await updateAdminPlan(plan._id, { isActive: nextActive });
      setSuccess(`Plan "${plan.name}" ${nextActive ? 'activated' : 'deactivated'}.`);
      await loadPlans();
    } catch (err) {
      setError(err.message || 'Unable to update plan status.');
    }
  };

  const handleDelete = async (plan) => {
    const confirmed = window.confirm(
      `Delete "${plan.name}"? Plans referenced by existing memberships cannot be deleted.`
    );
    if (!confirmed) return;

    setError('');
    setSuccess('');
    try {
      await deleteAdminPlan(plan._id);
      setSuccess(`Plan "${plan.name}" deleted.`);
      await loadPlans();
    } catch (err) {
      setError(err.message || 'Unable to delete plan.');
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
            Membership Plans
          </h1>
        </div>
        <Button type="button" variant="primary" onClick={openCreate} className="px-gutter-lg py-gutter-xs">
          Add Plan
        </Button>
      </header>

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
              {editingId ? 'Edit Plan' : 'New Membership Plan'}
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label className="font-label text-label-md text-on-surface">Plan Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label className="font-label text-label-md text-on-surface">Duration (Months)</label>
              <input
                type="number"
                min={1}
                max={60}
                required
                value={form.durationMonths}
                onChange={(e) => setForm({ ...form, durationMonths: e.target.value })}
                className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label className="font-label text-label-md text-on-surface">Price (INR ₹)</label>
              <input
                type="number"
                min={0}
                required
                value={form.priceInRupees}
                onChange={(e) => setForm({ ...form, priceInRupees: e.target.value })}
                className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
              />
            </div>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label className="font-label text-label-md text-on-surface">Description</label>
            <textarea
              rows={2}
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
            />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label className="font-label text-label-md text-on-surface">
              Benefits (one per line)
            </label>
            <textarea
              rows={3}
              value={form.benefitsText}
              onChange={(e) => setForm({ ...form, benefitsText: e.target.value })}
              className="border border-outline rounded-sm px-gutter-md py-gutter-sm font-body text-body-sm"
            />
          </div>

          <div className="flex items-center gap-gutter-lg">
            <label className="flex items-center gap-gutter-xs font-body text-body-sm">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              />
              Active (visible on public website)
            </label>
          </div>

          <div>
            <Button type="submit" variant="primary" disabled={submitting} className="px-gutter-xl py-gutter-sm">
              {submitting ? 'Saving...' : editingId ? 'Save Changes' : 'Create Plan'}
            </Button>
          </div>
        </form>
      )}

      {loading ? (
        <LoadingState message="Loading membership plans..." />
      ) : plans.length === 0 ? (
        <div className="border border-outline rounded-sm bg-surface p-gutter-xl text-center font-body text-body-md text-on-surface-variant">
          No membership plans found.
        </div>
      ) : (
        <section className="border border-outline rounded-sm bg-surface overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead className="bg-surface-container border-b border-outline">
              <tr>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">
                  Plan
                </th>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">
                  Duration
                </th>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">
                  Price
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
              {plans.map((plan) => (
                <tr key={plan._id}>
                  <td className="px-gutter-lg py-gutter-sm">
                    <p className="font-body text-body-md font-medium text-on-surface">
                      {plan.name}
                    </p>
                    <p className="font-mono text-mono-md text-on-surface-variant">
                      {plan.slug}
                    </p>
                  </td>
                  <td className="px-gutter-lg py-gutter-sm font-body text-body-sm text-on-surface tabular-nums">
                    {plan.durationMonths} {plan.durationMonths === 1 ? 'month' : 'months'}
                  </td>
                  <td className="px-gutter-lg py-gutter-sm font-body text-body-md font-medium text-on-surface tabular-nums">
                    {formatINRFromPaise(plan.priceInPaise)}
                  </td>
                  <td className="px-gutter-lg py-gutter-sm font-label text-label-sm uppercase">
                    {plan.isActive ? 'Active' : 'Inactive'}
                  </td>
                  <td className="px-gutter-lg py-gutter-sm flex items-center gap-gutter-sm">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => openEdit(plan)}
                      className="px-gutter-sm py-gutter-xs"
                    >
                      Edit
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => handleToggleActive(plan)}
                      className="px-gutter-sm py-gutter-xs"
                    >
                      {plan.isActive ? 'Deactivate' : 'Activate'}
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => handleDelete(plan)}
                      className="px-gutter-sm py-gutter-xs"
                    >
                      Delete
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
