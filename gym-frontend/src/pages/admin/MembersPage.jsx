import { useCallback, useEffect, useState } from 'react';
import Button from '../../components/ui/Button';
import { ErrorState, LoadingState } from '../../components/common/StatusFeedback';
import {
  fetchAdminMemberDetail,
  fetchAdminMembers,
  updateAdminMemberStatus,
} from '../../services/api';
import { formatINRFromPaise } from '../../utils/formatters';

const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString('en-IN', { dateStyle: 'medium' }) : '—';

export default function MembersPage() {
  const [members, setMembers] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [membershipFilter, setMembershipFilter] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedDetail, setSelectedDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const loadMembers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchAdminMembers({
        page,
        limit: 10,
        ...(search.trim() ? { search: search.trim() } : {}),
        ...(statusFilter ? { status: statusFilter } : {}),
        ...(membershipFilter ? { membershipStatus: membershipFilter } : {}),
      });
      setMembers(data?.members || []);
      setPagination(
        data?.pagination || { page: 1, limit: 10, total: 0, totalPages: 1 }
      );
    } catch (err) {
      setError(err.message || 'Unable to load members.');
    } finally {
      setLoading(false);
    }
  }, [page, search, statusFilter, membershipFilter]);

  useEffect(() => {
    loadMembers();
  }, [loadMembers]);

  const handleViewDetail = async (id) => {
    setDetailLoading(true);
    try {
      const detail = await fetchAdminMemberDetail(id);
      setSelectedDetail(detail);
    } catch (err) {
      setError(err.message || 'Unable to load member details.');
    } finally {
      setDetailLoading(false);
    }
  };

  const handleToggleStatus = async (member) => {
    const nextStatus = member.status === 'active' ? 'suspended' : 'active';
    const confirmed = window.confirm(
      `Are you sure you want to set ${member.name}'s account status to "${nextStatus}"?`
    );
    if (!confirmed) return;

    try {
      await updateAdminMemberStatus(member._id, nextStatus);
      await loadMembers();
      if (selectedDetail?.member?._id === member._id) {
        await handleViewDetail(member._id);
      }
    } catch (err) {
      setError(err.message || 'Unable to update member status.');
    }
  };

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header className="flex flex-col gap-gutter-xs">
        <p className="font-label text-label-md uppercase text-on-surface-variant">
          Admin Console
        </p>
        <h1 className="font-headline text-display-md-mobile md:text-headline-lg text-on-surface">
          Member Management
        </h1>
      </header>

      {/* Search & Filters */}
      <section className="border border-outline rounded-sm bg-surface p-gutter-lg grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
        <input
          type="search"
          aria-label="Search members by name or email"
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
          placeholder="Search name or email..."
          className="border border-outline rounded-sm bg-surface px-gutter-md py-gutter-sm font-body text-body-sm text-on-surface focus:outline-none focus:border-black"
        />

        <select
          aria-label="Filter by account status"
          value={statusFilter}
          onChange={(e) => {
            setPage(1);
            setStatusFilter(e.target.value);
          }}
          className="border border-outline rounded-sm bg-surface px-gutter-md py-gutter-sm font-body text-body-sm text-on-surface focus:outline-none focus:border-black"
        >
          <option value="">All Account Statuses</option>
          <option value="active">Active</option>
          <option value="suspended">Suspended</option>
        </select>

        <select
          aria-label="Filter by membership status"
          value={membershipFilter}
          onChange={(e) => {
            setPage(1);
            setMembershipFilter(e.target.value);
          }}
          className="border border-outline rounded-sm bg-surface px-gutter-md py-gutter-sm font-body text-body-sm text-on-surface focus:outline-none focus:border-black"
        >
          <option value="">All Memberships</option>
          <option value="active">Active Membership</option>
          <option value="expired">Expired Membership</option>
          <option value="cancelled">Cancelled Membership</option>
          <option value="none">No Membership</option>
        </select>
      </section>

      {error && <ErrorState message={error} onRetry={loadMembers} />}

      {loading ? (
        <LoadingState message="Loading members..." />
      ) : members.length === 0 ? (
        <div className="border border-outline rounded-sm bg-surface p-gutter-xl text-center font-body text-body-md text-on-surface-variant">
          No members match the current filters.
        </div>
      ) : (
        <section className="border border-outline rounded-sm bg-surface overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead className="bg-surface-container border-b border-outline">
              <tr>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">
                  Member
                </th>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">
                  Account
                </th>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">
                  Membership
                </th>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">
                  Joined
                </th>
                <th className="px-gutter-lg py-gutter-sm font-label text-label-md uppercase text-on-surface-variant">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {members.map((member) => (
                <tr key={member._id}>
                  <td className="px-gutter-lg py-gutter-sm">
                    <p className="font-body text-body-md font-medium text-on-surface">
                      {member.name}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {member.email}
                    </p>
                  </td>
                  <td className="px-gutter-lg py-gutter-sm font-label text-label-sm uppercase text-on-surface">
                    {member.status}
                  </td>
                  <td className="px-gutter-lg py-gutter-sm font-body text-body-sm text-on-surface-variant capitalize">
                    {member.latestMembership
                      ? `${member.latestMembership.planSnapshot?.name || 'Plan'} (${member.latestMembership.status})`
                      : 'None'}
                  </td>
                  <td className="px-gutter-lg py-gutter-sm font-body text-body-sm text-on-surface-variant">
                    {formatDate(member.createdAt)}
                  </td>
                  <td className="px-gutter-lg py-gutter-sm flex items-center gap-gutter-sm">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => handleViewDetail(member._id)}
                      className="px-gutter-sm py-gutter-xs"
                    >
                      Details
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => handleToggleStatus(member)}
                      className="px-gutter-sm py-gutter-xs"
                    >
                      {member.status === 'active' ? 'Suspend' : 'Activate'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {/* Pagination */}
      <div className="flex items-center justify-between gap-gutter-md">
        <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
          Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
        </p>
        <div className="flex items-center gap-gutter-sm">
          <Button
            type="button"
            variant="secondary"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-gutter-md py-gutter-xs"
          >
            Previous
          </Button>
          <Button
            type="button"
            variant="secondary"
            disabled={page >= pagination.totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-gutter-md py-gutter-xs"
          >
            Next
          </Button>
        </div>
      </div>

      {/* Member Detail Panel */}
      {(detailLoading || selectedDetail) && (
        <section className="border border-outline rounded-sm bg-surface p-gutter-xl flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-on-surface">
              Member Details
            </h2>
            <Button
              type="button"
              variant="secondary"
              onClick={() => setSelectedDetail(null)}
              className="px-gutter-md py-gutter-xs"
            >
              Close
            </Button>
          </div>
          {detailLoading ? (
            <LoadingState message="Loading member details..." />
          ) : (
            <div className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                <div>
                  <p className="font-label text-label-sm uppercase text-on-surface-variant">
                    Name
                  </p>
                  <p className="font-body text-body-md text-on-surface">
                    {selectedDetail.member.name}
                  </p>
                </div>
                <div>
                  <p className="font-label text-label-sm uppercase text-on-surface-variant">
                    Email
                  </p>
                  <p className="font-body text-body-md text-on-surface">
                    {selectedDetail.member.email}
                  </p>
                </div>
                <div>
                  <p className="font-label text-label-sm uppercase text-on-surface-variant">
                    Phone
                  </p>
                  <p className="font-body text-body-md text-on-surface">
                    {selectedDetail.member.phone || 'Not provided'}
                  </p>
                </div>
              </div>

              <div className="pt-gutter-md border-t border-outline">
                <h3 className="font-label text-label-md uppercase text-on-surface-variant mb-gutter-sm">
                  Membership History
                </h3>
                {selectedDetail.memberships.length === 0 ? (
                  <p className="font-body text-body-sm text-on-surface-variant">
                    No memberships on record.
                  </p>
                ) : (
                  <ul className="divide-y divide-outline">
                    {selectedDetail.memberships.map((m) => (
                      <li
                        key={m._id}
                        className="py-gutter-xs flex items-center justify-between text-body-sm"
                      >
                        <span>
                          {m.planSnapshot?.name || 'Plan'} (
                          {m.planSnapshot?.priceInPaise != null
                            ? formatINRFromPaise(m.planSnapshot.priceInPaise)
                            : '—'}
                          )
                        </span>
                        <span className="uppercase font-label text-label-sm">
                          {m.status} · {formatDate(m.startDate)} – {formatDate(m.endDate)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
