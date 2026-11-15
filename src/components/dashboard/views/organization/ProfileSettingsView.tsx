import React, { useState } from 'react';
import axios from 'axios';
import { UserSession, Tenant } from '../../../../types';
import { useAppDispatch, useAppSelector } from '../../../../lib/hooks';
import { updateUserPassword, updateUserProfile } from '../../../../lib/features/cms/cmsSlice';
import {
  User, KeyRound, Shield, CheckCircle2, AlertCircle,
  Eye, EyeOff, Building2, MapPin, Mail, Phone,
  Lock, Activity, Sparkles, RefreshCw, Clock
} from 'lucide-react';

interface ProfileSettingsViewProps {
  session: UserSession;
  tenant: Tenant;
}

export default function ProfileSettingsView({ session, tenant }: ProfileSettingsViewProps) {
  const dispatch = useAppDispatch();
  const auditLogs = useAppSelector((state) => state.cms.auditLogs);

  // Profile info state
  const [name, setName] = useState(session.name || '');
  const [phone, setPhone] = useState(session.phone || '');

  // Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Feedback states
  const [passwordStatus, setPasswordStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [profileStatus, setProfileStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

  const activeColor = tenant?.primaryColor || '#6366f1';

  // Password strength indicators
  const hasMinLength = newPassword.length >= 8;
  const hasLetters = /[a-zA-Z]/.test(newPassword);
  const hasNumbers = /\d/.test(newPassword);
  const passwordsMatch = newPassword.length > 0 && newPassword === confirmPassword;

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordStatus(null);

    if (!newPassword) {
      setPasswordStatus({ type: 'error', message: 'Please enter a new password.' });
      return;
    }

    if (newPassword.length < 8) {
      setPasswordStatus({ type: 'error', message: 'New password must be at least 8 characters long.' });
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordStatus({ type: 'error', message: 'New password and confirmation password do not match.' });
      return;
    }

    setIsUpdatingPassword(true);

    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4002';
      const token = localStorage.getItem('accessToken');

      const response = await axios.post(
        `${baseUrl}/v1/auth/update-password`,
        {
          current_password: currentPassword || undefined,
          new_password: newPassword,
          confirm_password: confirmPassword,
        },
        token ? { headers: { Authorization: `Bearer ${token}` } } : undefined
      );

      const successMsg = response.data?.message || 'Password saved to backend successfully! Account security credentials updated.';
      dispatch(updateUserPassword({ newPassword }));
      setPasswordStatus({
        type: 'success',
        message: successMsg,
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      const rawMsg = err.response?.data?.message || err.message || 'Failed to update password. Please try again.';
      const errorMessage = Array.isArray(rawMsg) ? rawMsg.join('. ') : rawMsg;
      setPasswordStatus({
        type: 'error',
        message: errorMessage,
      });
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileStatus(null);

    if (!name.trim()) {
      setProfileStatus({ type: 'error', message: 'Administrator name cannot be empty.' });
      return;
    }

    setIsUpdatingProfile(true);

    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4002';
      const token = localStorage.getItem('accessToken');

      const response = await axios.post(
        `${baseUrl}/v1/auth/save-profile-info`,
        {
          name: name.trim(),
          phone: phone.trim() || undefined,
        },
        token ? { headers: { Authorization: `Bearer ${token}` } } : undefined
      );

      const successMsg = response.data?.message || 'Profile details saved to backend successfully.';
      dispatch(updateUserProfile({ name: name.trim(), phone: phone.trim() }));
      setProfileStatus({
        type: 'success',
        message: successMsg,
      });
    } catch (err: any) {
      const rawMsg = err.response?.data?.message || err.message || 'Failed to save profile details. Please try again.';
      const errorMessage = Array.isArray(rawMsg) ? rawMsg.join('. ') : rawMsg;
      setProfileStatus({
        type: 'error',
        message: errorMessage,
      });
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  // Filter audit logs relevant to the current user
  const userSecurityLogs = auditLogs
    .filter(log => log.actor === session.name || log.action.toLowerCase().includes('password') || log.action.toLowerCase().includes('profile') || log.action.toLowerCase().includes('logged'))
    .slice(0, 5);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-neutral-900/80 border border-neutral-800 rounded-3xl relative overflow-hidden">
        <div
          className="absolute -right-16 -top-16 w-64 h-64 rounded-full blur-[100px] pointer-events-none opacity-20"
          style={{ backgroundColor: activeColor }}
        />
        <div className="flex items-center space-x-4 relative z-10">
          <div className="relative">
            <img
              src={session.avatarUrl}
              alt={session.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 shadow-xl"
              style={{ borderColor: `${activeColor}40` }}
            />
            <div
              className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center border-2 border-neutral-900"
              style={{ backgroundColor: activeColor }}
            >
              <Shield className="w-3 h-3 text-white" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-bold text-white">{session.name}</h2>
              <span
                className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider border"
                style={{
                  backgroundColor: `${activeColor}15`,
                  borderColor: `${activeColor}30`,
                  color: activeColor
                }}
              >
                {session.role.replace(/[-_]/g, ' ')}
              </span>
            </div>
            <p className="text-xs text-neutral-400 mt-1 flex items-center space-x-2">
              <Mail className="w-3.5 h-3.5 text-neutral-500" />
              <span>{session.email}</span>
              <span>•</span>
              <Building2 className="w-3.5 h-3.5 text-neutral-500" />
              <span>{tenant.name}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-xs text-neutral-400 bg-neutral-950/60 px-4 py-2.5 rounded-2xl border border-neutral-800/80 relative z-10 self-start md:self-auto">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Active Session: <strong className="text-neutral-200">Organization Administrator</strong></span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Password & Security (Main Focus) */}
        <div className="lg:col-span-7 space-y-8">
          {/* Change Password Card */}
          <div className="bg-neutral-900/90 border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl relative">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-5">
              <div className="flex items-center space-x-3">
                <div
                  className="p-3 rounded-2xl border"
                  style={{
                    backgroundColor: `${activeColor}15`,
                    borderColor: `${activeColor}30`,
                    color: activeColor
                  }}
                >
                  <KeyRound className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Security & Password Management</h3>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    Update your account password. Confirm your new password below.
                  </p>
                </div>
              </div>
            </div>

            {passwordStatus && (
              <div
                className={`p-4 rounded-2xl border flex items-start space-x-3 text-xs animate-fadeIn ${
                  passwordStatus.type === 'success'
                    ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300'
                    : 'bg-red-950/40 border-red-500/30 text-red-300'
                }`}
              >
                {passwordStatus.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                )}
                <span>{passwordStatus.message}</span>
              </div>
            )}

            <form onSubmit={handlePasswordSubmit} className="space-y-5">
              {/* Optional Current Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-300 flex items-center justify-between">
                  <span>Current Password <span className="text-neutral-500 font-normal">(Optional verify)</span></span>
                </label>
                <div className="relative">
                  <input
                    type={showCurrentPassword ? 'text' : 'password'}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter current password if set"
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-neutral-600 rounded-xl px-4 py-3 text-xs text-white placeholder-neutral-600 focus:outline-none transition-colors pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3 top-3 text-neutral-500 hover:text-neutral-300 transition-colors"
                  >
                    {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-300 flex items-center space-x-1">
                  <span>New Password</span>
                  <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password (min. 8 characters)"
                    required
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-neutral-600 rounded-xl px-4 py-3 text-xs text-white placeholder-neutral-600 focus:outline-none transition-colors pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-3 text-neutral-500 hover:text-neutral-300 transition-colors"
                  >
                    {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Confirm New Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-300 flex items-center space-x-1">
                  <span>Confirm New Password</span>
                  <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password to confirm"
                    required
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-neutral-600 rounded-xl px-4 py-3 text-xs text-white placeholder-neutral-600 focus:outline-none transition-colors pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-3 text-neutral-500 hover:text-neutral-300 transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Password Requirement Checklist */}
              {newPassword.length > 0 && (
                <div className="p-4 bg-neutral-950/60 rounded-2xl border border-neutral-800/80 space-y-2 text-[11px]">
                  <p className="font-semibold text-neutral-400 mb-1">Password Requirements Checklist:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="flex items-center space-x-2">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center ${hasMinLength ? 'bg-emerald-500/20 text-emerald-400' : 'bg-neutral-800 text-neutral-600'}`}>
                        <CheckCircle2 className="w-3 h-3" />
                      </div>
                      <span className={hasMinLength ? 'text-neutral-200' : 'text-neutral-500'}>At least 8 characters</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center ${hasLetters ? 'bg-emerald-500/20 text-emerald-400' : 'bg-neutral-800 text-neutral-600'}`}>
                        <CheckCircle2 className="w-3 h-3" />
                      </div>
                      <span className={hasLetters ? 'text-neutral-200' : 'text-neutral-500'}>Contains letters</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center ${hasNumbers ? 'bg-emerald-500/20 text-emerald-400' : 'bg-neutral-800 text-neutral-600'}`}>
                        <CheckCircle2 className="w-3 h-3" />
                      </div>
                      <span className={hasNumbers ? 'text-neutral-200' : 'text-neutral-500'}>Contains numbers</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center ${passwordsMatch ? 'bg-emerald-500/20 text-emerald-400' : 'bg-neutral-800 text-neutral-600'}`}>
                        <CheckCircle2 className="w-3 h-3" />
                      </div>
                      <span className={passwordsMatch ? 'text-neutral-200' : 'text-neutral-500'}>Passwords match</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isUpdatingPassword}
                  className="w-full py-3.5 px-6 rounded-xl font-bold text-xs text-white transition-all duration-200 shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50 hover:cursor-pointer"
                  style={{
                    backgroundColor: activeColor,
                    boxShadow: `0 8px 20px -6px ${activeColor}50`
                  }}
                >
                  {isUpdatingPassword ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Updating Password...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>Update Account Password</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Security Audit Activity */}
          <div className="bg-neutral-900/90 border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
            <div className="flex items-center space-x-3 border-b border-neutral-800 pb-4">
              <Activity className="w-5 h-5 text-neutral-400" />
              <h3 className="text-base font-bold text-white">Recent Security Activity</h3>
            </div>

            <div className="space-y-3">
              {userSecurityLogs.length > 0 ? (
                userSecurityLogs.map((log) => (
                  <div key={log.id} className="p-3.5 bg-neutral-950/50 rounded-2xl border border-neutral-800/60 flex items-start justify-between text-xs">
                    <div className="space-y-1">
                      <p className="font-semibold text-neutral-200">{log.action}</p>
                      <p className="text-[10px] text-neutral-500 flex items-center space-x-1">
                        <span>Actor: {log.actor}</span>
                        <span>•</span>
                        <span>{log.branchName || tenant.name}</span>
                      </p>
                    </div>
                    <span className="text-[10px] text-neutral-500 font-mono flex items-center space-x-1 shrink-0">
                      <Clock className="w-3 h-3 text-neutral-600" />
                      <span>{log.timestamp}</span>
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-neutral-500 text-center py-4">No recent security events recorded.</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Profile & Branch Details */}
        <div className="lg:col-span-5 space-y-8">
          {/* Profile Details Form */}
          <div className="bg-neutral-900/90 border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex items-center space-x-3 border-b border-neutral-800 pb-5">
              <div className="p-3 rounded-2xl bg-neutral-800 text-neutral-300">
                <User className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Admin Profile Details</h3>
                <p className="text-xs text-neutral-400 mt-0.5">Manage personal display information</p>
              </div>
            </div>

            {profileStatus && (
              <div
                className={`p-3.5 rounded-2xl border flex items-center space-x-2 text-xs ${
                  profileStatus.type === 'success'
                    ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300'
                    : 'bg-red-950/40 border-red-500/30 text-red-300'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{profileStatus.message}</span>
              </div>
            )}

            <form onSubmit={handleProfileSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-300">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Administrator Name"
                  className="w-full bg-neutral-950 border border-neutral-800 focus:border-neutral-600 rounded-xl px-4 py-3 text-xs text-white placeholder-neutral-600 focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-300">Email Address <span className="text-neutral-500 font-normal">(System ID)</span></label>
                <input
                  type="email"
                  value={session.email}
                  disabled
                  className="w-full bg-neutral-950/50 border border-neutral-800/80 rounded-xl px-4 py-3 text-xs text-neutral-400 cursor-not-allowed"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-300">Phone Number</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234 800 000 0000"
                  className="w-full bg-neutral-950 border border-neutral-800 focus:border-neutral-600 rounded-xl px-4 py-3 text-xs text-white placeholder-neutral-600 focus:outline-none transition-colors"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isUpdatingProfile}
                  className="w-full py-3 px-4 rounded-xl font-bold text-xs bg-neutral-800 hover:bg-neutral-700 text-white transition-all flex items-center justify-center space-x-2 hover:cursor-pointer"
                >
                  {isUpdatingProfile ? 'Saving...' : 'Save Profile Changes'}
                </button>
              </div>
            </form>
          </div>

          {/* Branch Overview & Context */}
          <div className="bg-neutral-900/90 border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl">
            <div className="flex items-center space-x-3 border-b border-neutral-800 pb-4">
              <Building2 className="w-5 h-5 text-neutral-400" />
              <h3 className="text-base font-bold text-white">Assigned Branch Context</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 bg-neutral-950/60 rounded-2xl border border-neutral-800/80 flex items-center justify-between">
                <span className="text-neutral-400">Branch Name:</span>
                <span className="font-bold text-white">{tenant.name}</span>
              </div>

              <div className="p-3.5 bg-neutral-950/60 rounded-2xl border border-neutral-800/80 flex items-center justify-between">
                <span className="text-neutral-400">Location:</span>
                <span className="font-bold text-neutral-200 flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                  <span>{tenant.city || 'Lagos, Nigeria'}</span>
                </span>
              </div>

              <div className="p-3.5 bg-neutral-950/60 rounded-2xl border border-neutral-800/80 flex items-center justify-between">
                <span className="text-neutral-400">Primary Theme Accent:</span>
                <div className="flex items-center space-x-2">
                  <span className="w-3.5 h-3.5 rounded-full border border-neutral-700" style={{ backgroundColor: activeColor }} />
                  <span className="font-mono text-neutral-300 text-[11px]">{activeColor}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
