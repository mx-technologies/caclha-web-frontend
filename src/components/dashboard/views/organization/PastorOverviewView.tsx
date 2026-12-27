<<<<<<< HEAD
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Tenant, UserSession } from '../../../../types';
import { hasPermission } from '../../../../lib/permissions';
import { Users, Activity, BookOpen, TrendingUp, CheckCircle2 } from 'lucide-react';

interface PastorOverviewData {
  sermonsCount: number;
  recentAttendanceCount: number;
  latestAttendanceType: string;
  latestAttendanceDate: string | null;
  activeCellGroupsCount: number;
  cellGroups: { id: string; name: string; meetingDay?: string; location?: string; memberCount: number }[];
  openCareLogsCount: number;
  recentCareLogs: { id: string; title: string; type: string; date: string; status: string; memberName?: string }[];
}

=======
import React from 'react';
import { useAppSelector } from '../../../../lib/hooks';
import { RootState } from '../../../../lib/store';
import { Tenant, UserSession } from '../../../../types';
import { Users, Activity, BookOpen, TrendingUp, CheckCircle2 } from 'lucide-react';

>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
interface PastorOverviewViewProps {
  session: UserSession;
  tenant: Tenant;
}

export default function PastorOverviewView({ session, tenant }: PastorOverviewViewProps) {
<<<<<<< HEAD
  const activeColor = tenant.primaryColor;
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4002';
  const [overview, setOverview] = useState<PastorOverviewData | null>(null);
  const canViewSermons = hasPermission(session, 'publish_sermons');

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const res = await axios.get(`${baseUrl}/v1/organization/pastor-overview`, {
          params: { tenantId: tenant.id, tenantCode: tenant.code },
        });
        if (res.data?.data) {
          setOverview(res.data.data);
        }
      } catch (err) {
        console.error('Failed to fetch pastor overview:', err);
      }
    };
    fetchOverview();
  }, [tenant.id, tenant.code, baseUrl]);

  return (
    <div className="space-y-6">
      {/* Pastoral Header Card */}
      <div className="rounded-xl p-6 border border-border bg-card text-card-foreground">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider border border-border bg-secondary text-secondary-foreground"
              >
                {tenant.code ? `Branch: ${tenant.code.toUpperCase()}` : 'Pastoral Portal'}
              </span>
              <span className="text-xs text-muted-foreground">
                {tenant.city || 'Lagos'}{tenant.address ? ` · ${tenant.address}` : ''}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
              Welcome back, {session.name}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
              Spiritual & pastoral administration for <strong className="font-medium text-foreground">{tenant.name}</strong>. Manage sermon archives, counseling records, and attendance insights.
=======
  const { sermons } = useAppSelector((state: RootState) => state.cms);
  const activeColor = tenant.primaryColor;
  const branchSermons = sermons.filter(s => s.tenantId === tenant.id);

  return (
    <div className="space-y-6">
      {/* Executive Welcome & Spiritual Oversight Banner */}
      <div 
        className="relative overflow-hidden rounded-3xl p-6 sm:p-8 border border-neutral-800 bg-gradient-to-r from-neutral-900 via-neutral-900/90 to-neutral-950 shadow-2xl"
        style={{
          boxShadow: `0 20px 40px -15px ${activeColor}20`
        }}
      >
        <div 
          className="absolute -right-16 -top-16 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ backgroundColor: activeColor }}
        />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span 
                className="px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider"
                style={{ 
                  backgroundColor: `${activeColor}20`,
                  color: activeColor,
                  border: `1px solid ${activeColor}40`
                }}
              >
                {tenant.code ? `BRANCH: ${tenant.code.toUpperCase()}` : 'PASTORAL PORTAL'}
              </span>
              <span className="text-[10px] text-neutral-400 font-medium">
                {tenant.city || 'Lagos'}{tenant.address ? ` • ${tenant.address}` : ''}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Welcome back, <span className="bg-gradient-to-r from-white via-neutral-100 to-neutral-300 bg-clip-text text-transparent">{session.name}</span>
            </h2>
            <p className="text-xs text-neutral-400 max-w-xl">
              Spiritual & pastoral administration for <strong className="text-neutral-200">{tenant.name}</strong>. Manage sermon archives, counseling records, and attendance insights.
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
            </p>
          </div>

          <div className="flex items-center gap-3">
<<<<<<< HEAD
            <div className="px-4 py-2.5 rounded-lg bg-secondary border border-border text-right">
              <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider block">Local Assembly</span>
              <span className="text-xs font-semibold text-foreground truncate block max-w-[180px]">{tenant.name}</span>
=======
            <div className="px-4 py-3 rounded-2xl bg-neutral-950/60 border border-neutral-800/80 backdrop-blur-md text-right">
              <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-wider block">Local Assembly</span>
              <span className="text-xs font-black text-white truncate block max-w-[180px]">{tenant.name}</span>
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
            </div>
          </div>
        </div>
      </div>

      {/* Spiritual stats cards */}
<<<<<<< HEAD
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
=======
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Sunday Service Attendance</span>
              <h3 className="text-2xl font-bold tracking-tight text-white">412 Members</h3>
            </div>
            <div className="p-2 rounded-xl" style={{ backgroundColor: `${activeColor}15` }}>
              <Users className="w-5 h-5" style={{ color: activeColor }} />
            </div>
          </div>
          <div className="mt-4 text-[10px] text-emerald-400 flex items-center font-bold">
            <TrendingUp className="w-3.5 h-3.5 mr-1" />
            +8% vs last week's attendance
          </div>
        </div>

>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Cell Groups</span>
<<<<<<< HEAD
              <h3 className="text-2xl font-bold tracking-tight text-white">{overview?.activeCellGroupsCount ?? 0} Units Active</h3>
=======
              <h3 className="text-2xl font-bold tracking-tight text-white">4 Units Active</h3>
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
            </div>
            <div className="p-2 rounded-xl" style={{ backgroundColor: `${activeColor}15` }}>
              <Activity className="w-5 h-5" style={{ color: activeColor }} />
            </div>
          </div>
          <div className="mt-4 text-[10px] text-neutral-400">
<<<<<<< HEAD
            {overview?.cellGroups?.slice(0, 3).map(c => c.name).join(', ') || 'Home cell fellowships'}
          </div>
        </div>

        {canViewSermons && (
=======
            Choir, Youth Fire, Couples, Sisters
          </div>
        </div>

>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Sermons Tapes</span>
<<<<<<< HEAD
              <h3 className="text-2xl font-bold tracking-tight text-white">{overview?.sermonsCount ?? 0} Recorded</h3>
=======
              <h3 className="text-2xl font-bold tracking-tight text-white">{branchSermons.length} Recorded</h3>
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
            </div>
            <div className="p-2 rounded-xl" style={{ backgroundColor: `${activeColor}15` }}>
              <BookOpen className="w-5 h-5" style={{ color: activeColor }} />
            </div>
          </div>
          <div className="mt-4 text-[10px] text-neutral-400">
            Excludes draft items
          </div>
        </div>
<<<<<<< HEAD
        )}
      </div>

      {/* Ministry cells layout */}
      <div className="grid grid-cols-1 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-neutral-900">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Cell Fellowship Attendance Ledger</h4>
          <div className="space-y-3.5 text-xs">
            {(overview?.cellGroups || []).map((c) => (
              <div key={c.id} className="flex justify-between items-center p-3 bg-neutral-950/40 border border-neutral-900 rounded-xl">
                <div>
                  <p className="font-bold text-neutral-200">{c.name}</p>
                  <p className="text-[10px] text-neutral-500">{c.meetingDay || 'Wednesdays 6:00 PM'}</p>
                </div>
                <span className="text-[10px] font-bold text-white">{c.memberCount} members</span>
=======
      </div>

      {/* Ministry cells layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-neutral-900">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Cell Fellowship Attendance Ledger</h4>
          <div className="space-y-3.5 text-xs">
            {[
              { name: 'Youth Fire Fellowship', size: '120 participants', time: 'Friday 17:30' },
              { name: 'Assembly Choir Rehearsals', size: '45 members', time: 'Saturday 16:00' },
              { name: 'Couples Fellowship', size: '28 families', time: 'Monthly 1st Sunday' },
              { name: 'Sisters Circle', size: '52 members', time: 'Bi-weekly Thursday' }
            ].map((c, idx) => (
              <div key={idx} className="flex justify-between items-center p-3 bg-neutral-950/40 border border-neutral-900 rounded-xl">
                <div>
                  <p className="font-bold text-neutral-200">{c.name}</p>
                  <p className="text-[10px] text-neutral-500">{c.time}</p>
                </div>
                <span className="text-[10px] font-bold text-white">{c.size}</span>
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
              </div>
            ))}
          </div>
        </div>
<<<<<<< HEAD
=======

        {/* Spiritual message checklist */}
        <div className="glass-panel p-6 rounded-2xl border border-neutral-900 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Pastoral Administration checklist</h4>
            <div className="space-y-3">
              {[
                { label: 'Submit monthly spiritual reports to Overseer', done: true },
                { label: 'Prepare counseling session schedules for Tuesday', done: false },
                { label: 'Upload draft sermon study materials to system', done: false },
                { label: 'Review Sunday offering reports with Mary Alao', done: true }
              ].map((task, idx) => (
                <div key={idx} className="flex items-center space-x-3 text-xs">
                  <div className={`w-4 h-4 rounded border flex items-center justify-center ${
                    task.done ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'border-neutral-800'
                  }`}>
                    {task.done && <CheckCircle2 className="w-3 h-3" />}
                  </div>
                  <span className={task.done ? 'text-neutral-500 line-through' : 'text-neutral-300'}>
                    {task.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="text-[8px] font-mono text-neutral-600 text-center mt-6">
            CAC Spiritual Care Division
          </div>
        </div>
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
      </div>
    </div>
  );
}
