import { useCallback, useEffect, useState } from 'react';
import Button from '../../components/ui/Button';
import { ErrorState, LoadingState } from '../../components/common/StatusFeedback';
import {
  fetchMemberNotifications,
  markAllMemberNotificationsRead,
  markMemberNotificationRead,
} from '../../services/api';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadNotifications = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchMemberNotifications();
      setNotifications(data?.notifications || []);
      setUnreadCount(data?.unreadCount ?? 0);
    } catch (err) {
      setError(err.message || 'Unable to load notifications.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const handleMarkRead = async (id) => {
    try {
      await markMemberNotificationRead(id);
      setNotifications((prev) =>
        prev.map((item) => (item._id === id ? { ...item, isRead: true } : item))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch (err) {
      setError(err.message || 'Unable to mark notification as read.');
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await markAllMemberNotificationsRead();
      setNotifications((prev) => prev.map((item) => ({ ...item, isRead: true })));
      setUnreadCount(0);
    } catch (err) {
      setError(err.message || 'Unable to mark all notifications as read.');
    }
  };

  if (loading) return <LoadingState message="Loading notifications..." />;
  if (error) return <ErrorState message={error} onRetry={loadNotifications} />;

  return (
    <div className="flex flex-col gap-gutter-xl">
      <header className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <p className="font-label text-label-md uppercase text-on-surface-variant">
            Member Portal
          </p>
          <h1 className="font-headline text-display-md-mobile md:text-headline-lg text-on-surface">
            Notifications ({unreadCount} unread)
          </h1>
        </div>

        {unreadCount > 0 && (
          <Button
            type="button"
            variant="secondary"
            onClick={handleMarkAllRead}
            className="px-gutter-lg py-gutter-xs"
          >
            Mark All Read
          </Button>
        )}
      </header>

      {notifications.length === 0 ? (
        <div className="border border-outline rounded-sm bg-surface p-gutter-xl">
          <h2 className="font-headline text-headline-md text-on-surface mb-gutter-xs">
            No notifications
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            You are all caught up. Updates about your membership, workouts, and announcements will appear here.
          </p>
        </div>
      ) : (
        <ul className="border border-outline rounded-sm bg-surface divide-y divide-outline">
          {notifications.map((item) => (
            <li
              key={item._id}
              className="p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm">
                  <span className="font-body text-body-md font-medium text-on-surface">
                    {item.title}
                  </span>
                  {!item.isRead && (
                    <span className="px-gutter-xs py-0.5 bg-black text-white font-label text-label-sm uppercase rounded-sm">
                      New
                    </span>
                  )}
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {item.message}
                </p>
              </div>

              {!item.isRead && (
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => handleMarkRead(item._id)}
                  className="px-gutter-md py-gutter-xs shrink-0"
                >
                  Mark Read
                </Button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
