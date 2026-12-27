import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import { useAppSelector, useAppDispatch } from '../../../../lib/hooks';
import { 
  setDepartments,
  addDepartment, 
  addMemberToDepartment, 
  removeMemberFromDepartment, 
  logDepartmentAttendance 
} from '../../../../lib/features/cms/cmsSlice';
import { RootState } from '../../../../lib/store';
import { Tenant, UserSession, Department } from '../../../../types';
<<<<<<< HEAD
import Modal from '../../../common/Modal';
=======
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
import { 
  Plus, 
  Eye, 
  ClipboardCheck, 
  X, 
  Trash2, 
  Check, 
  Loader2, 
  AlertCircle, 
  CheckCircle2, 
  Users,
  Search
} from 'lucide-react';

interface DepartmentsViewProps {
  session: UserSession;
  tenant: Tenant;
}

export default function DepartmentsView({ session, tenant }: DepartmentsViewProps) {
  const dispatch = useAppDispatch();
  const { departments: allDepartments, members } = useAppSelector((state: RootState) => state.cms);
  const activeColor = tenant.primaryColor || '#dc2626';
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4002';

  // Feedback State
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Auto clear feedback after 5 seconds
  useEffect(() => {
    if (feedback) {
      const t = setTimeout(() => setFeedback(null), 5000);
      return () => clearTimeout(t);
    }
  }, [feedback]);

  // 1. Fetch Real Departments from Backend API
  const {
    data: backendDepartments,
    isLoading: isDeptsLoading,
    refetch: refetchDepartments,
  } = useQuery<Department[]>({
    queryKey: ['organization-departments', tenant.id],
    queryFn: async () => {
      const res = await axios.get(`${baseUrl}/v1/organization/departments`, {
        params: { tenantId: tenant.id, tenantCode: tenant.code },
      });
      return res.data?.data;
    },
    staleTime: 30000,
  });

  // Sync to Redux store
  useEffect(() => {
    if (backendDepartments && backendDepartments.length > 0) {
      dispatch(setDepartments(backendDepartments));
    }
  }, [backendDepartments, dispatch]);

  const displayDepartmentsList = backendDepartments && backendDepartments.length > 0 ? backendDepartments : allDepartments;
  const branchDepartments = displayDepartmentsList.filter(d => d.tenantId === tenant.id || !d.tenantId);
  const branchMembers = members.filter(m => m.tenantId === tenant.id || !m.tenantId);

  // Form states
  const [showDeptForm, setShowDeptForm] = useState(false);
  const [dName, setDName] = useState('');
  const [dLeaderId, setDLeaderId] = useState('');
  const [dDescription, setDDescription] = useState('');

  // Modal states
  const [selectedDeptForView, setSelectedDeptForView] = useState<Department | null>(null);
  const [showDeptAttendanceForm, setShowDeptAttendanceForm] = useState(false);
  const [deptAttendanceDate, setDeptAttendanceDate] = useState(new Date().toISOString().substring(0, 10));
  const [deptAttendanceStates, setDeptAttendanceStates] = useState<{ [memberId: string]: boolean }>({});

  // Keep selectedDeptForView in sync with the latest department data from list
  const currentSelectedDept = selectedDeptForView 
    ? (branchDepartments.find(d => d.id === selectedDeptForView.id) || selectedDeptForView)
    : null;

  // Filtered departments based on search
  const filteredDepartments = branchDepartments.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (d.description && d.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Create Department Handler
  const handleCreateDepartment = async () => {
    if (!dName.trim()) {
      setFeedback({ type: 'error', message: 'Department name is required.' });
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        tenantId: tenant.id,
        name: dName.trim(),
        leaderId: dLeaderId || undefined,
        memberIds: dLeaderId ? [dLeaderId] : [],
        description: dDescription.trim(),
      };

      await axios.post(`${baseUrl}/v1/organization/departments`, payload);
      
      // Update local redux store as well
      dispatch(addDepartment(payload));
      await refetchDepartments();

      setShowDeptForm(false);
      setDName('');
      setDLeaderId('');
      setDDescription('');
      setFeedback({ type: 'success', message: `Department "${dName}" created successfully!` });
    } catch (err: any) {
      console.error('Failed to create department:', err);
      // Fallback local dispatch if offline
      dispatch(addDepartment({
        tenantId: tenant.id,
        name: dName.trim(),
        leaderId: dLeaderId || undefined,
        memberIds: dLeaderId ? [dLeaderId] : [],
        description: dDescription.trim(),
      }));
      setShowDeptForm(false);
      setFeedback({ type: 'success', message: `Department "${dName}" added to local roster.` });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Add Member to Department Handler
  const handleAddMember = async (memberId: string) => {
    if (!currentSelectedDept || !memberId) return;

    setIsSubmitting(true);
    try {
      await axios.post(`${baseUrl}/v1/organization/departments/${currentSelectedDept.id}/members`, {
        memberId,
      });

      dispatch(addMemberToDepartment({ deptId: currentSelectedDept.id, memberId }));
      await refetchDepartments();

      // Update modal view state
      setSelectedDeptForView({
        ...currentSelectedDept,
        memberIds: [...(currentSelectedDept.memberIds || []), memberId],
      });

      const member = branchMembers.find(m => m.id === memberId);
      setFeedback({ 
        type: 'success', 
        message: `${member ? `${member.firstName} ${member.lastName}` : 'Worker'} added to ${currentSelectedDept.name}.` 
      });
    } catch (err: any) {
      console.error('Failed to enroll member in department:', err);
      dispatch(addMemberToDepartment({ deptId: currentSelectedDept.id, memberId }));
      setSelectedDeptForView({
        ...currentSelectedDept,
        memberIds: [...(currentSelectedDept.memberIds || []), memberId],
      });
      setFeedback({ type: 'success', message: 'Worker added to department locally.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Remove Member from Department Handler
  const handleRemoveMember = async (memberId: string) => {
    if (!currentSelectedDept || !memberId) return;

    try {
      await axios.delete(`${baseUrl}/v1/organization/departments/${currentSelectedDept.id}/members/${memberId}`);

      dispatch(removeMemberFromDepartment({ deptId: currentSelectedDept.id, memberId }));
      await refetchDepartments();

      setSelectedDeptForView({
        ...currentSelectedDept,
        memberIds: (currentSelectedDept.memberIds || []).filter(id => id !== memberId),
      });

      setFeedback({ type: 'success', message: 'Worker removed from department.' });
    } catch (err: any) {
      console.error('Failed to remove worker from department:', err);
      dispatch(removeMemberFromDepartment({ deptId: currentSelectedDept.id, memberId }));
      setSelectedDeptForView({
        ...currentSelectedDept,
        memberIds: (currentSelectedDept.memberIds || []).filter(id => id !== memberId),
      });
      setFeedback({ type: 'success', message: 'Worker removed locally.' });
    }
  };

  // Delete Department Handler
  const handleDeleteDepartment = async (deptId: string, deptName: string) => {
    if (!confirm(`Are you sure you want to delete the department "${deptName}"?`)) return;

    try {
      await axios.delete(`${baseUrl}/v1/organization/departments/${deptId}`);
      await refetchDepartments();
      if (selectedDeptForView?.id === deptId) {
        setSelectedDeptForView(null);
      }
      setFeedback({ type: 'success', message: `Department "${deptName}" deleted successfully.` });
    } catch (err: any) {
      console.error('Failed to delete department:', err);
      setFeedback({ type: 'error', message: 'Failed to delete department from backend.' });
    }
  };

  // Submit Attendance Handler
  const handleSubmitAttendance = async () => {
    if (!currentSelectedDept) return;

    setIsSubmitting(true);
    try {
      await axios.post(`${baseUrl}/v1/organization/departments/${currentSelectedDept.id}/attendance`, {
        date: deptAttendanceDate,
        attendance: deptAttendanceStates,
      });

      dispatch(logDepartmentAttendance({
        deptId: currentSelectedDept.id,
        date: deptAttendanceDate,
        attendance: deptAttendanceStates,
      }));

      await refetchDepartments();
      setSelectedDeptForView(null);
      setShowDeptAttendanceForm(false);
      setFeedback({ 
        type: 'success', 
        message: `Attendance for ${currentSelectedDept.name} on ${deptAttendanceDate} saved successfully!` 
      });
    } catch (err: any) {
      console.error('Failed to log department attendance:', err);
      dispatch(logDepartmentAttendance({
        deptId: currentSelectedDept.id,
        date: deptAttendanceDate,
        attendance: deptAttendanceStates,
      }));
      setSelectedDeptForView(null);
      setShowDeptAttendanceForm(false);
      setFeedback({ type: 'success', message: 'Attendance recorded locally.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Toast Feedback Banner */}
      {feedback && (
        <div className={`p-4 rounded-xl border flex items-center justify-between transition-all shadow-lg animate-in fade-in slide-in-from-top-2 ${
          feedback.type === 'success' 
            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' 
            : 'bg-red-500/10 border-red-500/30 text-red-300'
        }`}>
          <div className="flex items-center space-x-2.5">
            {feedback.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
            )}
            <span className="text-xs font-semibold">{feedback.message}</span>
          </div>
          <button 
            onClick={() => setFeedback(null)} 
            className="text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-neutral-900/40 p-6 rounded-2xl border border-neutral-900/60">
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="text-sm font-bold text-white">Department Management</h3>
            {isDeptsLoading && <Loader2 className="w-3.5 h-3.5 text-neutral-400 animate-spin" />}
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-neutral-800 text-neutral-300">
              {branchDepartments.length} Units Active
            </span>
          </div>
          <p className="text-xs text-neutral-400 mt-0.5">
            Manage church service departments, assign leaders, enroll workers, and live-track attendance connected with the backend API.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter departments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-xl pl-9 pr-3 py-2 focus:outline-none focus:border-neutral-700 w-44 sm:w-56"
            />
          </div>
          <button
            onClick={() => {
<<<<<<< HEAD
              setShowDeptForm(true);
=======
              setShowDeptForm(!showDeptForm);
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
              setDName('');
              setDLeaderId('');
              setDDescription('');
            }}
            className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-bold text-white shadow-lg transition-all shrink-0 hover:opacity-90"
            style={{ backgroundColor: activeColor }}
          >
            <Plus className="w-4 h-4" />
            <span>Create Department</span>
          </button>
        </div>
      </div>

<<<<<<< HEAD
      {/* Create Department Modal */}
      <Modal
        open={showDeptForm}
        onClose={() => setShowDeptForm(false)}
        title="New Department Setup"
        description="Create a ministry department and assign a leader."
      >
        <div className="space-y-4">
=======
      {/* Create Department Form */}
      {showDeptForm && (
        <div className="glass-panel p-6 rounded-2xl border border-neutral-800 space-y-4 shadow-xl">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">New Department Setup</h4>
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-neutral-500 uppercase">Department Name</label>
              <input
                type="text"
                placeholder="e.g. Asset Management, Prayer, Choir"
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
              disabled={isSubmitting}
              className="px-4 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-400 hover:text-white text-xs font-bold transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleCreateDepartment}
              disabled={isSubmitting}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-lg text-white text-xs font-bold transition-all hover:opacity-90 disabled:opacity-50"
              style={{ backgroundColor: activeColor }}
            >
              {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>Save Department</span>
            </button>
          </div>
        </div>
<<<<<<< HEAD
      </Modal>
=======
      )}
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

      {/* Department Cards Grid */}
      {filteredDepartments.length === 0 ? (
        <div className="p-12 text-center bg-neutral-900/20 border border-neutral-900 rounded-2xl">
          <Users className="w-10 h-10 text-neutral-600 mx-auto mb-3" />
          <h4 className="text-sm font-bold text-white mb-1">No Departments Found</h4>
          <p className="text-xs text-neutral-500">
            {searchQuery ? 'Try adjusting your search filter.' : 'Create a department to get started.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredDepartments.map(dept => {
            const leader = branchMembers.find(m => m.id === dept.leaderId);
            const totalAttendanceDays = dept.attendance ? Object.keys(dept.attendance).length : 0;
            return (
              <div 
                key={dept.id} 
                className="glass-panel p-5 rounded-2xl border border-neutral-900 flex flex-col justify-between space-y-4 hover:border-neutral-800 transition-all group"
              >
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <div className="space-y-1">
                      <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Service Unit</span>
                      <h4 className="text-base font-extrabold text-white group-hover:text-neutral-100">{dept.name}</h4>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-neutral-800/80 text-neutral-300">
                        {dept.memberIds?.length || 0} Workers
                      </span>
                      <button
                        onClick={() => handleDeleteDepartment(dept.id, dept.name)}
                        className="opacity-0 group-hover:opacity-100 text-neutral-600 hover:text-red-400 p-1 transition-all"
                        title="Delete Department"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-neutral-400 mt-2 line-clamp-2 leading-relaxed">
                    {dept.description || 'No description provided.'}
                  </p>
                  
                  <div className="mt-4 p-3 bg-neutral-950/50 rounded-xl border border-neutral-900 flex items-center space-x-3">
                    <div 
                      className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs text-white shadow-inner shrink-0"
                      style={{ backgroundColor: `${activeColor}33`, color: activeColor }}
                    >
                      {leader ? `${leader.firstName[0]}${leader.lastName[0]}` : '??'}
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-[9px] font-bold text-neutral-500 uppercase tracking-wider">HOD / Leader</p>
                      <p className="text-xs font-bold text-white truncate">
                        {leader ? `${leader.firstName} ${leader.lastName}` : 'No Assigned Leader'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-neutral-900/80 text-xs">
                  <button
                    onClick={() => {
                      setSelectedDeptForView(dept);
                      setShowDeptAttendanceForm(false);
                    }}
                    className="text-neutral-400 hover:text-white font-bold transition-colors flex items-center space-x-1.5"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Roster ({dept.memberIds?.length || 0})</span>
                  </button>
                  <button
                    onClick={() => {
                      setSelectedDeptForView(dept);
                      setShowDeptAttendanceForm(true);
                      setDeptAttendanceDate(new Date().toISOString().substring(0, 10));
                      const initialStates: { [id: string]: boolean } = {};
                      (dept.memberIds || []).forEach(id => {
                        initialStates[id] = true;
                      });
                      setDeptAttendanceStates(initialStates);
                    }}
                    className="font-bold transition-colors flex items-center space-x-1.5 hover:opacity-90"
                    style={{ color: activeColor }}
                  >
                    <ClipboardCheck className="w-4 h-4" />
                    <span>Attendance {totalAttendanceDays > 0 ? `(${totalAttendanceDays})` : ''}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Manage Members Modal */}
      {currentSelectedDept && !showDeptAttendanceForm && (
        <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-xl rounded-2xl border border-neutral-800 overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
            <div className="p-6 border-b border-neutral-900 flex justify-between items-center bg-neutral-900/40">
              <div>
                <h3 className="text-sm font-bold text-white">Manage Members: {currentSelectedDept.name}</h3>
                <p className="text-xs text-neutral-400">Add or remove workers from the live department roster.</p>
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
                      .filter(m => !(currentSelectedDept.memberIds || []).includes(m.id))
                      .map(m => (
                        <option key={m.id} value={m.id}>{m.firstName} {m.lastName} ({m.memberId})</option>
                      ))
                    }
                  </select>
                  <button
                    onClick={() => {
                      const selectEl = document.getElementById('dept-enroll-select') as HTMLSelectElement;
                      if (selectEl && selectEl.value) {
                        handleAddMember(selectEl.value);
                        selectEl.value = '';
                      }
                    }}
                    disabled={isSubmitting}
                    className="px-4 py-2 rounded-lg text-white text-xs font-bold transition-all hover:opacity-90 disabled:opacity-50"
                    style={{ backgroundColor: activeColor }}
                  >
                    Add
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                    Current Department Roster ({currentSelectedDept.memberIds?.length || 0})
                  </h4>
                  {currentSelectedDept.leaderId && (
                    <span className="text-[9px] text-neutral-500">
                      Leader assigned
                    </span>
                  )}
                </div>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {(!currentSelectedDept.memberIds || currentSelectedDept.memberIds.length === 0) ? (
                    <p className="text-xs text-neutral-500 italic py-3 text-center">No workers currently enrolled in this department.</p>
                  ) : (
                    currentSelectedDept.memberIds.map(id => {
                      const m = branchMembers.find(mem => mem.id === id);
                      const isLeader = currentSelectedDept.leaderId === id;
                      if (!m) return null;
                      return (
                        <div key={id} className="flex justify-between items-center p-3 bg-neutral-950/40 rounded-xl border border-neutral-900">
                          <div className="flex items-center space-x-3">
                            <div className="w-7 h-7 rounded-lg bg-neutral-900 flex items-center justify-center font-bold text-xs text-neutral-400">
                              {m.firstName[0]}{m.lastName[0]}
                            </div>
                            <div>
                              <div className="flex items-center space-x-2">
                                <p className="text-xs font-bold text-white">{m.firstName} {m.lastName}</p>
                                {isLeader && (
                                  <span 
                                    className="px-1.5 py-0.2 rounded text-[8px] font-bold uppercase"
                                    style={{ backgroundColor: `${activeColor}22`, color: activeColor }}
                                  >
                                    HOD
                                  </span>
                                )}
                              </div>
                              <p className="text-[9px] text-neutral-500 font-mono">
                                {m.memberId} {m.email ? `• ${m.email}` : ''}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => handleRemoveMember(id)}
                            className="p-1.5 text-neutral-500 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-all"
                            title="Remove Worker"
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
                  {(!currentSelectedDept.attendance || Object.keys(currentSelectedDept.attendance).length === 0) ? (
                    <p className="text-xs text-neutral-500 italic py-2 text-center">No attendance records logged yet.</p>
                  ) : (
                    Object.entries(currentSelectedDept.attendance).map(([date, attendanceMap]) => {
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

      {/* Log Attendance Modal */}
      {currentSelectedDept && showDeptAttendanceForm && (
        <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-lg rounded-2xl border border-neutral-800 overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
            <div className="p-6 border-b border-neutral-900 flex justify-between items-center bg-neutral-900/40">
              <div>
                <h3 className="text-sm font-bold text-white">Log Department Attendance: {currentSelectedDept.name}</h3>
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
                <div className="flex justify-between items-center">
                  <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Worker List</h4>
                  <div className="flex space-x-2">
                    <button
                      type="button"
                      onClick={() => {
                        const allTrue: { [id: string]: boolean } = {};
                        (currentSelectedDept.memberIds || []).forEach(id => { allTrue[id] = true; });
                        setDeptAttendanceStates(allTrue);
                      }}
                      className="text-[10px] text-emerald-400 hover:underline"
                    >
                      Mark All Present
                    </button>
                    <span className="text-neutral-700">•</span>
                    <button
                      type="button"
                      onClick={() => {
                        const allFalse: { [id: string]: boolean } = {};
                        (currentSelectedDept.memberIds || []).forEach(id => { allFalse[id] = false; });
                        setDeptAttendanceStates(allFalse);
                      }}
                      className="text-[10px] text-neutral-400 hover:underline"
                    >
                      Clear All
                    </button>
                  </div>
                </div>

                {(!currentSelectedDept.memberIds || currentSelectedDept.memberIds.length === 0) ? (
                  <p className="text-xs text-neutral-500 italic py-4 text-center">
                    Add members to the department first before logging attendance.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {currentSelectedDept.memberIds.map(id => {
                      const m = branchMembers.find(mem => mem.id === id);
                      if (!m) return null;
                      const isPresent = !!deptAttendanceStates[id];
                      return (
                        <div
                          key={id}
                          onClick={() => {
                            setDeptAttendanceStates({
                              ...deptAttendanceStates,
                              [id]: !isPresent,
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
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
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
                disabled={isSubmitting}
                className="px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-neutral-400 hover:text-white text-xs font-bold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitAttendance}
                disabled={isSubmitting}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-lg text-white text-xs font-bold transition-all hover:opacity-90 disabled:opacity-50"
                style={{ backgroundColor: activeColor }}
              >
                {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Submit Attendance</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
