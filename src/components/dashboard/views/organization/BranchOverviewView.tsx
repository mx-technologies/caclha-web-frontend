import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useAppSelector, useAppDispatch } from '../../../../lib/hooks';
import { setMembers } from '../../../../lib/features/cms/cmsSlice';
import { RootState } from '../../../../lib/store';
import { Tenant, UserSession, MemberRecord } from '../../../../types';
<<<<<<< HEAD
import { hasPermission } from '../../../../lib/permissions';
=======
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
import PhoneDisplay from '../../../common/PhoneDisplay';
import {
  Users,
  Calendar,
  Shield,
  Plus,
  ClipboardList,
  RefreshCw,
  MapPin,
  Clock,
  Sparkles,
  ChevronRight,
  UserCheck,
} from 'lucide-react';

interface BranchOverviewViewProps {
  session: UserSession;
  tenant: Tenant;
}

export default function BranchOverviewView({ session, tenant }: BranchOverviewViewProps) {
  const dispatch = useAppDispatch();
  const { members } = useAppSelector((state: RootState) => state.cms);
  const activeColor = tenant.primaryColor || '#dc2626';
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4002';

  // 1. Fetch Real Overview Details from Backend
  const {
    data: overviewData,
    isLoading: isOverviewLoading,
    isRefetching: isOverviewRefetching,
    refetch: refetchOverview,
  } = useQuery({
    queryKey: ['organization-overview', tenant.id],
    queryFn: async () => {
      const res = await axios.get(`${baseUrl}/v1/organization/overview`, {
        params: { tenantId: tenant.id, tenantCode: tenant.code },
      });
      return res.data?.data;
    },
    staleTime: 30000,
  });

  // 2. Fetch Real Registered Members from Backend
  const {
    data: backendMembers,
    isLoading: isMembersLoading,
    refetch: refetchMembers,
  } = useQuery<MemberRecord[]>({
    queryKey: ['organization-members', tenant.id],
    queryFn: async () => {
      const res = await axios.get(`${baseUrl}/v1/organization/members`, {
        params: { tenantId: tenant.id, tenantCode: tenant.code },
      });
      return res.data?.data;
    },
    staleTime: 30000,
  });

  // Synchronize fetched backend members into Redux store
  useEffect(() => {
    if (backendMembers && backendMembers.length > 0) {
      dispatch(setMembers(backendMembers));
    }
  }, [backendMembers, dispatch]);

  const handleRefreshAll = () => {
    refetchOverview();
    refetchMembers();
  };

  // Resolved Data (Fallback to Redux/Props if still loading)
  const currentTenant = overviewData?.tenant || tenant;
  const stats = overviewData?.stats;
<<<<<<< HEAD
  const scheduleItems = overviewData?.schedule || [];

  const displayMembersList = backendMembers || members;
=======
  const scheduleItems = overviewData?.schedule || [
    {
      id: 'sch-1',
      title: 'Sunday Service Preparation',
      time: 'Saturday 16:00',
      description: 'Scheduled for Saturday 16:00. Ushers and Audio team checklist verification.',
    },
    {
      id: 'sch-2',
      title: 'Mid-Week Bible Study',
      time: 'Wednesday 18:30',
      description: "Wednesday 18:30. Theme: 'Walking in Righteousness'. Preacher: Pastor David Thompson.",
    },
    {
      id: 'sch-3',
      title: 'Workers Monthly Spiritual Vigil',
      time: 'Last Friday 23:00',
      description: 'All church workers and departmental executives spiritual refresh.',
    },
  ];

  const displayMembersList = backendMembers && backendMembers.length > 0 ? backendMembers : members;
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
  const recentDisplayMembers =
    overviewData?.recentMembers && overviewData.recentMembers.length > 0
      ? overviewData.recentMembers
      : displayMembersList.slice(0, 4);

  const activeMembersCount =
    stats?.activeMembers ?? displayMembersList.filter((m) => m.status === 'active').length;
  const guestMembersCount =
    stats?.guestMembers ??
    displayMembersList.filter((m) => m.category === 'first-timer' || m.category === 'visitor').length;
<<<<<<< HEAD
  const totalRegisteredCount = stats?.totalRegistered ?? displayMembersList.length;

  const isRefreshing = isOverviewLoading || isOverviewRefetching || isMembersLoading;

  const canManageMembers = hasPermission(session, 'manage_members');
  const canViewMinistries = hasPermission(session, 'manage_departments') || hasPermission(session, 'manage_cells');
  const canViewStaff = hasPermission(session, 'manage_roles') || hasPermission(session, 'manage_members');

  return (
    <div className="space-y-6">
      {/* Branch Header Card */}
      <div className="rounded-xl p-6 border border-border bg-card text-card-foreground">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
              Welcome back, {session.name}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
              Real-time congregational attendance, departmental rosters, and administrative records synced from the backend.
=======
  const totalRegisteredCount = stats?.totalRegistered || currentTenant.memberCount || displayMembersList.length;

  const isRefreshing = isOverviewLoading || isOverviewRefetching || isMembersLoading;

  return (
    <div className="space-y-6">
      {/* Executive Welcome & Organization Hero Banner */}
      <div
        className="relative overflow-hidden rounded-3xl p-6 sm:p-8 border border-neutral-800 bg-gradient-to-r from-neutral-900 via-neutral-900/90 to-neutral-950 shadow-2xl"
        style={{
          boxShadow: `0 20px 40px -15px ${activeColor}25`,
        }}
      >
        <div
          className="absolute -right-16 -top-16 w-72 h-72 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ backgroundColor: activeColor }}
        />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3">

            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Welcome back,{' '}
              <span className="bg-gradient-to-r from-white via-neutral-100 to-neutral-300 bg-clip-text text-transparent">
                {session.name}
              </span>
            </h2>

            <p className="text-xs text-neutral-400 max-w-2xl leading-relaxed">
              Real-time congregational attendance, departmental rosters, and administrative records are live-synced from the
              backend database.
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleRefreshAll}
              disabled={isRefreshing}
              className="flex items-center space-x-2 px-3.5 py-2.5 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-xs font-bold text-neutral-300 hover:text-white transition-all shadow-sm active:scale-95 disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-red-400' : 'text-neutral-400'}`} />
              <span>{isRefreshing ? 'Syncing...' : 'Sync Live Data'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Local Statistics Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Active Congregation Card */}
        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:border-neutral-700/80 transition-all">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">
                Active Congregation
              </span>
              <h3 className="text-2xl font-black tracking-tight text-white">
                {totalRegisteredCount} Registered
              </h3>
            </div>
            <div className="p-2.5 rounded-xl transition-transform group-hover:scale-105" style={{ backgroundColor: `${activeColor}15` }}>
              <Users className="w-5 h-5" style={{ color: activeColor }} />
            </div>
          </div>
          <div className="mt-4 text-[10px] text-neutral-400 flex items-center justify-between">
            <span>
              <strong className="text-emerald-400 font-bold">{activeMembersCount}</strong> Fully Active •{' '}
              <strong className="text-indigo-400 font-bold">{guestMembersCount}</strong> Guests
            </span>
            <span className="text-[9px] text-neutral-500 uppercase font-mono font-bold">Live Synced</span>
          </div>
        </div>

        {/* Weekly Services Card */}
<<<<<<< HEAD
        {canViewMinistries && (
=======
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:border-neutral-700/80 transition-all">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">
<<<<<<< HEAD
                Ministries &amp; Cells
              </span>
              <h3 className="text-2xl font-black tracking-tight text-white">
                {stats?.weeklyServices?.count ?? 0} Active
=======
                Weekly Services
              </span>
              <h3 className="text-2xl font-black tracking-tight text-white">
                {stats?.weeklyServices?.count || 4} Scheduled
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
              </h3>
            </div>
            <div className="p-2.5 rounded-xl transition-transform group-hover:scale-105" style={{ backgroundColor: `${activeColor}15` }}>
              <Calendar className="w-5 h-5" style={{ color: activeColor }} />
            </div>
          </div>
          <div className="mt-4 text-[10px] text-neutral-400 truncate">
<<<<<<< HEAD
            {stats?.weeklyServices?.schedule || 'Departments & Cell Groups'}
          </div>
        </div>
        )}

        {/* Staff & Ministers Card */}
        {canViewStaff && (
=======
            {stats?.weeklyServices?.schedule || 'Sunday Main, Wednesday Power, Friday Prayer, Cells'}
          </div>
        </div>

        {/* Staff & Ministers Card */}
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:border-neutral-700/80 transition-all">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">
<<<<<<< HEAD
                Staff &amp; Ministers
              </span>
              <h3 className="text-2xl font-black tracking-tight text-white">
                {stats?.staffAndMinisters?.count ?? 0} Active Roles
=======
                Staff & Ministers
              </span>
              <h3 className="text-2xl font-black tracking-tight text-white">
                {stats?.staffAndMinisters?.count || 8} Active Roles
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
              </h3>
            </div>
            <div className="p-2.5 rounded-xl transition-transform group-hover:scale-105" style={{ backgroundColor: `${activeColor}15` }}>
              <Shield className="w-5 h-5" style={{ color: activeColor }} />
            </div>
          </div>
          <div className="mt-4 text-[10px] text-neutral-400 truncate">
<<<<<<< HEAD
            {stats?.staffAndMinisters?.summary || 'No staff or ministers assigned yet'}
          </div>
        </div>
        )}
=======
            {stats?.staffAndMinisters?.summary || '1 Pastor, 1 Treasurer, 2 Deacons, 4 Ushers'}
          </div>
        </div>
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
      </div>

      {/* Main Content Grid: Congregation Register & Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick List of Registered Members */}
<<<<<<< HEAD
        {canManageMembers && (
=======
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-neutral-900/40 p-5 rounded-2xl border border-neutral-900/60 flex justify-between items-center">
            <div>
              <div className="flex items-center space-x-2">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  Congregation Register
                </h4>
                <span className="px-2 py-0.5 rounded-md bg-neutral-800 text-neutral-300 text-[9px] font-mono font-bold">
                  {displayMembersList.length} Total Members
                </span>
              </div>
              <p className="text-[10px] text-neutral-500 mt-0.5">
                Live database roster of registered members at {currentTenant.name}.
              </p>
            </div>
            <Link
              to="/members"
              className="flex items-center space-x-1.5 px-3.5 py-2 text-[10px] font-bold text-white rounded-xl shadow-lg transition-transform active:scale-95"
              style={{ backgroundColor: activeColor }}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Register Member</span>
            </Link>
          </div>

          {/* Roster List Table */}
          <div className="glass-panel rounded-2xl border border-neutral-900/60 overflow-hidden divide-y divide-neutral-900">
            {recentDisplayMembers.length === 0 ? (
              <div className="p-8 text-center text-neutral-500 text-xs">
                No members found for this branch. Click "Register Member" to add one.
              </div>
            ) : (
              recentDisplayMembers.map((m: any) => {
                const initials = `${m.firstName?.[0] || 'M'}${m.lastName?.[0] || 'R'}`;
                return (
                  <div
                    key={m.id}
                    className="p-4 flex items-center justify-between hover:bg-neutral-900/20 transition-colors"
                  >
                    <div className="flex items-center space-x-3 min-w-0">
                      {m.avatarUrl && !m.avatarUrl.includes('dicebear') ? (
                        <img
                          src={m.avatarUrl}
                          alt={m.firstName}
                          className="w-9 h-9 rounded-xl object-cover border border-neutral-800 shrink-0"
                        />
                      ) : (
                        <div
                          className="w-9 h-9 rounded-xl border flex items-center justify-center font-bold text-white text-xs shrink-0"
                          style={{
                            backgroundColor: `${activeColor}20`,
                            borderColor: `${activeColor}40`,
                            color: activeColor,
                          }}
                        >
                          {initials}
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="flex items-center space-x-2">
                          <p className="text-xs font-bold text-white truncate">
                            {m.firstName} {m.middleName ? `${m.middleName} ` : ''}{m.lastName}
                          </p>
                          {m.memberId && (
                            <span className="hidden sm:inline text-[9px] text-neutral-500 font-mono">
                              {m.memberId}
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-neutral-500 truncate flex items-center space-x-2">
                          {m.email && (
                            <a
                              href={`mailto:${m.email}`}
                              className="hover:text-red-400 transition-colors truncate"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {m.email}
                            </a>
                          )}
                          {m.email && m.phone && <span>•</span>}
                          {m.phone && <PhoneDisplay phone={m.phone} className="text-[10px]" />}
                          {!m.email && !m.phone && <span>Registered Assembly Member</span>}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 shrink-0">
                      {m.category && (
                        <span className="hidden sm:inline-block text-[9px] bg-neutral-950 text-neutral-400 border border-neutral-900 px-2 py-0.5 rounded-md uppercase font-bold">
                          {m.category}
                        </span>
                      )}
                      {m.smallGroup && (
                        <span className="hidden md:inline-block text-[9px] bg-neutral-950 text-neutral-400 border border-neutral-900 px-2 py-0.5 rounded-md">
                          {m.smallGroup}
                        </span>
                      )}
                      <span
                        className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${m.status === 'active'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : m.status === 'suspended'
                            ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                            : 'bg-neutral-800 text-neutral-400'
                          }`}
                      >
                        {m.status || 'active'}
                      </span>
                    </div>
                  </div>
                );
              })
            )}

            <div className="p-3 bg-neutral-950/40 text-center border-t border-neutral-900">
              <Link
                to="/members"
                className="text-[11px] font-bold text-neutral-400 hover:text-white flex items-center justify-center space-x-1 transition-colors"
              >
                <span>View Full Congregation Directory ({displayMembersList.length} Members)</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
<<<<<<< HEAD
        )}
=======
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

        {/* Pastor & Staff Schedule / Announcements */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between space-y-6">
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center">
              <ClipboardList className="w-4 h-4 mr-1.5" style={{ color: activeColor }} />
              Pastor & Staff Schedule
            </h4>

            <div className="space-y-3">
              {scheduleItems.map((item: any) => (
                <div
                  key={item.id}
                  className="p-3.5 bg-neutral-950/60 rounded-xl border border-neutral-900 text-[10px] leading-relaxed space-y-1 hover:border-neutral-800 transition-colors"
                >
                  <div className="flex justify-between items-center">
                    <p className="font-bold text-neutral-200">{item.title}</p>
                    <span className="text-[9px] text-neutral-500 font-mono font-medium flex items-center">
                      <Clock className="w-2.5 h-2.5 mr-1" />
                      {item.time}
                    </span>
                  </div>
                  <p className="text-neutral-400">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-900/60 text-center space-y-1.5">
            <div className="flex items-center justify-center space-x-1.5 text-[9px] font-bold text-neutral-400">
              <UserCheck className="w-3 h-3" style={{ color: activeColor }} />
              <span>Resident Pastor: {currentTenant.pastorInCharge || 'Pastor David Thompson'}</span>
            </div>
            <div className="text-[8px] text-neutral-600 font-mono">
              Local Assembly Management Engine • CACLHA Core
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
