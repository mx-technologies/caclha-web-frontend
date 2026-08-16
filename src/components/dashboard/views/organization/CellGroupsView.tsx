import React, { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../../../../lib/hooks';
import { 
  addCellGroup, 
  addMemberToCell, 
  removeMemberFromCell, 
  logCellAttendance 
} from '../../../../lib/features/cms/cmsSlice';
import { RootState } from '../../../../lib/store';
import { Tenant, UserSession, CellGroup } from '../../../../types';
import { Plus, Eye, ClipboardCheck, X, Trash2, Check } from 'lucide-react';

interface CellGroupsViewProps {
  session: UserSession;
  tenant: Tenant;
}

export default function CellGroupsView({ session, tenant }: CellGroupsViewProps) {
  const dispatch = useAppDispatch();
  const { cellGroups: allCellGroups, members } = useAppSelector((state: RootState) => state.cms);
  const activeColor = tenant.primaryColor;

  const branchMembers = members.filter(m => m.tenantId === tenant.id);
  const branchCellGroups = allCellGroups.filter(c => c.tenantId === tenant.id);

  const [showCellForm, setShowCellForm] = useState(false);
  const [cName, setCName] = useState('');
  const [cLeaderId, setCLeaderId] = useState('');
  const [cLocation, setCLocation] = useState('');
  const [cMeetingDay, setCMeetingDay] = useState('Wednesdays 6:00 PM');

  const [selectedCellForView, setSelectedCellForView] = useState<CellGroup | null>(null);
  const [showCellAttendanceForm, setShowCellAttendanceForm] = useState(false);
  const [cellAttendanceDate, setCellAttendanceDate] = useState(new Date().toISOString().substring(0, 10));
  const [cellAttendanceStates, setCellAttendanceStates] = useState<{ [memberId: string]: boolean }>({});

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-neutral-900/40 p-6 rounded-2xl border border-neutral-900/60">
        <div>
          <h3 className="text-sm font-bold text-white">House Fellowship / Cell Groups</h3>
          <p className="text-xs text-neutral-400">Establish local house fellowship networks, assign cell pastors, and trace small group growth.</p>
        </div>
        <button
          onClick={() => {
            setShowCellForm(!showCellForm);
            setCName('');
            setCLeaderId('');
            setCLocation('');
            setCMeetingDay('Wednesdays 6:00 PM');
          }}
          className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-bold text-white shadow-lg transition-all"
          style={{ backgroundColor: activeColor }}
        >
          <Plus className="w-4 h-4" />
          <span>Establish Cell Group</span>
        </button>
      </div>

      {showCellForm && (
        <div className="glass-panel p-6 rounded-2xl border border-neutral-900 space-y-4">
          <h4 className="text-xs font-bold text-white uppercase">New House Fellowship Setup</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-neutral-500 uppercase">Cell Name</label>
              <input
                type="text"
                placeholder="e.g. Victoria Island Fellowship"
                value={cName}
                onChange={(e) => setCName(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-neutral-500 uppercase">Cell Leader</label>
              <select
                value={cLeaderId}
                onChange={(e) => setCLeaderId(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700"
              >
                <option value="">Select Leader...</option>
                {branchMembers.map(m => (
                  <option key={m.id} value={m.id}>{m.firstName} {m.lastName} ({m.memberId})</option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-neutral-500 uppercase">Meeting Schedule / Day</label>
              <input
                type="text"
                placeholder="e.g. Wednesdays 6:00 PM"
                value={cMeetingDay}
                onChange={(e) => setCMeetingDay(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-neutral-500 uppercase">Location / Address</label>
              <input
                type="text"
                placeholder="e.g. 24 Lighthouse Way"
                value={cLocation}
                onChange={(e) => setCLocation(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700"
              />
            </div>
          </div>
          <div className="flex justify-end space-x-2 pt-2">
            <button
              onClick={() => setShowCellForm(false)}
              className="px-4 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-400 hover:text-white text-xs font-bold transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                if (!cName) return;
                dispatch(addCellGroup({
                  tenantId: tenant.id,
                  name: cName,
                  leaderId: cLeaderId || undefined,
                  memberIds: cLeaderId ? [cLeaderId] : [],
                  location: cLocation,
                  meetingDay: cMeetingDay
                }));
                setShowCellForm(false);
              }}
              className="px-4 py-2 rounded-lg text-white text-xs font-bold transition-colors"
              style={{ backgroundColor: activeColor }}
            >
              Save Cell Group
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {branchCellGroups.map(cell => {
          const leader = branchMembers.find(m => m.id === cell.leaderId);
          return (
            <div key={cell.id} className="glass-panel p-6 rounded-2xl border border-neutral-900 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">House Fellowship</span>
                    <h4 className="text-base font-extrabold text-white">{cell.name}</h4>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-neutral-800 text-neutral-400">
                    {cell.memberIds.length} Members
                  </span>
                </div>
                
                <div className="mt-3 text-[11px] text-neutral-400 space-y-1">
                  <p><strong>Location:</strong> {cell.location || 'Not Specified'}</p>
                  <p><strong>Meeting Day:</strong> {cell.meetingDay || 'Not Specified'}</p>
                </div>

                <div className="mt-4 p-3 bg-neutral-950/40 rounded-xl border border-neutral-900 flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-neutral-900 flex items-center justify-center font-bold text-xs text-neutral-400">
                    {leader ? `${leader.firstName[0]}${leader.lastName[0]}` : '??'}
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Cell Leader</p>
                    <p className="text-xs font-bold text-white">{leader ? `${leader.firstName} ${leader.lastName}` : 'No Leader Assigned'}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-neutral-900/60">
                <button
                  onClick={() => {
                    setSelectedCellForView(cell);
                    setShowCellAttendanceForm(false);
                  }}
                  className="text-xs text-neutral-400 hover:text-white font-bold transition-colors flex items-center space-x-1.5"
                >
                  <Eye className="w-4 h-4" />
                  <span>Manage Members ({cell.memberIds.length})</span>
                </button>
                <button
                  onClick={() => {
                    setSelectedCellForView(cell);
                    setShowCellAttendanceForm(true);
                    setCellAttendanceDate(new Date().toISOString().substring(0, 10));
                    const initialStates: { [id: string]: boolean } = {};
                    cell.memberIds.forEach(id => {
                      initialStates[id] = true;
                    });
                    setCellAttendanceStates(initialStates);
                  }}
                  className="text-xs font-bold transition-colors flex items-center space-x-1.5"
                  style={{ color: activeColor }}
                >
                  <ClipboardCheck className="w-4 h-4" />
                  <span>Log Cell Attendance</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {selectedCellForView && !showCellAttendanceForm && (
        <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-xl rounded-2xl border border-neutral-800 overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
            <div className="p-6 border-b border-neutral-900 flex justify-between items-center bg-neutral-900/40">
              <div>
                <h3 className="text-sm font-bold text-white">Manage Cell: {selectedCellForView.name}</h3>
                <p className="text-xs text-neutral-400">Enroll neighborhood residents and small group attendees.</p>
              </div>
              <button
                onClick={() => setSelectedCellForView(null)}
                className="text-neutral-500 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-neutral-500 uppercase">Enroll Cell Member</label>
                <div className="flex space-x-2">
                  <select
                    id="cell-enroll-select"
                    className="flex-1 bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                  >
                    <option value="">Select Congregation Member...</option>
                    {branchMembers
                      .filter(m => !selectedCellForView.memberIds.includes(m.id))
                      .map(m => (
                        <option key={m.id} value={m.id}>{m.firstName} {m.lastName} ({m.memberId})</option>
                      ))
                    }
                  </select>
                  <button
                    onClick={() => {
                      const selectEl = document.getElementById('cell-enroll-select') as HTMLSelectElement;
                      if (selectEl && selectEl.value) {
                        dispatch(addMemberToCell({ cellId: selectedCellForView.id, memberId: selectEl.value }));
                        setSelectedCellForView({
                          ...selectedCellForView,
                          memberIds: [...selectedCellForView.memberIds, selectEl.value]
                        });
                        selectEl.value = '';
                      }
                    }}
                    className="px-4 py-2 rounded-lg text-white text-xs font-bold transition-colors"
                    style={{ backgroundColor: activeColor }}
                  >
                    Add
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Cell Roster</h4>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {selectedCellForView.memberIds.length === 0 ? (
                    <p className="text-xs text-neutral-500 italic">No members currently assigned to this cell.</p>
                  ) : (
                    selectedCellForView.memberIds.map(id => {
                      const m = branchMembers.find(mem => mem.id === id);
                      if (!m) return null;
                      return (
                        <div key={id} className="flex justify-between items-center p-3 bg-neutral-950/40 rounded-xl border border-neutral-900">
                          <div>
                            <p className="text-xs font-bold text-white">{m.firstName} {m.lastName}</p>
                            <p className="text-[9px] text-neutral-500 font-mono">{m.memberId}</p>
                          </div>
                          <button
                            onClick={() => {
                              dispatch(removeMemberFromCell({ cellId: selectedCellForView.id, memberId: id }));
                              setSelectedCellForView({
                                ...selectedCellForView,
                                memberIds: selectedCellForView.memberIds.filter(mid => mid !== id)
                              });
                            }}
                            className="p-1.5 text-neutral-500 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Attendance Logs</h4>
                <div className="space-y-1">
                  {Object.keys(selectedCellForView.attendance).length === 0 ? (
                    <p className="text-xs text-neutral-500 italic">No attendance records logged yet.</p>
                  ) : (
                    Object.entries(selectedCellForView.attendance).map(([date, attendanceMap]) => {
                      const total = Object.keys(attendanceMap).length;
                      const present = Object.values(attendanceMap).filter(v => v).length;
                      return (
                        <div key={date} className="flex justify-between items-center py-2 border-b border-neutral-900/60">
                          <span className="text-xs font-mono text-neutral-300">{date}</span>
                          <span className="text-xs text-neutral-400">
                            <strong className="text-emerald-400">{present}</strong> / {total} Present
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-neutral-900 bg-neutral-950 flex justify-end">
              <button
                onClick={() => setSelectedCellForView(null)}
                className="px-5 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-white text-xs font-bold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedCellForView && showCellAttendanceForm && (
        <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-lg rounded-2xl border border-neutral-800 overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
            <div className="p-6 border-b border-neutral-900 flex justify-between items-center bg-neutral-900/40">
              <div>
                <h3 className="text-sm font-bold text-white">Log Cell Attendance: {selectedCellForView.name}</h3>
                <p className="text-xs text-neutral-400">Mark cell attendees present/absent for small group fellowship sessions.</p>
              </div>
              <button
                onClick={() => {
                  setSelectedCellForView(null);
                  setShowCellAttendanceForm(false);
                }}
                className="text-neutral-500 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 flex-1">
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-neutral-500 uppercase">Fellowship Date</label>
                <input
                  type="date"
                  value={cellAttendanceDate}
                  onChange={(e) => setCellAttendanceDate(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700"
                />
              </div>

              <div className="space-y-2 pt-2">
                <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Member List</h4>
                {selectedCellForView.memberIds.length === 0 ? (
                  <p className="text-xs text-neutral-500 italic">No members registered in this cell.</p>
                ) : (
                  <div className="space-y-2">
                    {selectedCellForView.memberIds.map(id => {
                      const m = branchMembers.find(mem => mem.id === id);
                      if (!m) return null;
                      const isPresent = !!cellAttendanceStates[id];
                      return (
                        <div
                          key={id}
                          onClick={() => {
                            setCellAttendanceStates({
                              ...cellAttendanceStates,
                              [id]: !isPresent
                            });
                          }}
                          className={`flex justify-between items-center p-3 rounded-xl border cursor-pointer transition-all ${
                            isPresent 
                              ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400' 
                              : 'bg-neutral-950/40 border-neutral-900 text-neutral-400 hover:border-neutral-800'
                          }`}
                        >
                          <div>
                            <p className="text-xs font-bold">{m.firstName} {m.lastName}</p>
                            <p className="text-[9px] font-mono opacity-60">{m.memberId}</p>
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
                )}
              </div>
            </div>

            <div className="p-6 border-t border-neutral-900 bg-neutral-950 flex justify-end space-x-2">
              <button
                onClick={() => {
                  setSelectedCellForView(null);
                  setShowCellAttendanceForm(false);
                }}
                className="px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-neutral-400 hover:text-white text-xs font-bold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  dispatch(logCellAttendance({
                    cellId: selectedCellForView.id,
                    date: cellAttendanceDate,
                    attendance: cellAttendanceStates
                  }));
                  setSelectedCellForView(null);
                  setShowCellAttendanceForm(false);
                }}
                className="px-4 py-2 rounded-lg text-white text-xs font-bold transition-colors"
                style={{ backgroundColor: activeColor }}
              >
                Submit Attendance
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
