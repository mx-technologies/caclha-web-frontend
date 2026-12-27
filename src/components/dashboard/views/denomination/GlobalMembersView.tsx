<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAppSelector, useAppDispatch } from '../../../../lib/hooks';
import { setTenants, setMembers } from '../../../../lib/features/cms/cmsSlice';
=======
import React, { useState } from 'react';
import { useAppSelector } from '../../../../lib/hooks';
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
import { RootState } from '../../../../lib/store';
import { UserSession } from '../../../../types';
import PhoneDisplay from '../../../common/PhoneDisplay';
import { Search } from 'lucide-react';

interface GlobalMembersViewProps {
  session: UserSession;
}

export default function GlobalMembersView({ session }: GlobalMembersViewProps) {
<<<<<<< HEAD
  const dispatch = useAppDispatch();
  const { tenants, members } = useAppSelector((state: RootState) => state.cms);
  const [memberSearch, setMemberSearch] = useState('');
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4002';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [branchesRes, membersRes] = await Promise.all([
          axios.get(`${baseUrl}/v1/denomination/branches`),
          axios.get(`${baseUrl}/v1/denomination/members`),
        ]);
        if (branchesRes.data?.data) dispatch(setTenants(branchesRes.data.data));
        if (membersRes.data?.data) dispatch(setMembers(membersRes.data.data));
      } catch (err) {
        console.error('Failed to fetch global members:', err);
      }
    };
    fetchData();
  }, [baseUrl, dispatch]);
=======
  const { tenants, members } = useAppSelector((state: RootState) => state.cms);
  const [memberSearch, setMemberSearch] = useState('');
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

  const filteredMembers = members.filter(m => {
    const fullName = `${m.firstName} ${m.lastName}`.toLowerCase();
    const matchesSearch = fullName.includes(memberSearch.toLowerCase()) || m.email.toLowerCase().includes(memberSearch.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="bg-neutral-900/40 p-6 rounded-2xl border border-neutral-900/60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-sm font-bold text-white mb-1">Global Member Registry Search</h3>
          <p className="text-xs text-neutral-400">Spiritual auditor search to query membership directory globally.</p>
        </div>
        
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Search global members by name..."
            value={memberSearch}
            onChange={(e) => setMemberSearch(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-900 text-xs rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-neutral-800 transition-colors"
          />
        </div>
      </div>

      <div className="glass-panel rounded-2xl border border-neutral-900 overflow-hidden">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-neutral-950/80 border-b border-neutral-900 text-[10px] font-bold text-neutral-400 uppercase">
              <th className="p-4">Member Name</th>
              <th className="p-4">Branch Assembly</th>
              <th className="p-4">Email Address</th>
              <th className="p-4">Contact Phone</th>
              <th className="p-4">Small Group</th>
              <th className="p-4">Joined Date</th>
              <th className="p-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-900">
            {filteredMembers.map((m) => {
              const branchName = tenants.find(t => t.id === m.tenantId)?.name || 'Branch';
              return (
                <tr key={m.id} className="hover:bg-neutral-900/30 transition-colors">
                  <td className="p-4 font-bold text-white">{m.firstName} {m.lastName}</td>
                  <td className="p-4 text-neutral-300 font-semibold">{branchName}</td>
                  <td className="p-4 text-neutral-400"><a href={`mailto:${m.email}`} className="hover:text-indigo-400 transition-colors">{m.email}</a></td>
                  <td className="p-4 text-neutral-400">
                    <PhoneDisplay phone={m.phone} />
                  </td>
                  <td className="p-4 text-neutral-500">{m.smallGroup || 'None'}</td>
                  <td className="p-4 text-neutral-500 font-mono">{m.joinedDate}</td>
                  <td className="p-4 text-right">
                    <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${
                      m.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                      m.status === 'suspended' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                      'bg-neutral-800 text-neutral-400'
                    }`}>
                      {m.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
