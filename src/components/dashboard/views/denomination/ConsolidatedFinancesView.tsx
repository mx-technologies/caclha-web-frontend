<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAppSelector, useAppDispatch } from '../../../../lib/hooks';
import { setTenants, setFinances } from '../../../../lib/features/cms/cmsSlice';
=======
import React, { useState } from 'react';
import { useAppSelector } from '../../../../lib/hooks';
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
import { RootState } from '../../../../lib/store';
import { UserSession } from '../../../../types';
import { Search } from 'lucide-react';

interface ConsolidatedFinancesViewProps {
  session: UserSession;
}

export default function ConsolidatedFinancesView({ session }: ConsolidatedFinancesViewProps) {
<<<<<<< HEAD
  const dispatch = useAppDispatch();
  const { tenants, finances } = useAppSelector((state: RootState) => state.cms);
  const [financeSearch, setFinanceSearch] = useState('');
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4002';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [branchesRes, financesRes] = await Promise.all([
          axios.get(`${baseUrl}/v1/denomination/branches`),
          axios.get(`${baseUrl}/v1/denomination/finances`),
        ]);
        if (branchesRes.data?.data) dispatch(setTenants(branchesRes.data.data));
        if (financesRes.data?.data) dispatch(setFinances(financesRes.data.data));
      } catch (err) {
        console.error('Failed to fetch consolidated finances:', err);
      }
    };
    fetchData();
  }, [baseUrl, dispatch]);
=======
  const { tenants, finances } = useAppSelector((state: RootState) => state.cms);
  const [financeSearch, setFinanceSearch] = useState('');
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

  const filteredFinances = finances.filter(f => {
    const contributor = f.contributorName?.toLowerCase() || '';
    const notes = f.notes?.toLowerCase() || '';
    const matchesSearch = contributor.includes(financeSearch.toLowerCase()) || notes.includes(financeSearch.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="bg-neutral-900/40 p-6 rounded-2xl border border-neutral-900/60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-sm font-bold text-white mb-1">Consolidated Financial Audits</h3>
          <p className="text-xs text-neutral-400">Perform oversight and inspect ledgers across all church branches.</p>
        </div>
        
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={financeSearch}
            onChange={(e) => setFinanceSearch(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-900 text-xs rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-neutral-800 transition-colors"
          />
        </div>
      </div>

      <div className="glass-panel rounded-2xl border border-neutral-900 overflow-hidden">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-neutral-950/80 border-b border-neutral-900 text-[10px] font-bold text-neutral-400 uppercase">
              <th className="p-4">Date</th>
              <th className="p-4">Branch</th>
              <th className="p-4">Contributor / Recipient</th>
              <th className="p-4">Category</th>
              <th className="p-4">Purpose/Notes</th>
              <th className="p-4 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-900">
            {filteredFinances.map((f) => {
              const branchName = tenants.find(t => t.id === f.tenantId)?.name || 'Branch';
              return (
                <tr key={f.id} className="hover:bg-neutral-900/30 transition-colors">
                  <td className="p-4 text-neutral-500 font-mono">{f.date}</td>
                  <td className="p-4 font-semibold text-neutral-300">{branchName}</td>
                  <td className="p-4 text-neutral-200">{f.contributorName || 'N/A'}</td>
                  <td className="p-4">
                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${
                      f.category === 'tithe' ? 'bg-emerald-500/10 text-emerald-400' :
                      f.category === 'offering' ? 'bg-indigo-500/10 text-indigo-400' :
                      f.category === 'donation' ? 'bg-cyan-500/10 text-cyan-400' :
                      'bg-rose-500/10 text-rose-400'
                    }`}>
                      {f.category}
                    </span>
                  </td>
                  <td className="p-4 text-neutral-500 truncate max-w-[200px]">{f.notes || '-'}</td>
                  <td className={`p-4 text-right font-bold ${f.category === 'expense' ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {f.category === 'expense' ? '-' : '+'} ₦{f.amount.toLocaleString()}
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
