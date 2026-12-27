<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAppSelector, useAppDispatch } from '../../../../lib/hooks';
import { setFinances } from '../../../../lib/features/cms/cmsSlice';
import { RootState } from '../../../../lib/store';
import { Tenant, UserSession } from '../../../../types';
import Modal from '../../../common/Modal';
=======
import React, { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../../../../lib/hooks';
import { addFinancialRecord } from '../../../../lib/features/cms/cmsSlice';
import { RootState } from '../../../../lib/store';
import { Tenant, UserSession } from '../../../../types';
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
import { Plus, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

interface ContributionsViewProps {
  session: UserSession;
  tenant: Tenant;
}

export default function ContributionsView({ session, tenant }: ContributionsViewProps) {
  const dispatch = useAppDispatch();
  const { finances } = useAppSelector((state: RootState) => state.cms);
  const activeColor = tenant.primaryColor;
<<<<<<< HEAD
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4002';
=======
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

  const branchFinances = finances.filter(f => f.tenantId === tenant.id);

  // States for Treasurer
  const [showFinanceForm, setShowFinanceForm] = useState(false);
  const [fCategory, setFCategory] = useState<'tithe' | 'offering' | 'donation' | 'expense'>('tithe');
  const [fName, setFName] = useState('');
  const [fAmount, setFAmount] = useState('');
  const [fNotes, setFNotes] = useState('');

<<<<<<< HEAD
  useEffect(() => {
    const fetchFinances = async () => {
      try {
        const res = await axios.get(`${baseUrl}/v1/organization/finances`, {
          params: { tenantId: tenant.id, tenantCode: tenant.code },
        });
        if (res.data?.data) {
          dispatch(setFinances(res.data.data));
        }
      } catch (err) {
        console.error('Failed to fetch finances:', err);
      }
    };
    fetchFinances();
  }, [tenant.id, tenant.code, baseUrl, dispatch]);

  const handleAddFinance = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fAmount || isNaN(parseFloat(fAmount))) return;

    try {
      const res = await axios.post(`${baseUrl}/v1/organization/finances`, {
        tenantId: tenant.id,
        tenantCode: tenant.code,
        contributorName: fCategory === 'expense' ? fName : (fName || 'Anonymous'),
        category: fCategory,
        amount: parseFloat(fAmount),
        notes: fNotes || undefined,
      });
      if (res.data?.data) {
        dispatch(setFinances([res.data.data, ...finances]));
      }
    } catch (err) {
      console.error('Failed to add financial record:', err);
    }
=======
  const handleAddFinance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fAmount || isNaN(parseFloat(fAmount))) return;

    dispatch(addFinancialRecord({
      tenantId: tenant.id,
      contributorName: fCategory === 'expense' ? fName : (fName || 'Anonymous'),
      category: fCategory,
      amount: parseFloat(fAmount),
      notes: fNotes || undefined
    }));
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

    setFName('');
    setFAmount('');
    setFNotes('');
    setShowFinanceForm(false);
  };

  const totalRevenue = branchFinances
    .filter(f => f.category !== 'expense')
    .reduce((sum, f) => sum + f.amount, 0);

  const totalExpenseOut = branchFinances
    .filter(f => f.category === 'expense')
    .reduce((sum, f) => sum + f.amount, 0);

  return (
    <div className="space-y-6">
      {/* Financial stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Tithes & Offerings</span>
              <h3 className="text-2xl font-bold tracking-tight text-emerald-400">₦{totalRevenue.toLocaleString()}</h3>
            </div>
            <div className="p-2 bg-emerald-500/10 rounded-xl">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <div className="mt-4 text-[10px] text-neutral-400">
            Total inflows logged at this branch assembly
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Outflows & Spending</span>
              <h3 className="text-2xl font-bold tracking-tight text-rose-400">₦{totalExpenseOut.toLocaleString()}</h3>
            </div>
            <div className="p-2 bg-rose-500/10 rounded-xl">
              <TrendingDown className="w-5 h-5 text-rose-400" />
            </div>
          </div>
          <div className="mt-4 text-[10px] text-neutral-400">
            Operating expenditures and repair outflows
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Net Assembly Surplus</span>
              <h3 className="text-2xl font-bold tracking-tight text-white">₦{(totalRevenue - totalExpenseOut).toLocaleString()}</h3>
            </div>
            <div className="p-2 rounded-xl" style={{ backgroundColor: `${activeColor}15` }}>
              <DollarSign className="w-5 h-5" style={{ color: activeColor }} />
            </div>
          </div>
          <div className="mt-4 text-[10px] text-emerald-400 font-semibold">
            Surplus cash reserves logged locally
          </div>
        </div>
      </div>

      {/* Ledger Table */}
      <div className="space-y-4">
        <div className="bg-neutral-900/40 p-5 rounded-2xl border border-neutral-900/60 flex justify-between items-center">
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Assembly Financial Ledger</h4>
            <p className="text-[10px] text-neutral-500">Chronological transaction record for this branch.</p>
          </div>
          <button
<<<<<<< HEAD
            onClick={() => setShowFinanceForm(true)}
=======
            onClick={() => setShowFinanceForm(!showFinanceForm)}
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
            className="flex items-center space-x-1.5 px-3 py-2 text-[10px] font-bold text-white rounded-xl shadow-lg transition-colors"
            style={{ backgroundColor: activeColor }}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Log Transaction</span>
          </button>
        </div>

<<<<<<< HEAD
        {/* Add finance modal */}
        <Modal
          open={showFinanceForm}
          onClose={() => setShowFinanceForm(false)}
          title="Log Financial Record"
          description="Record a tithe, offering, special donation, or operating expense."
        >
=======
        {/* Add finance form */}
        {showFinanceForm && (
          <div className="glass-panel p-6 rounded-2xl border transition-all" style={{ borderColor: `${activeColor}30` }}>
            <h4 className="text-xs font-bold text-white mb-4 uppercase tracking-wider flex items-center">
              <Plus className="w-4 h-4 mr-1.5" style={{ color: activeColor }} />
              Log Financial record
            </h4>
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
            <form onSubmit={handleAddFinance} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-neutral-400">TRANSACTION TYPE / CATEGORY</label>
                <select
                  value={fCategory}
                  onChange={(e) => setFCategory(e.target.value as any)}
                  className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-4 py-2.5 focus:outline-none focus:border-neutral-800 transition-colors"
                >
                  <option value="tithe">Tithe Inflow</option>
                  <option value="offering">Sunday Collection Offering</option>
                  <option value="donation">Special Donation</option>
                  <option value="expense">Operating Expense Outflow</option>
                </select>
              </div>
              
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-neutral-400">
                  {fCategory === 'expense' ? 'RECIPIENT / VENDOR NAME' : 'CONTRIBUTOR NAME (OPTIONAL)'}
                </label>
                <input
                  type="text"
                  placeholder={fCategory === 'expense' ? 'e.g. Ikeja Electric' : 'e.g. Bro Abiodun'}
                  value={fName}
                  onChange={(e) => setFName(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-4 py-2.5 focus:outline-none focus:border-neutral-800 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-neutral-400">AMOUNT (₦)</label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 50000"
                  value={fAmount}
                  onChange={(e) => setFAmount(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-4 py-2.5 focus:outline-none focus:border-neutral-800 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-neutral-400">DESCRIPTION NOTES</label>
                <input
                  type="text"
                  placeholder="e.g. Sunday collection service tithes"
                  value={fNotes}
                  onChange={(e) => setFNotes(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-4 py-2.5 focus:outline-none focus:border-neutral-800 transition-colors"
                />
              </div>

              <div className="sm:col-span-2 flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowFinanceForm(false)}
                  className="px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-xl text-neutral-400 hover:text-white text-xs font-bold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-white text-xs font-bold shadow-lg transition-colors"
                  style={{ backgroundColor: activeColor }}
                >
                  Log Record
                </button>
              </div>
            </form>
<<<<<<< HEAD
        </Modal>
=======
          </div>
        )}
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

        {/* Ledger Listing table */}
        <div className="glass-panel rounded-2xl border border-neutral-900 overflow-hidden">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-neutral-950/80 border-b border-neutral-900 text-[10px] font-bold text-neutral-400 uppercase">
                <th className="p-4">Date</th>
                <th className="p-4">Contributor / Recipient</th>
                <th className="p-4">Category</th>
                <th className="p-4">Notes</th>
                <th className="p-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-900">
              {branchFinances.map((f) => (
                <tr key={f.id} className="hover:bg-neutral-900/30 transition-colors">
                  <td className="p-4 text-neutral-500 font-mono">{f.date}</td>
                  <td className="p-4 font-bold text-white">{f.contributorName || 'Anonymous'}</td>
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
                  <td className="p-4 text-neutral-500">{f.notes || '-'}</td>
                  <td className={`p-4 text-right font-bold ${f.category === 'expense' ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {f.category === 'expense' ? '-' : '+'} ₦{f.amount.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
