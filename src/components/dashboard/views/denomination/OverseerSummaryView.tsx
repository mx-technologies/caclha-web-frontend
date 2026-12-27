<<<<<<< HEAD
import React, { useEffect } from 'react';
import axios from 'axios';
import { useAppSelector, useAppDispatch } from '../../../../lib/hooks';
import { setTenants, setFinances } from '../../../../lib/features/cms/cmsSlice';
=======
import React from 'react';
import { useAppSelector } from '../../../../lib/hooks';
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
import { RootState } from '../../../../lib/store';
import { UserSession } from '../../../../types';
import { DollarSign, FileText, TrendingUp, Search } from 'lucide-react';

interface OverseerSummaryViewProps {
  session: UserSession;
}

export default function OverseerSummaryView({ session }: OverseerSummaryViewProps) {
<<<<<<< HEAD
  const dispatch = useAppDispatch();
  const { tenants, finances } = useAppSelector((state: RootState) => state.cms);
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
        console.error('Failed to fetch overseer summary:', err);
      }
    };
    fetchData();
  }, [baseUrl, dispatch]);
=======
  const { tenants, finances } = useAppSelector((state: RootState) => state.cms);
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

  const totalGiving = finances
    .filter(f => f.category !== 'expense')
    .reduce((sum, f) => sum + f.amount, 0);

  const totalExpenses = finances
    .filter(f => f.category === 'expense')
    .reduce((sum, f) => sum + f.amount, 0);

  return (
    <div className="space-y-6">
      {/* Consolidated Summary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Consolidated Income</span>
              <h3 className="text-2xl font-bold tracking-tight text-emerald-400">₦{totalGiving.toLocaleString()}</h3>
            </div>
            <div className="p-2 bg-emerald-500/10 rounded-xl">
              <DollarSign className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <div className="mt-4 text-[10px] text-neutral-400">
            Tithes, Offerings & Pledges across all nodes
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Consolidated Expenses</span>
              <h3 className="text-2xl font-bold tracking-tight text-rose-400">₦{totalExpenses.toLocaleString()}</h3>
            </div>
            <div className="p-2 bg-rose-500/10 rounded-xl">
              <FileText className="w-5 h-5 text-rose-400" />
            </div>
          </div>
          <div className="mt-4 text-[10px] text-neutral-400">
            Operating expenditures and branch building funds
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Net Surplus Balance</span>
              <h3 className="text-2xl font-bold tracking-tight text-white">₦{(totalGiving - totalExpenses).toLocaleString()}</h3>
            </div>
            <div className="p-2 bg-indigo-500/10 rounded-xl">
              <TrendingUp className="w-5 h-5 text-indigo-400" />
            </div>
          </div>
          <div className="mt-4 text-[10px] text-neutral-400 font-semibold text-emerald-400">
            Healthy financial margin (Surplus)
          </div>
        </div>
      </div>

      {/* Consolidated statistics table */}
      <div className="glass-panel p-6 rounded-2xl border border-neutral-900">
        <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-6 flex items-center">
          <Search className="w-4 h-4 mr-1.5 text-indigo-400" />
          Consolidated Spiritual Statistics by Branch
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {tenants.map((t) => {
            const branchFinances = finances.filter(f => f.tenantId === t.id);
            const branchGiving = branchFinances.filter(f => f.category !== 'expense').reduce((s, f) => s + f.amount, 0);
            const branchExpenses = branchFinances.filter(f => f.category === 'expense').reduce((s, f) => s + f.amount, 0);

            return (
              <div key={t.id} className="p-4 bg-neutral-950/40 rounded-xl border border-neutral-900 text-xs space-y-3">
                <div className="flex justify-between items-center border-b border-neutral-900 pb-2">
                  <span className="font-bold text-white">{t.name}</span>
                  <span className="text-[8px] px-1.5 py-0.5 rounded font-bold uppercase" style={{ backgroundColor: `${t.primaryColor}20`, color: t.primaryColor }}>
                    {t.city}
                  </span>
                </div>
                
                <div className="space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Active Register Size:</span>
                    <span className="font-bold text-neutral-200">{t.memberCount} members</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Tithe Collections:</span>
                    <span className="font-bold text-emerald-400">₦{branchGiving.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Expenses Logged:</span>
                    <span className="font-bold text-rose-400">₦{branchExpenses.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
