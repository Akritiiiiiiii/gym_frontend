import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from '../components/common/ProtectedRoute';
import PublicLayout from '../layouts/PublicLayout';
import AuthLayout from '../layouts/AuthLayout';
import MemberLayout from '../layouts/MemberLayout';
import AdminLayout from '../layouts/AdminLayout';

import HomePage from '../pages/public/HomePage';
import AboutPage from '../pages/public/AboutPage';
import MembershipPage from '../pages/public/MembershipPage';
import TrainersPage from '../pages/public/TrainersPage';
import WorkoutPage from '../pages/public/WorkoutPage';
import ContactPage from '../pages/public/ContactPage';
import NotFoundPage from '../pages/public/NotFoundPage';

import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';
import ResetPasswordPage from '../pages/auth/ResetPasswordPage';

import DashboardPage from '../pages/member/DashboardPage';
import MemberMembershipPage from '../pages/member/MembershipPage';
import WorkoutPlansPage from '../pages/member/WorkoutPlansPage';
import NutritionPage from '../pages/member/NutritionPage';
import AttendancePage from '../pages/member/AttendancePage';
import NotificationsPage from '../pages/member/NotificationsPage';
import ProfilePage from '../pages/member/ProfilePage';

import AdminDashboardPage from '../pages/admin/AdminDashboardPage';
import MembersPage from '../pages/admin/MembersPage';
import MembershipPlansPage from '../pages/admin/MembershipPlansPage';
import AdminTrainersPage from '../pages/admin/TrainersPage';
import AdminWorkoutsPage from '../pages/admin/WorkoutsPage';
import AdminNutritionPage from '../pages/admin/NutritionPage';
import AdminAttendancePage from '../pages/admin/AttendancePage';
import PaymentsPage from '../pages/admin/PaymentsPage';
import CouponsPage from '../pages/admin/CouponsPage';
import ReferralsPage from '../pages/admin/ReferralsPage';
import SettingsPage from '../pages/admin/SettingsPage';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Website Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/membership" element={<MembershipPage />} />
        <Route path="/trainers" element={<TrainersPage />} />
        <Route path="/workout" element={<WorkoutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Authentication Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
      </Route>

      {/* Member Portal Routes */}
      <Route element={<ProtectedRoute allowedRoles={['member', 'admin']} />}>
        <Route path="/dashboard" element={<MemberLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="membership" element={<MemberMembershipPage />} />
          <Route path="workouts" element={<WorkoutPlansPage />} />
          <Route path="nutrition" element={<NutritionPage />} />
          <Route path="attendance" element={<AttendancePage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Route>

      {/* Admin Console Routes */}
      <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="members" element={<MembersPage />} />
          <Route path="plans" element={<MembershipPlansPage />} />
          <Route path="membership-plans" element={<MembershipPlansPage />} />
          <Route path="trainers" element={<AdminTrainersPage />} />
          <Route path="workouts" element={<AdminWorkoutsPage />} />
          <Route path="nutrition" element={<AdminNutritionPage />} />
          <Route path="attendance" element={<AdminAttendancePage />} />
          <Route path="payments" element={<PaymentsPage />} />
          <Route path="coupons" element={<CouponsPage />} />
          <Route path="referrals" element={<ReferralsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
