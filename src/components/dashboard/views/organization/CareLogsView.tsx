import React from 'react';
import { Tenant, UserSession } from '../../../../types';

interface CareLogsViewProps {
  session: UserSession;
  tenant: Tenant;
}

export default function CareLogsView({ session, tenant }: CareLogsViewProps) {
  return (
    <div className="space-y-6">
      <div className="bg-neutral-900/40 p-6 rounded-2xl border border-neutral-900/60">
        <h3 className="text-sm font-bold text-white mb-2">Counseling & Care logs</h3>
        <p className="text-xs text-neutral-400">Confidential check-ins and member counseling trackers.</p>
      </div>

      <div className="glass-panel p-6 rounded-2xl border border-neutral-900 space-y-4">
        <div className="p-4 bg-neutral-950/40 border border-neutral-900 rounded-xl space-y-2 text-xs leading-normal">
          <div className="flex justify-between items-center">
            <span className="font-bold text-white">Visit with Dada Family</span>
            <span className="text-[9px] text-neutral-500 font-mono">2026-06-12</span>
          </div>
          <p className="text-neutral-400">
            Spoke with Dada family regarding welfare check. Expressed gratitude for the choir robes donation. Will visit again next month.
          </p>
        </div>

        <div className="p-4 bg-neutral-950/40 border border-neutral-900 rounded-xl space-y-2 text-xs leading-normal">
          <div className="flex justify-between items-center">
            <span className="font-bold text-white">Counseling Session: New Convert Tunde</span>
            <span className="text-[9px] text-neutral-500 font-mono">2026-06-08</span>
          </div>
          <p className="text-neutral-400">
            Session focused on foundational faith pillars and enrolling Tunde in the baptism class. Highly responsive and committed.
          </p>
        </div>
      </div>
    </div>
  );
}
