<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Tenant, UserSession } from '../../../../types';
import Modal from '../../../common/Modal';
import { Plus, CheckCircle2, Trash2 } from 'lucide-react';

interface CareLogItem {
  id: string;
  tenantId: string;
  memberId?: string;
  memberName?: string;
  title: string;
  type: string;
  date: string;
  notes: string;
  assignedTo?: string;
  status: string;
}
=======
import React from 'react';
import { Tenant, UserSession } from '../../../../types';
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

interface CareLogsViewProps {
  session: UserSession;
  tenant: Tenant;
}

export default function CareLogsView({ session, tenant }: CareLogsViewProps) {
<<<<<<< HEAD
  const activeColor = tenant.primaryColor;
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4002';

  const [careLogs, setCareLogs] = useState<CareLogItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Follow-up');
  const [memberName, setMemberName] = useState('');
  const [notes, setNotes] = useState('');

  const fetchCareLogs = async () => {
    try {
      const res = await axios.get(`${baseUrl}/v1/organization/care-logs`, {
        params: { tenantId: tenant.id, tenantCode: tenant.code },
      });
      if (res.data?.data) {
        setCareLogs(res.data.data);
      }
    } catch (err) {
      console.error('Failed to fetch care logs:', err);
    }
  };

  useEffect(() => {
    fetchCareLogs();
  }, [tenant.id, tenant.code]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !notes) return;

    try {
      const res = await axios.post(`${baseUrl}/v1/organization/care-logs`, {
        tenantId: tenant.id,
        tenantCode: tenant.code,
        title,
        type,
        memberName: memberName || undefined,
        notes,
        assignedTo: session.name,
      });
      if (res.data?.data) {
        setCareLogs([res.data.data, ...careLogs]);
      }
      setTitle('');
      setMemberName('');
      setNotes('');
      setShowForm(false);
    } catch (err) {
      console.error('Failed to create care log:', err);
    }
  };

  const handleToggleStatus = async (log: CareLogItem) => {
    const nextStatus = log.status === 'resolved' ? 'open' : 'resolved';
    try {
      const res = await axios.put(`${baseUrl}/v1/organization/care-logs/${log.id}`, { status: nextStatus });
      if (res.data?.data) {
        setCareLogs(careLogs.map((l) => (l.id === log.id ? res.data.data : l)));
      }
    } catch (err) {
      console.error('Failed to update care log:', err);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`${baseUrl}/v1/organization/care-logs/${id}`);
      setCareLogs(careLogs.filter((l) => l.id !== id));
    } catch (err) {
      console.error('Failed to delete care log:', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-neutral-900/40 p-6 rounded-2xl border border-neutral-900/60 flex justify-between items-center">
        <div>
          <h3 className="text-sm font-bold text-white mb-1">Counseling & Care logs</h3>
          <p className="text-xs text-neutral-400">Confidential check-ins, hospital visitations, and member counseling trackers.</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center space-x-1.5 px-3 py-2 text-xs font-bold text-white rounded-xl shadow-lg transition-colors"
          style={{ backgroundColor: activeColor }}
        >
          <Plus className="w-4 h-4" />
          <span>New Care Log</span>
        </button>
      </div>

      <Modal
        open={showForm}
        onClose={() => setShowForm(false)}
        title="New Pastoral Care Log"
        description="Record confidential counseling, visitation, or follow-up notes."
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              required
              placeholder="Title (e.g. Hospital Visitation)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5"
            />
            <input
              type="text"
              placeholder="Member Name (Optional)"
              value={memberName}
              onChange={(e) => setMemberName(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5"
            />
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5"
            >
              <option value="Follow-up">Follow-up</option>
              <option value="Visitation">Visitation</option>
              <option value="Counseling">Counseling</option>
              <option value="Welfare">Welfare</option>
            </select>
          </div>
          <textarea
            required
            rows={4}
            placeholder="Confidential care notes..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5"
          />
          <div className="flex justify-end space-x-2 pt-2">
            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-xs text-neutral-400">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 rounded-lg text-xs font-bold text-white" style={{ backgroundColor: activeColor }}>
              Save Care Log
            </button>
          </div>
        </form>
      </Modal>

      <div className="glass-panel p-6 rounded-2xl border border-neutral-900 space-y-4">
        {careLogs.length === 0 ? (
          <p className="text-xs text-neutral-500 text-center py-6">No pastoral care logs recorded yet.</p>
        ) : (
          careLogs.map((log) => (
            <div key={log.id} className="p-4 bg-neutral-950/40 border border-neutral-900 rounded-xl space-y-2 text-xs leading-normal">
              <div className="flex justify-between items-center gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white">{log.title}</span>
                  <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-neutral-800 text-neutral-300">
                    {log.type}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${log.status === 'resolved' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                    {log.status}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] text-neutral-500 font-mono">{log.date}</span>
                  <button
                    onClick={() => handleToggleStatus(log)}
                    title="Toggle Resolved"
                    className="p-1 text-neutral-400 hover:text-emerald-400 transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(log.id)}
                    title="Delete"
                    className="p-1 text-neutral-400 hover:text-rose-400 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <p className="text-neutral-400">{log.notes}</p>
              {log.memberName && (
                <p className="text-[10px] text-neutral-500">Member: {log.memberName}</p>
              )}
            </div>
          ))
        )}
=======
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
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
      </div>
    </div>
  );
}
