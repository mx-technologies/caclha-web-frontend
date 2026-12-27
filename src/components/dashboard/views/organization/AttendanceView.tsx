<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAppSelector, useAppDispatch } from '../../../../lib/hooks';
import { 
  setAttendanceSessions,
  setMembers,
  setFinances,
=======
import React, { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../../../../lib/hooks';
import { 
  logAttendanceSession, 
  addFinancialRecord 
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
} from '../../../../lib/features/cms/cmsSlice';
import { RootState } from '../../../../lib/store';
import { Tenant, UserSession, AttendanceSession } from '../../../../types';
import PhoneDisplay from '../../../common/PhoneDisplay';
import { QrCode, ClipboardCheck, Check } from 'lucide-react';

interface AttendanceViewProps {
  session: UserSession;
  tenant: Tenant;
}

export default function AttendanceView({ session, tenant }: AttendanceViewProps) {
  const dispatch = useAppDispatch();
<<<<<<< HEAD
  const { attendanceSessions: allAttendanceSessions, members, finances } = useAppSelector((state: RootState) => state.cms);
  const activeColor = tenant.primaryColor;
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4002';
=======
  const { attendanceSessions: allAttendanceSessions, members } = useAppSelector((state: RootState) => state.cms);
  const activeColor = tenant.primaryColor;
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

  const branchMembers = members.filter(m => m.tenantId === tenant.id);
  const branchAttendanceSessions = allAttendanceSessions.filter(a => a.tenantId === tenant.id);

  // Attendance State
  const [attType, setAttType] = useState<AttendanceSession['type']>('Sunday Service');
  const [attDate, setAttDate] = useState(new Date().toISOString().substring(0, 10));
  const [attendancePresentIds, setAttendancePresentIds] = useState<string[]>([]);
  const [qrCodeToken, setQrCodeToken] = useState('');
  const [isGeneratingQr, setIsGeneratingQr] = useState(false);
  const [scannedTokensCount, setScannedTokensCount] = useState(0);

<<<<<<< HEAD
  useEffect(() => {
    const fetchAttendanceData = async () => {
      try {
        const [attRes, memRes] = await Promise.all([
          axios.get(`${baseUrl}/v1/organization/attendance`, {
            params: { tenantId: tenant.id, tenantCode: tenant.code },
          }),
          axios.get(`${baseUrl}/v1/organization/members`, {
            params: { tenantId: tenant.id, tenantCode: tenant.code },
          }),
        ]);
        if (attRes.data?.data) dispatch(setAttendanceSessions(attRes.data.data));
        if (memRes.data?.data) dispatch(setMembers(memRes.data.data));
      } catch (err) {
        console.error('Failed to fetch attendance data:', err);
      }
    };
    fetchAttendanceData();
  }, [tenant.id, tenant.code, baseUrl, dispatch]);

  const submitAttendanceSession = async (presentIds: string[], absentIds: string[], token?: string) => {
    try {
      const res = await axios.post(`${baseUrl}/v1/organization/attendance`, {
        tenantId: tenant.id,
        tenantCode: tenant.code,
        date: attDate,
        type: attType,
        presentIds,
        absentIds,
        qrCodeToken: token,
      });
      if (res.data?.data) {
        dispatch(setAttendanceSessions([res.data.data, ...allAttendanceSessions]));
      }
    } catch (err) {
      console.error('Failed to log attendance session:', err);
    }
  };

=======
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
  const latestSession = branchAttendanceSessions[0];
  const absentMembers = latestSession
    ? branchMembers.filter(m => latestSession.absentIds.includes(m.id))
    : [];

  return (
    <div className="space-y-6">
      <div className="bg-neutral-900/40 p-6 rounded-2xl border border-neutral-900/60">
        <h3 className="text-sm font-bold text-white mb-2">Attendance Tracker</h3>
        <p className="text-xs text-neutral-400">Log service attendance manually, generate secure QR Codes for mobile self-checkin, and trace absentee followups.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          
          <div className="glass-panel p-6 rounded-2xl border border-neutral-900 space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <QrCode className="w-5 h-5 text-indigo-400" />
                <h4 className="text-xs font-bold text-white uppercase">QR Self-Checkin Beacon</h4>
              </div>
              {qrCodeToken && (
                <span className="px-2 py-0.5 rounded text-[8px] font-bold uppercase bg-emerald-500/10 text-emerald-400">
                  Beacon Active
                </span>
              )}
            </div>

            {!qrCodeToken ? (
              <div className="py-6 text-center space-y-3">
                <p className="text-xs text-neutral-400">Generate a unique session QR code for projecting in the sanctuary or sharing in cell WhatsApp groups.</p>
                <button
<<<<<<< HEAD
                  onClick={async () => {
                    setIsGeneratingQr(true);
                    try {
                      const res = await axios.post(`${baseUrl}/v1/organization/attendance/qr-token`);
                      setQrCodeToken(res.data?.data?.qrCodeToken || `qr-session-${Date.now()}`);
                      setScannedTokensCount(0);
                    } catch {
                      setQrCodeToken(`qr-session-${Date.now()}`);
                    } finally {
                      setIsGeneratingQr(false);
                    }
=======
                  onClick={() => {
                    setIsGeneratingQr(true);
                    setTimeout(() => {
                      setQrCodeToken(`qr-session-${Date.now()}`);
                      setScannedTokensCount(0);
                      setIsGeneratingQr(false);
                    }, 1000);
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                  }}
                  className="px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-white hover:border-neutral-700 text-xs font-bold transition-all inline-flex items-center space-x-2"
                >
                  {isGeneratingQr ? (
                    <span>Activating...</span>
                  ) : (
                    <>
                      <QrCode className="w-4 h-4" />
                      <span>Generate Session QR</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-neutral-200">
                  <div className="w-40 h-40 bg-neutral-100 flex items-center justify-center border-4 border-neutral-900 rounded-lg relative overflow-hidden">
                    <div className="grid grid-cols-5 gap-1.5 p-3 opacity-90">
                      {Array.from({ length: 25 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-5 h-5 rounded-sm ${
                            (i % 2 === 0 && i % 3 === 0) || i === 0 || i === 4 || i === 20 || i === 24 
                              ? 'bg-neutral-900' 
                              : 'bg-transparent'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-transparent pointer-events-none" />
                  </div>
                  <span className="text-[8px] font-mono text-neutral-500 mt-2 font-bold uppercase">{qrCodeToken}</span>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <h5 className="text-xs font-bold text-white">Live Scan Simulation</h5>
                    <p className="text-[11px] text-neutral-400">Proj-Screen status: Simulating member self-checkins via local GPS and church network validation.</p>
                  </div>

                  <div className="p-3 bg-neutral-950/40 border border-neutral-900 rounded-xl">
                    <p className="text-xs font-bold text-white">{scannedTokensCount} Member Scans</p>
                    <p className="text-[10px] text-neutral-500">Picked up via local mobile app checkins.</p>
                  </div>

                  <div className="flex space-x-2">
                    <button
<<<<<<< HEAD
                      onClick={async () => {
                        if (scannedTokensCount < branchMembers.length) {
                          setScannedTokensCount(prev => prev + 1);
                          const randomMem = branchMembers[scannedTokensCount % branchMembers.length];
                          try {
                            const res = await axios.post(`${baseUrl}/v1/organization/finances`, {
                              tenantId: tenant.id,
                              tenantCode: tenant.code,
                              contributorName: `${randomMem.firstName} ${randomMem.lastName} (Self)`,
                              category: 'donation',
                              amount: 0,
                              notes: 'QR Code Checkin',
                            });
                            if (res.data?.data) {
                              dispatch(setFinances([res.data.data, ...finances]));
                            }
                          } catch (err) {
                            console.error('QR checkin log failed:', err);
                          }
=======
                      onClick={() => {
                        if (scannedTokensCount < branchMembers.length) {
                          setScannedTokensCount(prev => prev + 1);
                          const randomMem = branchMembers[scannedTokensCount % branchMembers.length];
                          dispatch(addFinancialRecord({
                            tenantId: tenant.id,
                            contributorName: `${randomMem.firstName} ${randomMem.lastName} (Self)`,
                            category: 'donation',
                            amount: 0,
                            notes: 'QR Code Checkin'
                          }));
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                        }
                      }}
                      className="flex-1 px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-white hover:text-white text-xs font-bold transition-all text-center"
                    >
                      Simulate Scan
                    </button>
                    <button
<<<<<<< HEAD
                      onClick={async () => {
                        const presentIds = branchMembers.slice(0, Math.min(scannedTokensCount + 2, branchMembers.length)).map(m => m.id);
                        const absentIds = branchMembers.filter(m => !presentIds.includes(m.id)).map(m => m.id);
                        await submitAttendanceSession(presentIds, absentIds, qrCodeToken);
=======
                      onClick={() => {
                        const presentIds = branchMembers.slice(0, Math.min(scannedTokensCount + 2, branchMembers.length)).map(m => m.id);
                        const absentIds = branchMembers.filter(m => !presentIds.includes(m.id)).map(m => m.id);
                        dispatch(logAttendanceSession({
                          tenantId: tenant.id,
                          date: attDate,
                          type: attType,
                          presentIds,
                          absentIds,
                          qrCodeToken
                        }));
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                        setQrCodeToken('');
                        setScannedTokensCount(0);
                      }}
                      className="flex-1 px-3 py-2 rounded-lg text-white text-xs font-bold transition-all text-center"
                      style={{ backgroundColor: activeColor }}
                    >
                      Finalize Session
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-neutral-900 space-y-4">
            <div className="flex items-center space-x-2">
              <ClipboardCheck className="w-5 h-5 text-emerald-400" />
              <h4 className="text-xs font-bold text-white uppercase">Manual Attendance Log</h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-neutral-500 uppercase">Service / Program Type</label>
                <select
                  value={attType}
                  onChange={(e) => setAttType(e.target.value as any)}
                  className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700"
                >
                  <option value="Sunday Service">Sunday Service</option>
                  <option value="Midweek Service">Midweek Service</option>
                  <option value="Prayer Meeting">Prayer Meeting</option>
                  <option value="Cell Meeting">Cell Meeting</option>
                  <option value="Department Meeting">Department Meeting</option>
                  <option value="Special Programs">Special Programs</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-neutral-500 uppercase">Service Date</label>
                <input
                  type="date"
                  value={attDate}
                  onChange={(e) => setAttDate(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[9px] font-bold text-neutral-500 uppercase">Mark Congregation Attendance</label>
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {branchMembers.map(m => {
                  const isPresent = attendancePresentIds.includes(m.id);
                  return (
                    <div
                      key={m.id}
                      onClick={() => {
                        if (isPresent) {
                          setAttendancePresentIds(attendancePresentIds.filter(id => id !== m.id));
                        } else {
                          setAttendancePresentIds([...attendancePresentIds, m.id]);
                        }
                      }}
                      className={`flex justify-between items-center p-3 rounded-xl border cursor-pointer transition-all ${
                        isPresent 
                          ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400' 
                          : 'bg-neutral-950/40 border-neutral-900 text-neutral-400 hover:border-neutral-800'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-bold">{m.firstName} {m.lastName}</p>
                        <p className="text-[9px] text-neutral-500 font-mono">{m.memberId} • {m.category}</p>
                      </div>
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                        isPresent ? 'border-emerald-500 bg-emerald-500 text-neutral-950' : 'border-neutral-700'
                      }`}>
                        {isPresent && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-2 border-t border-neutral-900/60">
              <button
                onClick={() => setAttendancePresentIds([])}
                className="px-4 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-400 hover:text-white text-xs font-bold transition-colors"
              >
                Clear All
              </button>
              <button
<<<<<<< HEAD
                onClick={async () => {
                  const absentIds = branchMembers.filter(m => !attendancePresentIds.includes(m.id)).map(m => m.id);
                  await submitAttendanceSession(attendancePresentIds, absentIds);
=======
                onClick={() => {
                  const absentIds = branchMembers.filter(m => !attendancePresentIds.includes(m.id)).map(m => m.id);
                  dispatch(logAttendanceSession({
                    tenantId: tenant.id,
                    date: attDate,
                    type: attType,
                    presentIds: attendancePresentIds,
                    absentIds
                  }));
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                  setAttendancePresentIds([]);
                }}
                className="px-4 py-2 rounded-lg text-white text-xs font-bold transition-colors"
                style={{ backgroundColor: activeColor }}
              >
                Save Attendance Log
              </button>
            </div>
          </div>

        </div>

        <div className="space-y-6">
          
          <div className="glass-panel p-6 rounded-2xl border border-neutral-900 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Attendance Trends</h4>
            <div className="space-y-3">
              {branchAttendanceSessions.slice(0, 4).map(s => {
                const total = s.presentIds.length + s.absentIds.length;
                const pct = total > 0 ? Math.round((s.presentIds.length / total) * 100) : 0;
                return (
                  <div key={s.id} className="space-y-1">
                    <div className="flex justify-between text-[10px]">
                      <span className="font-bold text-white">{s.type} ({s.date})</span>
                      <span className="text-neutral-400">{s.presentIds.length} present ({pct}%)</span>
                    </div>
                    <div className="w-full bg-neutral-950 h-2 rounded-full overflow-hidden border border-neutral-900">
                      <div 
                        className="h-full rounded-full transition-all duration-500" 
                        style={{ 
                          width: `${pct}%`,
                          backgroundColor: pct > 80 ? '#10b981' : (pct > 50 ? '#3b82f6' : '#f43f5e')
                        }} 
                      />
                    </div>
                  </div>
                );
              })}
              {branchAttendanceSessions.length === 0 && (
                <p className="text-xs text-neutral-500 italic">No historical service attendance sessions found.</p>
              )}
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-neutral-900 space-y-4">
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Absentee Followup List</h4>
              <p className="text-[10px] text-neutral-500">Congregants absent from latest logged service ({latestSession?.date || 'N/A'}).</p>
            </div>

            <div className="space-y-2 max-h-72 overflow-y-auto">
              {absentMembers.length === 0 ? (
                <p className="text-xs text-neutral-500 italic">No absentees reported or no sessions logged.</p>
              ) : (
                absentMembers.map(m => (
                  <div key={m.id} className="p-3 bg-neutral-950/40 border border-neutral-900 rounded-xl space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs font-bold text-white">{m.firstName} {m.lastName}</p>
                        <div className="text-[9px] text-neutral-500 flex items-center space-x-1.5 flex-wrap">
                          {m.phone && <PhoneDisplay phone={m.phone} className="text-[9px]" />}
                          {m.phone && m.email && <span>•</span>}
                          {m.email && <a href={`mailto:${m.email}`} className="hover:text-emerald-400 transition-colors" onClick={(e) => e.stopPropagation()}>{m.email}</a>}
                        </div>
                      </div>
                      <span className="px-1.5 py-0.5 rounded text-[8px] font-bold uppercase bg-rose-500/10 text-rose-400">
                        Absent
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        alert(`Follow-up notification note logged for ${m.firstName}.`);
                      }}
                      className="w-full py-1 text-[9px] bg-neutral-900 border border-neutral-800 rounded text-neutral-400 hover:text-white font-bold transition-all"
                    >
                      Trigger Outreach / Call
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
