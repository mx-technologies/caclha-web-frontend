import React, { useState } from 'react';
import { UserSession, Tenant } from '../../types';
import { Eye, EyeOff, Church, ArrowLeft, Lock, Mail, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

import { useAppSelector } from '../../lib/hooks';
import { RootState } from '../../lib/store';

interface OrganizationLoginProps {
  onLoginSuccess: (session: UserSession, tenant?: Tenant) => void;
}

export default function OrganizationLogin({ onLoginSuccess }: OrganizationLoginProps) {
  const { tenants } = useAppSelector((state: RootState) => state.cms);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const activeColor = '#dc2626'; // CACLHA Crimson Red

  const loginMutation = useMutation({
    mutationFn: async () => {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4002';
      const response = await axios.post(`${baseUrl}/v1/auth/login`, {
        email: email.toLowerCase().trim(),
        password,
      });
      return response.data;
    },
    onSuccess: (data) => {
<<<<<<< HEAD
      if (!data?.accessToken || !data?.data?.id) {
        setError('Invalid authentication response from server.');
        return;
      }

      const rawRole = String(data.data?.role || 'member');
      if (
        rawRole === 'denomination_super_admin' ||
        rawRole === 'denomination-super-administrator' ||
        rawRole === 'denomination-administrator'
      ) {
        setError('Please use the Denomination HQ Portal for denomination-level accounts.');
        return;
      }

      localStorage.setItem('accessToken', data.accessToken);

      // Database tenant payload returned from API
      const apiTenant: Tenant | undefined = data.data?.tenant
        ? {
          id: data.data.tenant.id,
          name: data.data.tenant.name,
          denomination: 'Christ Apostolic Church - Lighthouse Assembly',
          city: data.data.tenant.city || 'Lagos',
          state: 'Lagos State',
          primaryColor: data.data.tenant.primaryColor || '#dc2626',
          memberCount: data.data.tenant.memberCount || 0,
          establishedYear: 2012,
          code: data.data.tenant.code,
          address: data.data.tenant.address || '',
          phone: data.data.tenant.phone || '',
          email: data.data.tenant.email || '',
          status: (data.data.tenant.status as any) || 'active',
        }
        : undefined;

      const activeTenant = apiTenant || tenants.find((t) => t.id === data.data?.tenantId) || tenants[0];
      if (!activeTenant) {
        setError('No active organization branch is assigned to this account.');
        return;
      }

      let userRole: UserSession['role'] = 'member';
      if (rawRole === 'organization_admin' || rawRole === 'organization-super-administrator') {
        userRole = 'organization-super-administrator';
      } else if (rawRole === 'organization-administrator' || rawRole === 'pastor') {
        userRole = rawRole === 'pastor' ? 'pastor' : 'organization-administrator';
      } else if (
        rawRole === 'department_head' ||
        rawRole === 'finance_officer' ||
        rawRole === 'attendance_officer' ||
        rawRole === 'follow_up_officer' ||
        rawRole === 'member'
      ) {
        userRole = rawRole;
      }

      const realName = data.data?.name || data.data?.user?.name || 'Branch User';

      const userSession: UserSession = {
        id: data.data.id,
        name: realName,
        email: data.data?.email || email.toLowerCase().trim(),
        role: userRole,
        platformRole: data.data?.platformRole || undefined,
        permissions: Array.isArray(data.data?.permissions) ? data.data.permissions : [],
        avatarUrl:
          data.data?.avatarUrl ||
          `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(realName)}&backgroundColor=dc2626&textColor=ffffff`,
        tenantId: activeTenant.id,
=======
      // Store JWT token if returned
      if (data.accessToken) {
        localStorage.setItem('accessToken', data.accessToken);
      }

      // Database tenant payload returned from API
      const apiTenant: Tenant | undefined = data.data?.tenant
        ? {
            id: data.data.tenant.id,
            name: data.data.tenant.name,
            denomination: 'Christ Apostolic Church - Lighthouse Assembly',
            city: data.data.tenant.city || 'Lagos',
            state: 'Lagos State',
            primaryColor: data.data.tenant.primaryColor || '#dc2626',
            memberCount: data.data.tenant.memberCount || 250,
            establishedYear: 2012,
            code: data.data.tenant.code,
            address: data.data.tenant.address || '12 Praise Avenue, Ikeja, Lagos',
            phone: data.data.tenant.phone || '+234 801 234 5678',
            email: data.data.tenant.email || 'admin@caclha.org',
            status: (data.data.tenant.status as any) || 'active',
          }
        : undefined;

      const activeTenant = apiTenant || tenants.find((t) => t.id === data.data?.tenantId) || tenants[0];

      // Format role
      let userRole: any = data.data?.role;
      if (userRole === 'organization_admin' || userRole === 'organization-super-administrator') {
        userRole = 'organization-super-administrator';
      } else if (userRole === 'organization-administrator') {
        userRole = 'organization-administrator';
      } else if (userRole === 'denomination-super-administrator') {
        userRole = 'denomination-super-administrator';
      } else if (userRole === 'denomination-administrator') {
        userRole = 'denomination-administrator';
      } else {
        userRole = 'organization-super-administrator';
      }

      const realName = data.data?.name || (data.data?.user?.name) || 'Branch Administrator';

      const userSession: UserSession = {
        id: data.data?.id || 'real-user',
        name: realName,
        email: data.data?.email || email.toLowerCase().trim(),
        role: userRole,
        avatarUrl:
          data.data?.avatarUrl ||
          `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(realName)}&backgroundColor=dc2626&textColor=ffffff`,
        tenantId: activeTenant?.id,
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
      };

      onLoginSuccess(userSession, activeTenant);
    },
    onError: (err: any) => {
      setError(err.response?.data?.message || 'Invalid credentials. Please try again.');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    loginMutation.mutate();
  };

  const isSubmitting = loginMutation.isPending;

  return (
    <div className="flex flex-1 min-h-screen font-sans items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden bg-neutral-950">
      {/* Dynamic Crimson & Dark Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-tr from-neutral-950 via-neutral-900 to-red-950/80"></div>

      {/* Decorative Ambient Red Light Glowing Mesh */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-red-600/20 rounded-full blur-[128px] pointer-events-none"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-red-900/30 rounded-full blur-[128px] pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-700/10 rounded-full blur-[140px] pointer-events-none"></div>

      {/* Subtle Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"
      ></div>

      {/* Floating Glassmorphism Card */}
      <div className="w-full max-w-md bg-neutral-900/70 backdrop-blur-2xl border border-red-500/20 rounded-3xl p-8 sm:p-10 shadow-2xl shadow-red-950/40 relative z-10 transition-all duration-500">

        <div className="flex flex-col items-center text-center space-y-5">
          {/* Centered Large CACLHA Logo */}
          <div className="relative group">
            <div className="absolute -inset-1 rounded-full blur-md opacity-75 transition duration-500"></div>
            <img
              src="/images/caclha_logo.png"
              alt="CACLHA Logo"
              className="relative w-28 h-28 rounded-full object-cover  border-2 border-red-400/60"
            />
          </div>

          {/* Title & Brand Header */}
          <div className="space-y-1">
            <span className="font-extrabold text-[10px] tracking-widest text-red-400 uppercase block">
              CHRIST APOSTOLIC CHURCH • LIGHTHOUSE ASSEMBLY
            </span>
            <h1 className="text-2xl font-black tracking-tight text-white bg-gradient-to-r from-white via-neutral-100 to-neutral-300 bg-clip-text text-transparent">
              CACLHA CMS Portal
            </h1>
            <p className="text-xs text-neutral-400 italic">
              ...raising a generation of praise
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="w-full space-y-4 text-left pt-2">
            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="staff@caclha.org"
                  className="w-full bg-black/50 border border-white/10 focus:border-red-500/60 text-white text-xs rounded-xl pl-11 pr-4 py-3.5 focus:outline-none focus:ring-1 focus:ring-red-500/50 transition-all placeholder:text-neutral-500"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                Secret Password
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-black/50 border border-white/10 focus:border-red-500/60 text-white text-xs rounded-xl pl-11 pr-11 py-3.5 focus:outline-none focus:ring-1 focus:ring-red-500/50 transition-all placeholder:text-neutral-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-950/80 border border-red-500/40 rounded-xl text-red-200 text-[11px] font-medium leading-relaxed backdrop-blur-md">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 mt-2 rounded-xl text-sm font-bold text-white shadow-xl shadow-red-600/30 bg-gradient-to-r from-red-600 via-red-700 to-rose-800 hover:from-red-500 hover:to-rose-700 border border-red-500/30 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex justify-center items-center group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <span className="relative z-10 flex items-center space-x-2">
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <span>Access Portal</span>
                )}
              </span>
            </button>
          </form>

          {/* Footer Info */}
          <div className="pt-2 text-center border-t border-white/5">
            <p className="text-[10px] text-neutral-500 font-medium">
              Christ Apostolic Church Lighthouse Assembly • CMS v2.5
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
