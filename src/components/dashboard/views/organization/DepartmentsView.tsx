import React, { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../../../../lib/hooks';
import { 
  addDepartment, 
  addMemberToDepartment, 
  removeMemberFromDepartment, 
  logDepartmentAttendance 
} from '../../../../lib/features/cms/cmsSlice';
import { RootState } from '../../../../lib/store';
import { Tenant, UserSession, Department } from '../../../../types';
import { Plus, Eye, ClipboardCheck, X, Trash2, Check } from 'lucide-react';

interface DepartmentsViewProps {
  session: UserSession;
  tenant: Tenant;
}

export default function DepartmentsView({ session, tenant }: DepartmentsViewProps) {
  const dispatch = useAppDispatch();
  const { departments: allDepartments, members } = useAppSelector((state: RootState) => state.cms);
  const activeColor = tenant.primaryColor;

  const branchMembers = members.filter(m => m.tenantId === tenant.id);
  const branchDepartments = allDepartments.filter(d => d.tenantId === tenant.id);

  const [showDeptForm, setShowDeptForm] = useState(false);
  const [dName, setDName] = useState('');
  const [dLeaderId, setDLeaderId] = useState('');
  const [dDescription, setDDescription] = useState('');

  const [selectedDeptForView, setSelectedDeptForView] = useState<Department | null>(null);
  const [showDeptAttendanceForm, setShowDeptAttendanceForm] = useState(false);
  const [deptAttendanceDate, setDeptAttendanceDate] = useState(new Date().toISOString().substring(0, 10));
  const [deptAttendanceStates, setDeptAttendanceStates] = useState<{ [memberId: string]: boolean }>({});

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-neutral-900/40 p-6 rounded-2xl border border-neutral-900/60">
        <div>
          <h3 className="text-sm font-bold text-white">Department Management</h3>
          <p className="text-xs text-neutral-400">Manage church departments, assign leaders, enroll workers, and track attendance.</p>
        </div>
        <button
          onClick={() => {
            setShowDeptForm(!showDeptForm);
            setDName('');
            setDLeaderId('');
            setDDescription('');
          }}
          className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-bold text-white shadow-lg transition-all"
          style={{ backgroundColor: activeColor }}
        >
          <Plus className="w-4 h-4" />
          <span>Create Department</span>
        </button>
      </div>

      {showDeptForm && (
        <div className="glass-panel p-6 rounded-2xl border border-neutral-900 space-y-4">
          <h4 className="text-xs font-bold text-white uppercase">New Department Setup</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-neutral-500 uppercase">Department Name</label>
              <input
                type="text"
                placeholder="e.g. Choir, Ushers, Media Team"
                value={dName}
                onChange={(e) => setDName(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-neutral-500 uppercase">Department Head / Leader</label>
              <select
                value={dLeaderId}
                onChange={(e) => setDLeaderId(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700"
              >
                <option value="">Select Leader...</option>
                {branchMembers.map(m => (
                  <option key={m.id} value={m.id}>{m.firstName} {m.lastName} ({m.memberId})</option>
                ))}
              </select>
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-bold text-neutral-500 uppercase">Description / Scope</label>
            <textarea
              placeholder="Describe department roles and service unit duties..."
              value={dDescription}
              onChange={(e) => setDDescription(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700 h-20"
            />
          </div>
          <div className="flex justify-end space-x-2 pt-2">
            <button
              onClick={() => setShowDeptForm(false)}
              className="px-4 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-400 hover:text-white text-xs font-bold transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                if (!dName) return;
                dispatch(addDepartment({
                  tenantId: tenant.id,
                  name: dName,
                  leaderId: dLeaderId || undefined,
                  memberIds: dLeaderId ? [dLeaderId] : [],
                  description: dDescription
                }));
                setShowDeptForm(false);
              }}
              className="px-4 py-2 rounded-lg text-white text-xs font-bold transition-colors"
              style={{ backgroundColor: activeColor }}
            >
              Save Department
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {branchDepartments.map(dept => {
          const leader = branchMembers.find(m => m.id === dept.leaderId);
          return (
            <div key={dept.id} className="glass-panel p-6 rounded-2xl border border-neutral-900 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Service Unit</span>
                    <h4 className="text-base font-extrabold text-white">{dept.name}</h4>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-neutral-800 text-neutral-400">
                    {dept.memberIds.length} Workers
                  </span>
                </div>
                <p className="text-xs text-neutral-400 mt-2 line-clamp-2">{dept.description || 'No description provided.'}</p>
                
                <div className="mt-4 p-3 bg-neutral-950/40 rounded-xl border border-neutral-900 flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-neutral-900 flex items-center justify-center font-bold text-xs text-neutral-400">
                    {leader ? `${leader.firstName[0]}${leader.lastName[0]}` : '??'}
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">HOD / Leader</p>
                    <p className="text-xs font-bold text-white">{leader ? `${leader.firstName} ${leader.lastName}` : 'No Assigned Leader'}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-neutral-900/60">
                <button
                  onClick={() => {
                    setSelectedDeptForView(dept);
                    setShowDeptAttendanceForm(false);
                  }}
                  className="text-xs text-neutral-400 hover:text-white font-bold transition-colors flex items-center space-x-1.5"
                >
                  <Eye className="w-4 h-4" />
                  <span>Manage Members ({dept.memberIds.length})</span>
                </button>
                <button
                  onClick={() => {
                    setSelectedDeptForView(dept);
                    setShowDeptAttendanceForm(true);
                    setDeptAttendanceDate(new Date().toISOString().substring(0, 10));
                    const initialStates: { [id: string]: boolean } = {};
                    dept.memberIds.forEach(id => {
                      initialStates[id] = true;
                    });
                    setDeptAttendanceStates(initialStates);
                  }}
                  className="text-xs font-bold transition-colors flex items-center space-x-1.5"
                  style={{ color: activeColor }}
                >
                  <ClipboardCheck className="w-4 h-4" />
                  <span>Log Attendance</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {selectedDeptForView && !showDeptAttendanceForm && (
        <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-xl rounded-2xl border border-neutral-800 overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
            <div className="p-6 border-b border-neutral-900 flex justify-between items-center bg-neutral-900/40">
              <div>
                <h3 className="text-sm font-bold text-white">Manage Members: {selectedDeptForView.name}</h3>
                <p className="text-xs text-neutral-400">Add or remove members from the department roster.</p>
              </div>
              <button
                onClick={() => setSelectedDeptForView(null)}
                className="text-neutral-500 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-neutral-500 uppercase">Enroll New Department Worker</label>
                <div className="flex space-x-2">
                  <select
                    id="dept-enroll-select"
                    className="flex-1 bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                  >
                    <option value="">Select Congregation Member...</option>
                    {branchMembers
                      .filter(m => !selectedDeptForView.memberIds.includes(m.id))
                      .map(m => (
                        <option key={m.id} value={m.id}>{m.firstName} {m.lastName} ({m.memberId})</option>
                      ))
                    }
                  </select>
                  <button
                    onClick={() => {
                      const selectEl = document.getElementById('dept-enroll-select') as HTMLSelectElement;
                      if (selectEl && selectEl.value) {
                        dispatch(addMemberToDepartment({ deptId: selectedDeptForView.id, memberId: selectEl.value }));
                        setSelectedDeptForView({
                          ...selectedDeptForView,
                          memberIds: [...selectedDeptForView.memberIds, selectEl.value]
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
                <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Current Department Roster</h4>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {selectedDeptForView.memberIds.length === 0 ? (
                    <p className="text-xs text-neutral-500 italic">No workers currently enrolled in this department.</p>
                  ) : (
                    selectedDeptForView.memberIds.map(id => {
                      const m = branchMembers.find(mem => mem.id === id);
                      if (!m) return null;
                      return (
                        <div key={id} className="flex justify-between items-center p-3 bg-neutral-950/40 rounded-xl border border-neutral-900">
                          <div>
                            <p className="text-xs font-bold text-white">{m.firstName} {m.lastName}</p>
                            <p className="text-[9px] text-neutral-500 font-mono">
                              {m.memberId} • {m.email ? <a href={`mailto:${m.email}`} className="hover:text-emerald-400 transition-colors" onClick={(e) => e.stopPropagation()}>{m.email}</a> : ''}
                            </p>
                          </div>
                          <button
                            onClick={() => {
                              dispatch(removeMemberFromDepartment({ deptId: selectedDeptForView.id, memberId: id }));
                              setSelectedDeptForView({
                                ...selectedDeptForView,
                                memberIds: selectedDeptForView.memberIds.filter(mid => mid !== id)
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
                <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Attendance Log History</h4>
                <div className="space-y-1">
                  {Object.keys(selectedDeptForView.attendance).length === 0 ? (
                    <p className="text-xs text-neutral-500 italic">No attendance records logged yet.</p>
                  ) : (
                    Object.entries(selectedDeptForView.attendance).map(([date, attendanceMap]) => {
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
                onClick={() => setSelectedDeptForView(null)}
                className="px-5 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-white text-xs font-bold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedDeptForView && showDeptAttendanceForm && (
        <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-lg rounded-2xl border border-neutral-800 overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
            <div className="p-6 border-b border-neutral-900 flex justify-between items-center bg-neutral-900/40">
              <div>
                <h3 className="text-sm font-bold text-white">Log Department Attendance: {selectedDeptForView.name}</h3>
                <p className="text-xs text-neutral-400">Mark workers present or absent for team meetings/rehearsals.</p>
              </div>
              <button
                onClick={() => {
                  setSelectedDeptForView(null);
                  setShowDeptAttendanceForm(false);
                }}
                className="text-neutral-500 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 flex-1">
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-neutral-500 uppercase">Attendance Date</label>
                <input
                  type="date"
                  value={deptAttendanceDate}
                  onChange={(e) => setDeptAttendanceDate(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700"
                />
              </div>

              <div className="space-y-2 pt-2">
                <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Worker List</h4>
                {selectedDeptForView.memberIds.length === 0 ? (
                  <p className="text-xs text-neutral-500 italic">Add members to the department first before logging attendance.</p>
                ) : (
                  <div className="space-y-2">
                    {selectedDeptForView.memberIds.map(id => {
                      const m = branchMembers.find(mem => mem.id === id);
                      if (!m) return null;
                      const isPresent = !!deptAttendanceStates[id];
                      return (
                        <div
                          key={id}
                          onClick={() => {
                            setDeptAttendanceStates({
                              ...deptAttendanceStates,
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
                  setSelectedDeptForView(null);
                  setShowDeptAttendanceForm(false);
                }}
                className="px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-neutral-400 hover:text-white text-xs font-bold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  dispatch(logDepartmentAttendance({
                    deptId: selectedDeptForView.id,
                    date: deptAttendanceDate,
                    attendance: deptAttendanceStates
                  }));
                  setSelectedDeptForView(null);
                  setShowDeptAttendanceForm(false);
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
