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

interface PastorOverviewViewProps {
  session: UserSession;
  tenant: Tenant;
}

export default function PastorOverviewView({ session, tenant }: PastorOverviewViewProps) {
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
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-2.5 rounded-lg bg-secondary border border-border text-right">
              <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider block">Local Assembly</span>
              <span className="text-xs font-semibold text-foreground truncate block max-w-[180px]">{tenant.name}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Spiritual stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Cell Groups</span>
              <h3 className="text-2xl font-bold tracking-tight text-white">{overview?.activeCellGroupsCount ?? 0} Units Active</h3>
            </div>
            <div className="p-2 rounded-xl" style={{ backgroundColor: `${activeColor}15` }}>
              <Activity className="w-5 h-5" style={{ color: activeColor }} />
            </div>
          </div>
          <div className="mt-4 text-[10px] text-neutral-400">
            {overview?.cellGroups?.slice(0, 3).map(c => c.name).join(', ') || 'Home cell fellowships'}
          </div>
        </div>

        {canViewSermons && (
        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Sermons Tapes</span>
              <h3 className="text-2xl font-bold tracking-tight text-white">{overview?.sermonsCount ?? 0} Recorded</h3>
            </div>
            <div className="p-2 rounded-xl" style={{ backgroundColor: `${activeColor}15` }}>
              <BookOpen className="w-5 h-5" style={{ color: activeColor }} />
            </div>
          </div>
          <div className="mt-4 text-[10px] text-neutral-400">
            Excludes draft items
          </div>
        </div>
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
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
