<<<<<<< HEAD
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { UserSession, MemberRecord } from '../../../../types';
import PhoneDisplay from '../../../common/PhoneDisplay';
import { Search, ShieldCheck } from 'lucide-react';

interface MinisterItem extends MemberRecord {
  branchName?: string;
}
=======
import React from 'react';
import { UserSession } from '../../../../types';
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

interface MinistersViewProps {
  session: UserSession;
}

export default function MinistersView({ session }: MinistersViewProps) {
<<<<<<< HEAD
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4002';
  const [ministers, setMinisters] = useState<MinisterItem[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchMinisters = async () => {
      try {
        const res = await axios.get(`${baseUrl}/v1/denomination/ministers`, {
          params: search ? { search } : undefined,
        });
        if (res.data?.data) setMinisters(res.data.data);
      } catch (err) {
        console.error('Failed to fetch ministers:', err);
      }
    };
    fetchMinisters();
  }, [baseUrl, search]);

  return (
    <div className="space-y-6">
      <div className="bg-neutral-900/40 p-6 rounded-2xl border border-neutral-900/60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-sm font-bold text-white mb-1">Ordained Ministers</h3>
          <p className="text-xs text-neutral-400">Ordination records and minister credentials across all assemblies.</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Search ministers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-900 text-xs rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-neutral-800"
          />
        </div>
      </div>

      <div className="glass-panel rounded-2xl border border-neutral-900 overflow-hidden">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-neutral-950/80 border-b border-neutral-900 text-[10px] font-bold text-neutral-400 uppercase">
              <th className="p-4">Minister</th>
              <th className="p-4">Ordination Rank</th>
              <th className="p-4">Branch</th>
              <th className="p-4">Email</th>
              <th className="p-4">Phone</th>
              <th className="p-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-900">
            {ministers.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-6 text-center text-neutral-500">
                  No ordained ministers found.
                </td>
              </tr>
            ) : (
              ministers.map((m) => (
                <tr key={m.id} className="hover:bg-neutral-900/30 transition-colors">
                  <td className="p-4 font-bold text-white flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-indigo-400" />
                    <span>{m.firstName} {m.lastName}</span>
                  </td>
                  <td className="p-4 uppercase font-mono text-[10px] text-indigo-300">{m.category}</td>
                  <td className="p-4 text-neutral-300">{m.branchName || 'HQ'}</td>
                  <td className="p-4 text-neutral-400">{m.email}</td>
                  <td className="p-4 text-neutral-400"><PhoneDisplay phone={m.phone} /></td>
                  <td className="p-4 text-right">
                    <span className="px-2 py-0.5 rounded text-[8px] font-bold uppercase bg-emerald-500/10 text-emerald-400">
                      {m.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
=======
  return (
    <div className="space-y-6">
      <div className="bg-neutral-900/40 p-6 rounded-2xl border border-neutral-900/60">
        <h3 className="text-sm font-bold text-white mb-2">Ordained Ministers</h3>
        <p className="text-xs text-neutral-400">Ordination records and minister credentials.</p>
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
      </div>
    </div>
  );
}
