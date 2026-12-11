import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const normalizedError = {
      status: error.response?.status || 500,
      message:
        error.response?.data?.message ||
        error.message ||
        'Network error. Please try again.',
      code: error.response?.data?.code || 'REQUEST_FAILED',
      errors: error.response?.data?.errors || [],
    };
    return Promise.reject(normalizedError);
  }
);

export const checkApiHealth = async () => {
  const response = await api.get('/health');
  return response.data;
};

export const fetchMembershipPlans = async () => {
  const response = await api.get('/memberships/plans');
  return response.data?.data?.plans || [];
};

export const fetchTrainers = async () => {
  const response = await api.get('/trainers');
  return response.data?.data?.trainers || [];
};

export const registerUser = async (payload) => {
  const response = await api.post('/auth/register', payload);
  return response.data?.data?.user;
};

export const loginUser = async (payload) => {
  const response = await api.post('/auth/login', payload);
  return response.data?.data?.user;
};

export const logoutUser = async () => {
  const response = await api.post('/auth/logout');
  return response.data;
};

export const fetchCurrentUser = async () => {
  const response = await api.get('/auth/me');
  return response.data?.data?.user;
};

export const updateUserProfile = async (payload) => {
  const response = await api.patch('/auth/profile', payload);
  return response.data?.data?.user;
};

export const fetchMemberDashboard = async () => {
  const response = await api.get('/members/me/dashboard');
  return response.data?.data;
};

export const fetchMemberMembership = async () => {
  const response = await api.get('/members/me/membership');
  return response.data?.data;
};

export const fetchMemberWorkouts = async () => {
  const response = await api.get('/members/me/workouts');
  return response.data?.data?.plans || [];
};

export const fetchMemberNutrition = async () => {
  const response = await api.get('/members/me/nutrition');
  return response.data?.data?.plans || [];
};

export const fetchMemberAttendance = async () => {
  const response = await api.get('/members/me/attendance');
  return response.data?.data;
};

export const fetchMemberNotifications = async () => {
  const response = await api.get('/members/me/notifications');
  return response.data?.data;
};

export const markMemberNotificationRead = async (id) => {
  const response = await api.patch(`/members/me/notifications/${id}/read`);
  return response.data?.data?.notification;
};

export const markAllMemberNotificationsRead = async () => {
  const response = await api.patch('/members/me/notifications/read-all');
  return response.data?.data;
};

export const fetchAdminDashboardStats = async () => {
  const response = await api.get('/admin/dashboard/stats');
  return response.data?.data;
};

export const fetchAdminMembers = async (params = {}) => {
  const response = await api.get('/admin/members', { params });
  return response.data?.data;
};

export const fetchAdminMemberDetail = async (id) => {
  const response = await api.get(`/admin/members/${id}`);
  return response.data?.data;
};

export const updateAdminMemberStatus = async (id, status) => {
  const response = await api.patch(`/admin/members/${id}/status`, { status });
  return response.data?.data?.member;
};

export const fetchAdminPlans = async () => {
  const response = await api.get('/admin/plans');
  return response.data?.data?.plans || [];
};

export const createAdminPlan = async (payload) => {
  const response = await api.post('/admin/plans', payload);
  return response.data?.data?.plan;
};

export const updateAdminPlan = async (id, payload) => {
  const response = await api.patch(`/admin/plans/${id}`, payload);
  return response.data?.data?.plan;
};

export const deleteAdminPlan = async (id) => {
  const response = await api.delete(`/admin/plans/${id}`);
  return response.data;
};

export const fetchAdminTrainers = async (params = {}) => {
  const response = await api.get('/admin/trainers', { params });
  return response.data?.data?.trainers || [];
};

export const createAdminTrainer = async (payload) => {
  const response = await api.post('/admin/trainers', payload);
  return response.data?.data?.trainer;
};

export const updateAdminTrainer = async (id, payload) => {
  const response = await api.patch(`/admin/trainers/${id}`, payload);
  return response.data?.data?.trainer;
};

// Member Checkout & Attendance
export const createPaymentOrder = async (payload) => {
  const response = await api.post('/payments/create-order', payload);
  return response.data?.data;
};

export const verifyRazorpayPayment = async (payload) => {
  const response = await api.post('/payments/verify', payload);
  return response.data?.data;
};

export const markPaymentFailed = async (payload) => {
  const response = await api.post('/payments/mark-failed', payload);
  return response.data?.data;
};

export const validateCouponCode = async (payload) => {
  const response = await api.post('/coupons/validate', payload);
  return response.data?.data;
};

export const memberCheckIn = async () => {
  const response = await api.post('/attendance/check-in');
  return response.data?.data?.attendance;
};

export const memberCheckOut = async () => {
  const response = await api.post('/attendance/check-out');
  return response.data?.data?.attendance;
};

// Admin Operations
export const fetchAdminWorkouts = async () => (await api.get('/admin/workouts')).data?.data?.plans || [];
export const createAdminWorkout = async (p) => (await api.post('/admin/workouts', p)).data?.data?.plan;
export const fetchAdminNutrition = async () => (await api.get('/admin/nutrition')).data?.data?.plans || [];
export const createAdminNutrition = async (p) => (await api.post('/admin/nutrition', p)).data?.data?.plan;
export const fetchAdminAttendance = async () => (await api.get('/admin/attendance')).data?.data?.records || [];
export const fetchAdminPayments = async () => (await api.get('/admin/payments')).data?.data?.payments || [];
export const fetchAdminCoupons = async () => (await api.get('/admin/coupons')).data?.data?.coupons || [];
export const createAdminCoupon = async (p) => (await api.post('/admin/coupons', p)).data?.data?.coupon;
export const fetchAdminReferrals = async () => (await api.get('/admin/referrals')).data?.data?.referrals || [];
export const updateAdminReferral = async (id, p) => (await api.patch(`/admin/referrals/${id}`, p)).data?.data?.referral;
export const sendAdminNotification = async (p) => (await api.post('/admin/notifications', p)).data;
export const fetchAdminSettings = async () => (await api.get('/admin/settings')).data?.data?.settings;
export const updateAdminSettings = async (p) => (await api.patch('/admin/settings', p)).data?.data?.settings;
export const fetchAdminAuditLogs = async () => (await api.get('/admin/audit-logs')).data?.data?.logs || [];

export default api;
