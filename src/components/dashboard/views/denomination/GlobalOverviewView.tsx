<<<<<<< HEAD
import React, { useEffect } from 'react';
import axios from 'axios';
import { useAppSelector, useAppDispatch } from '../../../../lib/hooks';
import { setTenants } from '../../../../lib/features/cms/cmsSlice';
=======
import React from 'react';
import { useAppSelector } from '../../../../lib/hooks';
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
import { RootState } from '../../../../lib/store';
import { UserSession } from '../../../../types';
import { Layers, Users, TrendingUp, CheckCircle2, MapPin, ShieldAlert } from 'lucide-react';

interface GlobalOverviewViewProps {
  session: UserSession;
  onOpenCreateBranch?: () => void;
}

export default function GlobalOverviewView({ session, onOpenCreateBranch }: GlobalOverviewViewProps) {
<<<<<<< HEAD
  const dispatch = useAppDispatch();
  const { tenants } = useAppSelector((state: RootState) => state.cms);
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4002';

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const res = await axios.get(`${baseUrl}/v1/denomination/overview`);
        if (res.data?.data?.branches) {
          dispatch(setTenants(res.data.data.branches));
        }
      } catch (err) {
        console.error('Failed to fetch denomination overview:', err);
      }
    };
    fetchOverview();
  }, [baseUrl, dispatch]);
=======
  const { tenants } = useAppSelector((state: RootState) => state.cms);
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

  const totalBranches = tenants.length;
  const totalConsolidatedMembers = tenants.reduce((sum, t) => sum + t.memberCount, 0);

  return (
    <div className="space-y-6">
      {/* Quick Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Denomination Size</span>
              <h3 className="text-2xl font-bold tracking-tight text-white">{totalBranches} Registered Branches</h3>
            </div>
            <div className="p-2 bg-indigo-500/10 rounded-xl">
              <Layers className="w-5 h-5 text-indigo-400" />
            </div>
          </div>
          <div className="mt-4 text-[10px] text-neutral-400">
            Operating under CAC General Council
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Consolidated Register</span>
              <h3 className="text-2xl font-bold tracking-tight text-white">{totalConsolidatedMembers.toLocaleString()} Members</h3>
            </div>
            <div className="p-2 bg-emerald-500/10 rounded-xl">
              <Users className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-[10px] text-emerald-400 font-semibold">
            <TrendingUp className="w-3.5 h-3.5 mr-1" />
            +4.2% average growth quarter-on-quarter
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">System Operations</span>
              <h3 className="text-2xl font-bold tracking-tight text-emerald-400">All Systems Online</h3>
            </div>
            <div className="p-2 bg-emerald-500/10 rounded-xl">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <div className="mt-4 text-[10px] text-neutral-400">
            Mock gateway endpoints fully active
          </div>
        </div>
      </div>

      {/* Quick Dashboard Action Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-neutral-900/40 p-5 rounded-2xl border border-neutral-900/60 flex justify-between items-center">
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Branches Registry Summary</h4>
              <p className="text-[10px] text-neutral-500">Quick list of registered assemblies under the Denomination umbrella.</p>
            </div>
            {onOpenCreateBranch && (
              <button
                onClick={onOpenCreateBranch}
                className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[10px] rounded-xl transition-all"
              >
                Register Branch
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {tenants.map((tenant) => (
              <div key={tenant.id} className="glass-panel p-5 rounded-2xl border border-neutral-900 flex flex-col justify-between group">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-widest leading-none">
                      {tenant.code || 'CAC-BRANCH'}
                    </span>
                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${
                      tenant.status === 'inactive' 
                        ? 'bg-rose-500/15 text-rose-400 border border-rose-500/20' 
                        : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                    }`}>
                      {tenant.status || 'active'}
                    </span>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors">
                      {tenant.name}
                    </h4>
                    <p className="text-[10px] text-neutral-400 flex items-center mt-1">
                      <MapPin className="w-3.5 h-3.5 mr-1 text-neutral-500" />
                      {tenant.city}, {tenant.state}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-950 flex justify-between items-center text-[10px] text-neutral-400">
                  <span className="font-semibold text-neutral-200">
                    {tenant.memberCount.toLocaleString()} Members
                  </span>
                  <span className="font-mono text-neutral-500">
                    Est. {tenant.establishedYear}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Side executive panel */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between min-h-[350px]">
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center">
              <ShieldAlert className="w-4 h-4 mr-1.5 text-indigo-400" />
              National Executive Alerts
            </h4>
            <div className="space-y-4">
              <div className="p-3.5 bg-neutral-950/40 rounded-xl border border-neutral-900 text-xs">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-neutral-300">National Youth Conference</span>
                  <span className="text-[8px] bg-indigo-500/10 text-indigo-400 px-1.5 py-0.5 rounded">Event</span>
                </div>
                <p className="text-neutral-500 leading-normal">
                  Lagos and Abuja branches are requested to consolidate their youth registry rosters by July 15th.
                </p>
              </div>

              <div className="p-3.5 bg-neutral-950/40 rounded-xl border border-neutral-900 text-xs">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-rose-400">Audit Compliance</span>
                  <span className="text-[8px] bg-rose-500/10 text-rose-400 px-1.5 py-0.5 rounded">Alert</span>
                </div>
                <p className="text-neutral-500 leading-normal">
                  Quarterly spiritual audit checkups are scheduled for next week. General Overseer will inspect the registers.
                </p>
              </div>
            </div>
          </div>
          <div className="text-[9px] text-neutral-500 text-center font-mono">
            CAC Synod Operations Desk v1.0
          </div>
        </div>
      </div>
    </div>
  );
}
