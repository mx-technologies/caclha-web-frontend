<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAppSelector, useAppDispatch } from '../../../../lib/hooks';
import { setSermons } from '../../../../lib/features/cms/cmsSlice';
import { RootState } from '../../../../lib/store';
import { Tenant, UserSession } from '../../../../types';
import Modal from '../../../common/Modal';
import { Plus, ExternalLink } from 'lucide-react';
=======
import React, { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../../../../lib/hooks';
import { addSermon } from '../../../../lib/features/cms/cmsSlice';
import { RootState } from '../../../../lib/store';
import { Tenant, UserSession } from '../../../../types';
import { Plus } from 'lucide-react';
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

interface SermonsViewProps {
  session: UserSession;
  tenant: Tenant;
}

export default function SermonsView({ session, tenant }: SermonsViewProps) {
  const dispatch = useAppDispatch();
  const { sermons } = useAppSelector((state: RootState) => state.cms);
  const activeColor = tenant.primaryColor;
<<<<<<< HEAD
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4002';
=======
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

  const branchSermons = sermons.filter(s => s.tenantId === tenant.id);

  const [showSermonForm, setShowSermonForm] = useState(false);
  const [sTitle, setSTitle] = useState('');
  const [sPreacher, setSPreacher] = useState(session.name);
  const [sSeries, setSSeries] = useState('');
  const [sDuration, setSDuration] = useState('45 mins');
<<<<<<< HEAD
  const [sLink, setSLink] = useState('');
  const [sStatus, setSStatus] = useState<'published' | 'draft'>('published');

  useEffect(() => {
    const fetchSermons = async () => {
      try {
        const res = await axios.get(`${baseUrl}/v1/organization/sermons`, {
          params: { tenantId: tenant.id, tenantCode: tenant.code },
        });
        if (res.data?.data) {
          dispatch(setSermons(res.data.data));
        }
      } catch (err) {
        console.error('Failed to fetch sermons:', err);
      }
    };
    fetchSermons();
  }, [tenant.id, tenant.code, baseUrl, dispatch]);

  const handleAddSermon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sTitle || !sPreacher) return;

    try {
      const res = await axios.post(`${baseUrl}/v1/organization/sermons`, {
        tenantId: tenant.id,
        tenantCode: tenant.code,
        title: sTitle,
        preacher: sPreacher,
        series: sSeries || undefined,
        duration: sDuration,
        link: sLink || undefined,
        status: sStatus,
      });
      if (res.data?.data) {
        dispatch(setSermons([res.data.data, ...sermons]));
      }
    } catch (err) {
      console.error('Failed to create sermon:', err);
    }

    setSTitle('');
    setSSeries('');
    setSLink('');
=======
  const [sStatus, setSStatus] = useState<'published' | 'draft'>('published');

  const handleAddSermon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sTitle || !sPreacher) return;

    dispatch(addSermon({
      tenantId: tenant.id,
      title: sTitle,
      preacher: sPreacher,
      series: sSeries || undefined,
      duration: sDuration,
      status: sStatus
    }));

    setSTitle('');
    setSSeries('');
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
    setShowSermonForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-neutral-900/40 p-6 rounded-2xl border border-neutral-900/60 flex justify-between items-center">
        <div>
          <h3 className="text-sm font-bold text-white mb-1">Sermon Tape Catalog Manager</h3>
          <p className="text-xs text-neutral-400">Log sermon topics, series, duration, and draft statuses.</p>
        </div>
        
        <button
<<<<<<< HEAD
          onClick={() => setShowSermonForm(true)}
=======
          onClick={() => setShowSermonForm(!showSermonForm)}
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
          className="flex items-center space-x-1.5 px-3 py-2 text-xs font-bold text-white rounded-xl shadow-lg transition-colors"
          style={{ backgroundColor: activeColor }}
        >
          <Plus className="w-4 h-4" />
          <span>Record Sermon</span>
        </button>
      </div>

<<<<<<< HEAD
      {/* Add Sermon modal */}
      <Modal
        open={showSermonForm}
        onClose={() => setShowSermonForm(false)}
        title="Record Sermon Entry"
        description="Log a sermon tape, series, duration, and publication status."
      >
        <form onSubmit={handleAddSermon} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
