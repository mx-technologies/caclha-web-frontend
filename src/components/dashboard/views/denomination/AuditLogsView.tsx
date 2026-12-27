<<<<<<< HEAD
import React, { useEffect } from 'react';
import axios from 'axios';
import { useAppSelector, useAppDispatch } from '../../../../lib/hooks';
import { setAuditLogs } from '../../../../lib/features/cms/cmsSlice';
=======
import React from 'react';
import { useAppSelector } from '../../../../lib/hooks';
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
import { RootState } from '../../../../lib/store';
import { UserSession } from '../../../../types';

interface AuditLogsViewProps {
  session: UserSession;
}

export default function AuditLogsView({ session }: AuditLogsViewProps) {
<<<<<<< HEAD
  const dispatch = useAppDispatch();
  const { auditLogs } = useAppSelector((state: RootState) => state.cms);
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4002';

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await axios.get(`${baseUrl}/v1/denomination/audit-logs`, { params: { limit: 100 } });
        if (res.data?.data) {
          dispatch(setAuditLogs(res.data.data));
        }
      } catch (err) {
        console.error('Failed to fetch audit logs:', err);
      }
    };
    fetchLogs();
  }, [baseUrl, dispatch]);
=======
  const { auditLogs } = useAppSelector((state: RootState) => state.cms);
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

  return (
    <div className="space-y-6">
      <div className="bg-neutral-900/40 p-6 rounded-2xl border border-neutral-900/60">
        <h3 className="text-sm font-bold text-white mb-2">Denomination Operations Audit Logs</h3>
        <p className="text-xs text-neutral-400">Live operational auditing for global staff actions and local tenant mutations.</p>
      </div>

      <div className="font-mono text-xs space-y-2.5 p-4 rounded-2xl bg-neutral-950 border border-neutral-900 max-h-[500px] overflow-y-auto">
        {auditLogs.map((log) => (
          <div key={log.id} className="flex items-start space-x-3 text-neutral-400 leading-relaxed">
            <span className="text-neutral-600 select-none text-[10px] pt-0.5">{log.timestamp}</span>
            <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${
              log.level === 'error' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
              log.level === 'warn' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
              'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
            }`}>
              {log.level}
            </span>
            <span className="text-neutral-500 font-semibold text-[10px] pt-0.5">[{log.branchName || 'HQ'}]</span>
            <span className="text-neutral-300 font-semibold">{log.actor}:</span>
            <span className="flex-1 text-neutral-400">{log.action}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