=======
      {/* Add Sermon block */}
      {showSermonForm && (
        <div className="glass-panel p-6 rounded-2xl border transition-all" style={{ borderColor: `${activeColor}30` }}>
          <h4 className="text-xs font-bold text-white mb-4 uppercase tracking-wider flex items-center">
            <Plus className="w-4 h-4 mr-1.5" style={{ color: activeColor }} />
            Record Sermon tape entry
          </h4>
          <form onSubmit={handleAddSermon} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-neutral-400">SERMON TOPIC / TITLE</label>
              <input
                type="text"
                required
                placeholder="e.g. Walking in Covenant Power"
                value={sTitle}
                onChange={(e) => setSTitle(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-4 py-2.5 focus:outline-none focus:border-neutral-800 transition-colors"
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-neutral-400">PREACHER IN CHARGE</label>
              <input
                type="text"
                required
                value={sPreacher}
                onChange={(e) => setSPreacher(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-4 py-2.5 focus:outline-none focus:border-neutral-800 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-neutral-400">SERMON SERIES (OPTIONAL)</label>
              <input
                type="text"
                placeholder="e.g. Pillars of Faith"
                value={sSeries}
                onChange={(e) => setSSeries(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-4 py-2.5 focus:outline-none focus:border-neutral-800 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-neutral-400">DURATION</label>
              <input
                type="text"
                required
                placeholder="45 mins"
                value={sDuration}
                onChange={(e) => setSDuration(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-4 py-2.5 focus:outline-none focus:border-neutral-800 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
<<<<<<< HEAD
              <label className="text-[10px] font-bold text-neutral-400">SERMON LINK (URL)</label>
              <input
                type="url"
                placeholder="https://youtube.com/watch?v=... or audio URL"
                value={sLink}
                onChange={(e) => setSLink(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-4 py-2.5 focus:outline-none focus:border-neutral-800 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
=======
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
              <label className="text-[10px] font-bold text-neutral-400">STATUS TYPE</label>
              <select
                value={sStatus}
                onChange={(e) => setSStatus(e.target.value as any)}
                className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-4 py-2.5 focus:outline-none focus:border-neutral-800 transition-colors"
              >
                <option value="published">Publish instantly</option>
                <option value="draft">Save draft</option>
              </select>
            </div>

            <div className="sm:col-span-2 flex justify-end space-x-2 pt-2">
              <button
                type="button"
                onClick={() => setShowSermonForm(false)}
                className="px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-xl text-neutral-400 hover:text-white text-xs font-bold transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-white text-xs font-bold shadow-lg transition-colors"
                style={{ backgroundColor: activeColor }}
              >
                Record Sermon
              </button>
            </div>
          </form>
<<<<<<< HEAD
      </Modal>
=======
        </div>
      )}
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

      {/* Sermons Table */}
      <div className="glass-panel rounded-2xl border border-neutral-900 overflow-hidden">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-neutral-950/80 border-b border-neutral-900 text-[10px] font-bold text-neutral-400 uppercase">
              <th className="p-4">Sermon Topic / Title</th>
              <th className="p-4">Preacher</th>
              <th className="p-4">Series Name</th>
              <th className="p-4">Duration</th>
              <th className="p-4">Date logged</th>
<<<<<<< HEAD
              <th className="p-4">Sermon Link</th>
=======
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
              <th className="p-4">Views count</th>
              <th className="p-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-900">
            {branchSermons.map((s) => (
              <tr key={s.id} className="hover:bg-neutral-900/30 transition-colors">
                <td className="p-4 font-bold text-white">{s.title}</td>
                <td className="p-4 text-neutral-400">{s.preacher}</td>
                <td className="p-4 text-neutral-400">{s.series || '-'}</td>
                <td className="p-4 text-neutral-500 font-mono">{s.duration}</td>
                <td className="p-4 text-neutral-500 font-mono">{s.date}</td>
<<<<<<< HEAD
                <td className="p-4">
                  {s.link ? (
                    <a
                      href={s.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 text-indigo-400 hover:text-indigo-300 font-medium underline underline-offset-2"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open</span>
                    </a>
                  ) : (
                    <span className="text-neutral-500">-</span>
                  )}
                </td>
=======
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                <td className="p-4 text-neutral-500 font-mono">{s.views} views</td>
                <td className="p-4 text-right">
                  <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${
                    s.status === 'published' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                    'bg-neutral-800 text-neutral-400'
                  }`}>
                    {s.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
