import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import { useAppSelector, useAppDispatch } from '../../../../lib/hooks';
import {
  setCellGroups,
  addCellGroup,
  addMemberToCell,
  removeMemberFromCell,
  logCellAttendance,
} from '../../../../lib/features/cms/cmsSlice';
import { RootState } from '../../../../lib/store';
import { Tenant, UserSession, CellGroup } from '../../../../types';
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
  MapPin,
  Calendar,
  Search,
} from 'lucide-react';

interface CellGroupsViewProps {
  session: UserSession;
  tenant: Tenant;
}

<<<<<<< HEAD
export default function CellGroupsView({ session, tenant }: CellGroupsViewProps) {
  const dispatch = useAppDispatch();
  const { cellGroups: allCellGroups, members } = useAppSelector((state: RootState) => state.cms);
=======
export default function CellGroupsView({
  session,
  tenant,
}: CellGroupsViewProps) {
  const dispatch = useAppDispatch();
  const { cellGroups: allCellGroups, members } = useAppSelector(
    (state: RootState) => state.cms,
  );
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
  const activeColor = tenant.primaryColor || '#dc2626';
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4002';

  // ─── Feedback ───────────────────────────────────────────────────────────────
<<<<<<< HEAD
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
=======
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (feedback) {
      const t = setTimeout(() => setFeedback(null), 5000);
      return () => clearTimeout(t);
    }
  }, [feedback]);

  // ─── Fetch Cell Groups from API ──────────────────────────────────────────────
  const {
    data: backendCells,
    isLoading: isCellsLoading,
    refetch: refetchCells,
  } = useQuery<CellGroup[]>({
    queryKey: ['organization-cells', tenant.id],
    queryFn: async () => {
      const res = await axios.get(`${baseUrl}/v1/organization/cells`, {
        params: { tenantId: tenant.id, tenantCode: tenant.code },
      });
      return res.data?.data;
    },
    staleTime: 30000,
  });

  // Sync to Redux
  useEffect(() => {
    if (backendCells && backendCells.length > 0) {
      dispatch(setCellGroups(backendCells));
    }
  }, [backendCells, dispatch]);

<<<<<<< HEAD
  const displayCells = backendCells && backendCells.length > 0 ? backendCells : allCellGroups;
  const branchCells = displayCells.filter(c => c.tenantId === tenant.id || !c.tenantId);
  const branchMembers = members.filter(m => m.tenantId === tenant.id || !m.tenantId);

  const filteredCells = branchCells.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (c.location || '').toLowerCase().includes(searchQuery.toLowerCase())
=======
  const displayCells =
    backendCells && backendCells.length > 0 ? backendCells : allCellGroups;
  const branchCells = displayCells.filter(
    (c) => c.tenantId === tenant.id || !c.tenantId,
  );
  const branchMembers = members.filter(
    (m) => m.tenantId === tenant.id || !m.tenantId,
  );

  const filteredCells = branchCells.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.location || '').toLowerCase().includes(searchQuery.toLowerCase()),
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
  );

  // ─── New Cell Form State ─────────────────────────────────────────────────────
  const [showCellForm, setShowCellForm] = useState(false);
  const [cName, setCName] = useState('');
  const [cLeaderId, setCLeaderId] = useState('');
  const [cLocation, setCLocation] = useState('');
  const [cMeetingDay, setCMeetingDay] = useState('Wednesdays 6:00 PM');

  const resetForm = () => {
    setCName('');
    setCLeaderId('');
    setCLocation('');
    setCMeetingDay('Wednesdays 6:00 PM');
  };

  const handleCreateCell = async () => {
    if (!cName.trim()) {
      setFeedback({ type: 'error', message: 'Cell group name is required.' });
      return;
    }
    setIsSubmitting(true);
    try {
      const payload = {
        tenantId: tenant.id,
        name: cName.trim(),
        leaderId: cLeaderId || undefined,
        memberIds: cLeaderId ? [cLeaderId] : [],
        location: cLocation.trim(),
        meetingDay: cMeetingDay.trim(),
      };
      await axios.post(`${baseUrl}/v1/organization/cells`, payload);
<<<<<<< HEAD
      setFeedback({ type: 'success', message: `"${cName}" fellowship centre created successfully.` });
      dispatch(addCellGroup({ tenantId: tenant.id, name: cName, leaderId: cLeaderId || undefined, memberIds: cLeaderId ? [cLeaderId] : [], location: cLocation, meetingDay: cMeetingDay }));
=======
      setFeedback({
        type: 'success',
        message: `"${cName}" fellowship centre created successfully.`,
      });
      dispatch(
        addCellGroup({
          tenantId: tenant.id,
          name: cName,
          leaderId: cLeaderId || undefined,
          memberIds: cLeaderId ? [cLeaderId] : [],
          location: cLocation,
          meetingDay: cMeetingDay,
        }),
      );
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
      setShowCellForm(false);
      resetForm();
      refetchCells();
    } catch (err: any) {
<<<<<<< HEAD
      const msg = err?.response?.data?.message || 'Failed to create cell group. Please try again.';
=======
      const msg =
        err?.response?.data?.message ||
        'Failed to create cell group. Please try again.';
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
      setFeedback({ type: 'error', message: msg });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteCell = async (cellId: string, cellName: string) => {
<<<<<<< HEAD
    if (!confirm(`Delete "${cellName}" fellowship centre? This cannot be undone.`)) return;
    setIsSubmitting(true);
    try {
      await axios.delete(`${baseUrl}/v1/organization/cells/${cellId}`);
      setFeedback({ type: 'success', message: `"${cellName}" deleted successfully.` });
      refetchCells();
    } catch (err: any) {
      const msg = err?.response?.data?.message || 'Failed to delete cell group.';
=======
    if (
      !confirm(`Delete "${cellName}" fellowship centre? This cannot be undone.`)
    )
      return;
    setIsSubmitting(true);
    try {
      await axios.delete(`${baseUrl}/v1/organization/cells/${cellId}`);
      setFeedback({
        type: 'success',
        message: `"${cellName}" deleted successfully.`,
      });
      refetchCells();
    } catch (err: any) {
      const msg =
        err?.response?.data?.message || 'Failed to delete cell group.';
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
      setFeedback({ type: 'error', message: msg });
    } finally {
      setIsSubmitting(false);
    }
  };

  // ─── Manage Members Modal ────────────────────────────────────────────────────
  const [selectedCell, setSelectedCell] = useState<CellGroup | null>(null);
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);
  const [enrollSelectValue, setEnrollSelectValue] = useState('');

  const handleEnrollMember = async (memberId: string) => {
    if (!selectedCell || !memberId) return;
    setIsSubmitting(true);
    try {
<<<<<<< HEAD
      await axios.post(`${baseUrl}/v1/organization/cells/${selectedCell.id}/members`, { memberId });
      dispatch(addMemberToCell({ cellId: selectedCell.id, memberId }));
      setSelectedCell(prev => prev ? { ...prev, memberIds: [...prev.memberIds, memberId] } : prev);
      setEnrollSelectValue('');
      setFeedback({ type: 'success', message: 'Member enrolled in cell group.' });
      refetchCells();
    } catch (err: any) {
      setFeedback({ type: 'error', message: err?.response?.data?.message || 'Failed to enroll member.' });
=======
      await axios.post(
        `${baseUrl}/v1/organization/cells/${selectedCell.id}/members`,
        { memberId },
      );
      dispatch(addMemberToCell({ cellId: selectedCell.id, memberId }));
      setSelectedCell((prev) =>
        prev ? { ...prev, memberIds: [...prev.memberIds, memberId] } : prev,
      );
      setEnrollSelectValue('');
      setFeedback({
        type: 'success',
        message: 'Member enrolled in cell group.',
      });
      refetchCells();
    } catch (err: any) {
      setFeedback({
        type: 'error',
        message: err?.response?.data?.message || 'Failed to enroll member.',
      });
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRemoveMember = async (cellId: string, memberId: string) => {
    if (!selectedCell) return;
    setIsSubmitting(true);
    try {
<<<<<<< HEAD
      await axios.delete(`${baseUrl}/v1/organization/cells/${cellId}/members/${memberId}`);
      dispatch(removeMemberFromCell({ cellId, memberId }));
      setSelectedCell(prev =>
        prev ? { ...prev, memberIds: prev.memberIds.filter(id => id !== memberId) } : prev
      );
      setFeedback({ type: 'success', message: 'Member removed from cell group.' });
      refetchCells();
    } catch (err: any) {
      setFeedback({ type: 'error', message: err?.response?.data?.message || 'Failed to remove member.' });
=======
      await axios.delete(
        `${baseUrl}/v1/organization/cells/${cellId}/members/${memberId}`,
      );
      dispatch(removeMemberFromCell({ cellId, memberId }));
      setSelectedCell((prev) =>
        prev
          ? {
              ...prev,
              memberIds: prev.memberIds.filter((id) => id !== memberId),
            }
          : prev,
      );
      setFeedback({
        type: 'success',
        message: 'Member removed from cell group.',
      });
      refetchCells();
    } catch (err: any) {
      setFeedback({
        type: 'error',
        message: err?.response?.data?.message || 'Failed to remove member.',
      });
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
    } finally {
      setIsSubmitting(false);
    }
  };

  // ─── Attendance Modal ────────────────────────────────────────────────────────
<<<<<<< HEAD
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().substring(0, 10));
  const [attendanceStates, setAttendanceStates] = useState<{ [memberId: string]: boolean }>({});
=======
  const [attendanceDate, setAttendanceDate] = useState(
    new Date().toISOString().substring(0, 10),
  );
  const [attendanceStates, setAttendanceStates] = useState<{
    [memberId: string]: boolean;
  }>({});
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

  const openAttendanceModal = (cell: CellGroup) => {
    setSelectedCell(cell);
    setShowAttendanceModal(true);
    setAttendanceDate(new Date().toISOString().substring(0, 10));
    const initial: { [id: string]: boolean } = {};
<<<<<<< HEAD
    cell.memberIds.forEach(id => { initial[id] = true; });
=======
    cell.memberIds.forEach((id) => {
      initial[id] = true;
    });
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
    setAttendanceStates(initial);
  };

  const handleMarkAllPresent = () => {
    if (!selectedCell) return;
    const all: { [id: string]: boolean } = {};
<<<<<<< HEAD
    selectedCell.memberIds.forEach(id => { all[id] = true; });
=======
    selectedCell.memberIds.forEach((id) => {
      all[id] = true;
    });
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
    setAttendanceStates(all);
  };

  const handleClearAll = () => {
    if (!selectedCell) return;
    const none: { [id: string]: boolean } = {};
<<<<<<< HEAD
    selectedCell.memberIds.forEach(id => { none[id] = false; });
=======
    selectedCell.memberIds.forEach((id) => {
      none[id] = false;
    });
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
    setAttendanceStates(none);
  };

  const handleSubmitAttendance = async () => {
    if (!selectedCell) return;
    setIsSubmitting(true);
    try {
<<<<<<< HEAD
      await axios.post(`${baseUrl}/v1/organization/cells/${selectedCell.id}/attendance`, {
        date: attendanceDate,
        attendance: attendanceStates,
      });
      dispatch(logCellAttendance({ cellId: selectedCell.id, date: attendanceDate, attendance: attendanceStates }));
      const presentCount = Object.values(attendanceStates).filter(Boolean).length;
      setFeedback({ type: 'success', message: `Attendance recorded: ${presentCount} present on ${attendanceDate}.` });
=======
      await axios.post(
        `${baseUrl}/v1/organization/cells/${selectedCell.id}/attendance`,
        {
          date: attendanceDate,
          attendance: attendanceStates,
        },
      );
      dispatch(
        logCellAttendance({
          cellId: selectedCell.id,
          date: attendanceDate,
          attendance: attendanceStates,
        }),
      );
      const presentCount =
        Object.values(attendanceStates).filter(Boolean).length;
      setFeedback({
        type: 'success',
        message: `Attendance recorded: ${presentCount} present on ${attendanceDate}.`,
      });
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
      setShowAttendanceModal(false);
      setSelectedCell(null);
      refetchCells();
    } catch (err: any) {
<<<<<<< HEAD
      setFeedback({ type: 'error', message: err?.response?.data?.message || 'Failed to log attendance.' });
=======
      setFeedback({
        type: 'error',
        message: err?.response?.data?.message || 'Failed to log attendance.',
      });
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeModals = () => {
    setSelectedCell(null);
    setShowAttendanceModal(false);
  };

  // ─── Render ──────────────────────────────────────────────────────────────────
  return (
<<<<<<< HEAD
    <div className="space-y-6">
=======
    <div className='space-y-6'>
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
      {/* Feedback Toast */}
      {feedback && (
        <div
          className={`flex items-center space-x-3 p-4 rounded-xl border text-sm font-medium transition-all ${
            feedback.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
              : 'bg-red-500/10 border-red-500/30 text-red-400'
          }`}
        >
          {feedback.type === 'success' ? (
<<<<<<< HEAD
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
          )}
          <span>{feedback.message}</span>
          <button onClick={() => setFeedback(null)} className="ml-auto text-current opacity-60 hover:opacity-100">
            <X className="w-4 h-4" />
=======
            <CheckCircle2 className='w-5 h-5 flex-shrink-0' />
          ) : (
            <AlertCircle className='w-5 h-5 flex-shrink-0' />
          )}
          <span>{feedback.message}</span>
          <button
            onClick={() => setFeedback(null)}
            className='ml-auto text-current opacity-60 hover:opacity-100'
          >
            <X className='w-4 h-4' />
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
          </button>
        </div>
      )}

      {/* Header */}
<<<<<<< HEAD
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-neutral-900/40 p-6 rounded-2xl border border-neutral-900/60">
        <div>
          <h3 className="text-sm font-bold text-white">House Fellowship / Cell Groups</h3>
          <p className="text-xs text-neutral-400">
=======
      <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-neutral-900/40 p-6 rounded-2xl border border-neutral-900/60'>
        <div>
          <h3 className='text-sm font-bold text-white'>
            House Fellowship / Cell Groups
          </h3>
          <p className='text-xs text-neutral-400'>
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
            {isCellsLoading
              ? 'Loading fellowship centres...'
              : `${filteredCells.length} of ${branchCells.length} fellowship centre${branchCells.length !== 1 ? 's' : ''} across Lagos`}
          </p>
        </div>
<<<<<<< HEAD
        <div className="flex items-center gap-2">
          <button
            onClick={() => { setShowCellForm(true); resetForm(); }}
            className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-bold text-white shadow-lg transition-all"
            style={{ backgroundColor: activeColor }}
          >
            <Plus className="w-4 h-4" />
=======
        <div className='flex items-center gap-2'>
          <button
            onClick={() => {
              setShowCellForm(!showCellForm);
              resetForm();
            }}
            className='flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-bold text-white shadow-lg transition-all'
            style={{ backgroundColor: activeColor }}
          >
            <Plus className='w-4 h-4' />
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
            <span>New Fellowship Centre</span>
          </button>
        </div>
      </div>

      {/* Search */}
<<<<<<< HEAD
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
        <input
          type="text"
          placeholder="Search by name or location..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="w-full bg-neutral-900/60 border border-neutral-800 text-neutral-200 text-xs rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-neutral-700 placeholder-neutral-600"
        />
      </div>

      {/* New Cell Modal */}
      <Modal
        open={showCellForm}
        onClose={() => { setShowCellForm(false); resetForm(); }}
        title="New House Fellowship Setup"
        description="Register a new home cell fellowship centre and assign a leader."
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-neutral-500 uppercase">Centre Name *</label>
              <input
                type="text"
                placeholder="e.g. Ogba Fellowship Centre"
                value={cName}
                onChange={e => setCName(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-neutral-500 uppercase">Cell Leader</label>
              <select
                value={cLeaderId}
                onChange={e => setCLeaderId(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700"
              >
                <option value="">Select Leader...</option>
                {branchMembers.map(m => (
                  <option key={m.id} value={m.id}>{m.firstName} {m.lastName} ({m.memberId})</option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-neutral-500 uppercase">Meeting Schedule</label>
              <input
                type="text"
                placeholder="e.g. Wednesdays 6:00 PM"
                value={cMeetingDay}
                onChange={e => setCMeetingDay(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-neutral-500 uppercase">Location / Address</label>
              <input
                type="text"
                placeholder="e.g. Block 3, Sogunro Estate, Ogba"
                value={cLocation}
                onChange={e => setCLocation(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700"
              />
            </div>
          </div>
          <div className="flex justify-end space-x-2 pt-2">
            <button
              onClick={() => { setShowCellForm(false); resetForm(); }}
              className="px-4 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-400 hover:text-white text-xs font-bold transition-colors"
=======
      <div className='relative'>
        <Search className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500' />
        <input
          type='text'
          placeholder='Search by name or location...'
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className='w-full bg-neutral-900/60 border border-neutral-800 text-neutral-200 text-xs rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-neutral-700 placeholder-neutral-600'
        />
      </div>

      {/* New Cell Form */}
      {showCellForm && (
        <div className='glass-panel p-6 rounded-2xl border border-neutral-900 space-y-4'>
          <h4 className='text-xs font-bold text-white uppercase'>
            New House Fellowship Setup
          </h4>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div className='space-y-1'>
              <label className='text-[9px] font-bold text-neutral-500 uppercase'>
                Centre Name *
              </label>
              <input
                type='text'
                placeholder='e.g. Ogba Fellowship Centre'
                value={cName}
                onChange={(e) => setCName(e.target.value)}
                className='w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700'
              />
            </div>
            <div className='space-y-1'>
              <label className='text-[9px] font-bold text-neutral-500 uppercase'>
                Cell Leader
              </label>
              <select
                value={cLeaderId}
                onChange={(e) => setCLeaderId(e.target.value)}
                className='w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700'
              >
                <option value=''>Select Leader...</option>
                {branchMembers.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.firstName} {m.lastName} ({m.memberId})
                  </option>
                ))}
              </select>
            </div>
            <div className='space-y-1'>
              <label className='text-[9px] font-bold text-neutral-500 uppercase'>
                Meeting Schedule
              </label>
              <input
                type='text'
                placeholder='e.g. Wednesdays 6:00 PM'
                value={cMeetingDay}
                onChange={(e) => setCMeetingDay(e.target.value)}
                className='w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700'
              />
            </div>
            <div className='space-y-1'>
              <label className='text-[9px] font-bold text-neutral-500 uppercase'>
                Location / Address
              </label>
              <input
                type='text'
                placeholder='e.g. Block 3, Sogunro Estate, Ogba'
                value={cLocation}
                onChange={(e) => setCLocation(e.target.value)}
                className='w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700'
              />
            </div>
          </div>
          <div className='flex justify-end space-x-2 pt-2'>
            <button
              onClick={() => {
                setShowCellForm(false);
                resetForm();
              }}
              className='px-4 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-400 hover:text-white text-xs font-bold transition-colors'
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
            >
              Cancel
            </button>
            <button
              onClick={handleCreateCell}
              disabled={isSubmitting}
<<<<<<< HEAD
              className="flex items-center space-x-2 px-4 py-2 rounded-lg text-white text-xs font-bold transition-colors disabled:opacity-50"
              style={{ backgroundColor: activeColor }}
            >
              {isSubmitting && <Loader2 className="w-3 h-3 animate-spin" />}
=======
              className='flex items-center space-x-2 px-4 py-2 rounded-lg text-white text-xs font-bold transition-colors disabled:opacity-50'
              style={{ backgroundColor: activeColor }}
            >
              {isSubmitting && <Loader2 className='w-3 h-3 animate-spin' />}
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
              <span>Save Fellowship Centre</span>
            </button>
          </div>
        </div>
<<<<<<< HEAD
      </Modal>

      {/* Loading State */}
      {isCellsLoading && (
        <div className="flex items-center justify-center py-12 text-neutral-500 text-sm space-x-3">
          <Loader2 className="w-5 h-5 animate-spin" />
=======
      )}

      {/* Loading State */}
      {isCellsLoading && (
        <div className='flex items-center justify-center py-12 text-neutral-500 text-sm space-x-3'>
          <Loader2 className='w-5 h-5 animate-spin' />
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
          <span>Loading fellowship centres...</span>
        </div>
      )}

      {/* Cell Group Cards */}
      {!isCellsLoading && (
<<<<<<< HEAD
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCells.length === 0 ? (
            <div className="col-span-2 py-16 text-center text-neutral-500 text-sm">
              {searchQuery ? `No fellowship centres match "${searchQuery}".` : 'No fellowship centres found. Create the first one above.'}
            </div>
          ) : (
            filteredCells.map(cell => {
              const leader = branchMembers.find(m => m.id === cell.leaderId);
              const attendanceDates = Object.keys(cell.attendance || {});
              const lastDate = attendanceDates.sort().reverse()[0];
              return (
                <div key={cell.id} className="glass-panel p-6 rounded-2xl border border-neutral-900 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex justify-between items-start">
                      <div className="space-y-0.5 flex-1 min-w-0 mr-3">
                        <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">House Fellowship</span>
                        <h4 className="text-base font-extrabold text-white truncate">{cell.name}</h4>
                      </div>
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-neutral-800 text-neutral-400">
=======
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {filteredCells.length === 0 ? (
            <div className='col-span-2 py-16 text-center text-neutral-500 text-sm'>
              {searchQuery
                ? `No fellowship centres match "${searchQuery}".`
                : 'No fellowship centres found. Create the first one above.'}
            </div>
          ) : (
            filteredCells.map((cell) => {
              const leader = branchMembers.find((m) => m.id === cell.leaderId);
              const attendanceDates = Object.keys(cell.attendance || {});
              const lastDate = attendanceDates.sort().reverse()[0];
              return (
                <div
                  key={cell.id}
                  className='glass-panel p-6 rounded-2xl border border-neutral-900 flex flex-col justify-between space-y-4'
                >
                  <div>
                    <div className='flex justify-between items-start'>
                      <div className='space-y-0.5 flex-1 min-w-0 mr-3'>
                        <span className='text-[10px] text-neutral-500 font-bold uppercase tracking-wider'>
                          House Fellowship
                        </span>
                        <h4 className='text-base font-extrabold text-white truncate'>
                          {cell.name}
                        </h4>
                      </div>
                      <div className='flex items-center gap-1.5 flex-shrink-0'>
                        <span className='px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-neutral-800 text-neutral-400'>
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                          {cell.memberIds.length} Members
                        </span>
                        <button
                          onClick={() => handleDeleteCell(cell.id, cell.name)}
                          disabled={isSubmitting}
<<<<<<< HEAD
                          className="p-1.5 text-neutral-600 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-all"
                          title="Delete fellowship centre"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
=======
                          className='p-1.5 text-neutral-600 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-all'
                          title='Delete fellowship centre'
                        >
                          <Trash2 className='w-3.5 h-3.5' />
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                        </button>
                      </div>
                    </div>

<<<<<<< HEAD
                    <div className="mt-3 space-y-1.5">
                      {cell.location && (
                        <div className="flex items-start space-x-2 text-[11px] text-neutral-400">
                          <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-neutral-600" />
=======
                    <div className='mt-3 space-y-1.5'>
                      {cell.location && (
                        <div className='flex items-start space-x-2 text-[11px] text-neutral-400'>
                          <MapPin className='w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-neutral-600' />
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                          <span>{cell.location}</span>
                        </div>
                      )}
                      {cell.meetingDay && (
<<<<<<< HEAD
                        <div className="flex items-center space-x-2 text-[11px] text-neutral-400">
                          <Calendar className="w-3.5 h-3.5 flex-shrink-0 text-neutral-600" />
=======
                        <div className='flex items-center space-x-2 text-[11px] text-neutral-400'>
                          <Calendar className='w-3.5 h-3.5 flex-shrink-0 text-neutral-600' />
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                          <span>{cell.meetingDay}</span>
                        </div>
                      )}
                    </div>

<<<<<<< HEAD
                    <div className="mt-4 p-3 bg-neutral-950/40 rounded-xl border border-neutral-900 flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-neutral-900 flex items-center justify-center font-bold text-xs text-neutral-400 flex-shrink-0">
                        {leader ? `${leader.firstName[0]}${leader.lastName[0]}` : '—'}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Cell Leader</p>
                        <p className="text-xs font-bold text-white truncate">
                          {leader ? `${leader.firstName} ${leader.lastName}` : 'No Leader Assigned'}
                        </p>
                      </div>
                      {lastDate && (
                        <div className="ml-auto text-right flex-shrink-0">
                          <p className="text-[9px] text-neutral-600 uppercase font-bold">Last Session</p>
                          <p className="text-[10px] font-mono text-neutral-400">{lastDate}</p>
=======
                    <div className='mt-4 p-3 bg-neutral-950/40 rounded-xl border border-neutral-900 flex items-center space-x-3'>
                      <div className='w-8 h-8 rounded-lg bg-neutral-900 flex items-center justify-center font-bold text-xs text-neutral-400 flex-shrink-0'>
                        {leader
                          ? `${leader.firstName[0]}${leader.lastName[0]}`
                          : '—'}
                      </div>
                      <div className='min-w-0'>
                        <p className='text-[10px] font-bold text-neutral-500 uppercase tracking-wider'>
                          Cell Leader
                        </p>
                        <p className='text-xs font-bold text-white truncate'>
                          {leader
                            ? `${leader.firstName} ${leader.lastName}`
                            : 'No Leader Assigned'}
                        </p>
                      </div>
                      {lastDate && (
                        <div className='ml-auto text-right flex-shrink-0'>
                          <p className='text-[9px] text-neutral-600 uppercase font-bold'>
                            Last Session
                          </p>
                          <p className='text-[10px] font-mono text-neutral-400'>
                            {lastDate}
                          </p>
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                        </div>
                      )}
                    </div>
                  </div>

<<<<<<< HEAD
                  <div className="flex items-center justify-between pt-2 border-t border-neutral-900/60">
                    <button
                      onClick={() => { setSelectedCell(cell); setShowAttendanceModal(false); }}
                      className="text-xs text-neutral-400 hover:text-white font-bold transition-colors flex items-center space-x-1.5"
                    >
                      <Eye className="w-4 h-4" />
=======
                  <div className='flex items-center justify-between pt-2 border-t border-neutral-900/60'>
                    <button
                      onClick={() => {
                        setSelectedCell(cell);
                        setShowAttendanceModal(false);
                      }}
                      className='text-xs text-neutral-400 hover:text-white font-bold transition-colors flex items-center space-x-1.5'
                    >
                      <Eye className='w-4 h-4' />
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                      <span>Manage Members ({cell.memberIds.length})</span>
                    </button>
                    <button
                      onClick={() => openAttendanceModal(cell)}
<<<<<<< HEAD
                      className="text-xs font-bold transition-colors flex items-center space-x-1.5"
                      style={{ color: activeColor }}
                    >
                      <ClipboardCheck className="w-4 h-4" />
=======
                      className='text-xs font-bold transition-colors flex items-center space-x-1.5'
                      style={{ color: activeColor }}
                    >
                      <ClipboardCheck className='w-4 h-4' />
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                      <span>Log Attendance</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* ── Manage Members Modal ──────────────────────────────────────────────── */}
      {selectedCell && !showAttendanceModal && (
<<<<<<< HEAD
        <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-xl rounded-2xl border border-neutral-800 overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
            <div className="p-6 border-b border-neutral-900 flex justify-between items-center bg-neutral-900/40">
              <div>
                <h3 className="text-sm font-bold text-white">Manage Cell: {selectedCell.name}</h3>
                <p className="text-xs text-neutral-400">Enroll neighbourhood residents and small group attendees.</p>
              </div>
              <button onClick={closeModals} className="text-neutral-500 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              {/* Enroll */}
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-neutral-500 uppercase">Enroll Cell Member</label>
                <div className="flex space-x-2">
                  <select
                    value={enrollSelectValue}
                    onChange={e => setEnrollSelectValue(e.target.value)}
                    className="flex-1 bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                  >
                    <option value="">Select Congregation Member...</option>
                    {branchMembers
                      .filter(m => !selectedCell.memberIds.includes(m.id))
                      .map(m => (
                        <option key={m.id} value={m.id}>{m.firstName} {m.lastName} ({m.memberId})</option>
=======
        <div className='fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4'>
          <div className='glass-panel w-full max-w-xl rounded-2xl border border-neutral-800 overflow-hidden shadow-2xl flex flex-col max-h-[85vh]'>
            <div className='p-6 border-b border-neutral-900 flex justify-between items-center bg-neutral-900/40'>
              <div>
                <h3 className='text-sm font-bold text-white'>
                  Manage Cell: {selectedCell.name}
                </h3>
                <p className='text-xs text-neutral-400'>
                  Enroll neighbourhood residents and small group attendees.
                </p>
              </div>
              <button
                onClick={closeModals}
                className='text-neutral-500 hover:text-white transition-colors'
              >
                <X className='w-5 h-5' />
              </button>
            </div>

            <div className='p-6 overflow-y-auto space-y-6 flex-1'>
              {/* Enroll */}
              <div className='space-y-1.5'>
                <label className='text-[9px] font-bold text-neutral-500 uppercase'>
                  Enroll Cell Member
                </label>
                <div className='flex space-x-2'>
                  <select
                    value={enrollSelectValue}
                    onChange={(e) => setEnrollSelectValue(e.target.value)}
                    className='flex-1 bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700'
                  >
                    <option value=''>Select Congregation Member...</option>
                    {branchMembers
                      .filter((m) => !selectedCell.memberIds.includes(m.id))
                      .map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.firstName} {m.lastName} ({m.memberId})
                        </option>
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                      ))}
                  </select>
                  <button
                    onClick={() => handleEnrollMember(enrollSelectValue)}
                    disabled={!enrollSelectValue || isSubmitting}
<<<<<<< HEAD
                    className="flex items-center space-x-1.5 px-4 py-2 rounded-lg text-white text-xs font-bold transition-colors disabled:opacity-50"
                    style={{ backgroundColor: activeColor }}
                  >
                    {isSubmitting ? <Loader2 className="w-3 h-3 animate-spin" /> : <Plus className="w-3 h-3" />}
=======
                    className='flex items-center space-x-1.5 px-4 py-2 rounded-lg text-white text-xs font-bold transition-colors disabled:opacity-50'
                    style={{ backgroundColor: activeColor }}
                  >
                    {isSubmitting ? (
                      <Loader2 className='w-3 h-3 animate-spin' />
                    ) : (
                      <Plus className='w-3 h-3' />
                    )}
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                    <span>Add</span>
                  </button>
                </div>
              </div>

              {/* Roster */}
<<<<<<< HEAD
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                  Cell Roster ({selectedCell.memberIds.length})
                </h4>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {selectedCell.memberIds.length === 0 ? (
                    <p className="text-xs text-neutral-500 italic">No members currently assigned to this cell.</p>
                  ) : (
                    selectedCell.memberIds.map(id => {
                      const m = branchMembers.find(mem => mem.id === id);
                      if (!m) return null;
                      return (
                        <div key={id} className="flex justify-between items-center p-3 bg-neutral-950/40 rounded-xl border border-neutral-900">
                          <div>
                            <p className="text-xs font-bold text-white">{m.firstName} {m.lastName}</p>
                            <p className="text-[9px] text-neutral-500 font-mono">{m.memberId}</p>
                          </div>
                          <button
                            onClick={() => handleRemoveMember(selectedCell.id, id)}
                            disabled={isSubmitting}
                            className="p-1.5 text-neutral-500 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
=======
              <div className='space-y-2'>
                <h4 className='text-[10px] font-bold text-neutral-400 uppercase tracking-wider'>
                  Cell Roster ({selectedCell.memberIds.length})
                </h4>
                <div className='space-y-2 max-h-60 overflow-y-auto pr-1'>
                  {selectedCell.memberIds.length === 0 ? (
                    <p className='text-xs text-neutral-500 italic'>
                      No members currently assigned to this cell.
                    </p>
                  ) : (
                    selectedCell.memberIds.map((id) => {
                      const m = branchMembers.find((mem) => mem.id === id);
                      if (!m) return null;
                      return (
                        <div
                          key={id}
                          className='flex justify-between items-center p-3 bg-neutral-950/40 rounded-xl border border-neutral-900'
                        >
                          <div>
                            <p className='text-xs font-bold text-white'>
                              {m.firstName} {m.lastName}
                            </p>
                            <p className='text-[9px] text-neutral-500 font-mono'>
                              {m.memberId}
                            </p>
                          </div>
                          <button
                            onClick={() =>
                              handleRemoveMember(selectedCell.id, id)
                            }
                            disabled={isSubmitting}
                            className='p-1.5 text-neutral-500 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-all'
                          >
                            <Trash2 className='w-4 h-4' />
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Attendance Log History */}
<<<<<<< HEAD
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Attendance History</h4>
                <div className="space-y-1">
                  {Object.keys(selectedCell.attendance || {}).length === 0 ? (
                    <p className="text-xs text-neutral-500 italic">No attendance records logged yet.</p>
=======
              <div className='space-y-2'>
                <h4 className='text-[10px] font-bold text-neutral-400 uppercase tracking-wider'>
                  Attendance History
                </h4>
                <div className='space-y-1'>
                  {Object.keys(selectedCell.attendance || {}).length === 0 ? (
                    <p className='text-xs text-neutral-500 italic'>
                      No attendance records logged yet.
                    </p>
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                  ) : (
                    Object.entries(selectedCell.attendance)
                      .sort(([a], [b]) => b.localeCompare(a))
                      .map(([date, attendanceMap]) => {
                        const total = Object.keys(attendanceMap).length;
<<<<<<< HEAD
                        const present = Object.values(attendanceMap).filter(Boolean).length;
                        return (
                          <div key={date} className="flex justify-between items-center py-2 border-b border-neutral-900/60">
                            <span className="text-xs font-mono text-neutral-300">{date}</span>
                            <span className="text-xs text-neutral-400">
                              <strong className="text-emerald-400">{present}</strong> / {total} Present
=======
                        const present =
                          Object.values(attendanceMap).filter(Boolean).length;
                        return (
                          <div
                            key={date}
                            className='flex justify-between items-center py-2 border-b border-neutral-900/60'
                          >
                            <span className='text-xs font-mono text-neutral-300'>
                              {date}
                            </span>
                            <span className='text-xs text-neutral-400'>
                              <strong className='text-emerald-400'>
                                {present}
                              </strong>{' '}
                              / {total} Present
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                            </span>
                          </div>
                        );
                      })
                  )}
                </div>
              </div>
            </div>

<<<<<<< HEAD
            <div className="p-6 border-t border-neutral-900 bg-neutral-950 flex justify-end">
              <button
                onClick={closeModals}
                className="px-5 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-white text-xs font-bold transition-colors"
=======
            <div className='p-6 border-t border-neutral-900 bg-neutral-950 flex justify-end'>
              <button
                onClick={closeModals}
                className='px-5 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-white text-xs font-bold transition-colors'
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Attendance Modal ──────────────────────────────────────────────────── */}
      {selectedCell && showAttendanceModal && (
<<<<<<< HEAD
        <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-lg rounded-2xl border border-neutral-800 overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
            <div className="p-6 border-b border-neutral-900 flex justify-between items-center bg-neutral-900/40">
              <div>
                <h3 className="text-sm font-bold text-white">Log Cell Attendance: {selectedCell.name}</h3>
                <p className="text-xs text-neutral-400">Mark cell attendees present/absent for this fellowship session.</p>
              </div>
              <button onClick={closeModals} className="text-neutral-500 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 flex-1">
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-neutral-500 uppercase">Fellowship Date</label>
                <input
                  type="date"
                  value={attendanceDate}
                  onChange={e => setAttendanceDate(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700"
=======
        <div className='fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4'>
          <div className='glass-panel w-full max-w-lg rounded-2xl border border-neutral-800 overflow-hidden shadow-2xl flex flex-col max-h-[85vh]'>
            <div className='p-6 border-b border-neutral-900 flex justify-between items-center bg-neutral-900/40'>
              <div>
                <h3 className='text-sm font-bold text-white'>
                  Log Cell Attendance: {selectedCell.name}
                </h3>
                <p className='text-xs text-neutral-400'>
                  Mark cell attendees present/absent for this fellowship
                  session.
                </p>
              </div>
              <button
                onClick={closeModals}
                className='text-neutral-500 hover:text-white transition-colors'
              >
                <X className='w-5 h-5' />
              </button>
            </div>

            <div className='p-6 overflow-y-auto space-y-4 flex-1'>
              <div className='space-y-1'>
                <label className='text-[9px] font-bold text-neutral-500 uppercase'>
                  Fellowship Date
                </label>
                <input
                  type='date'
                  value={attendanceDate}
                  onChange={(e) => setAttendanceDate(e.target.value)}
                  className='w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700'
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                />
              </div>

              {selectedCell.memberIds.length > 0 && (
<<<<<<< HEAD
                <div className="flex items-center justify-end space-x-2">
                  <button
                    onClick={handleMarkAllPresent}
                    className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400 text-[10px] font-bold hover:bg-emerald-500/20 transition-colors"
=======
                <div className='flex items-center justify-end space-x-2'>
                  <button
                    onClick={handleMarkAllPresent}
                    className='px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400 text-[10px] font-bold hover:bg-emerald-500/20 transition-colors'
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                  >
                    Mark All Present
                  </button>
                  <button
                    onClick={handleClearAll}
<<<<<<< HEAD
                    className="px-3 py-1.5 bg-neutral-900 border border-neutral-800 rounded-lg text-neutral-400 text-[10px] font-bold hover:text-white transition-colors"
=======
                    className='px-3 py-1.5 bg-neutral-900 border border-neutral-800 rounded-lg text-neutral-400 text-[10px] font-bold hover:text-white transition-colors'
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                  >
                    Clear All
                  </button>
                </div>
              )}

<<<<<<< HEAD
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Member List</h4>
                  <span className="text-[10px] text-neutral-500">
                    {Object.values(attendanceStates).filter(Boolean).length} / {selectedCell.memberIds.length} present
                  </span>
                </div>
                {selectedCell.memberIds.length === 0 ? (
                  <p className="text-xs text-neutral-500 italic">No members registered in this cell.</p>
                ) : (
                  <div className="space-y-2">
                    {selectedCell.memberIds.map(id => {
                      const m = branchMembers.find(mem => mem.id === id);
=======
              <div className='space-y-2 pt-1'>
                <div className='flex items-center justify-between'>
                  <h4 className='text-[10px] font-bold text-neutral-400 uppercase tracking-wider'>
                    Member List
                  </h4>
                  <span className='text-[10px] text-neutral-500'>
                    {Object.values(attendanceStates).filter(Boolean).length} /{' '}
                    {selectedCell.memberIds.length} present
                  </span>
                </div>
                {selectedCell.memberIds.length === 0 ? (
                  <p className='text-xs text-neutral-500 italic'>
                    No members registered in this cell.
                  </p>
                ) : (
                  <div className='space-y-2'>
                    {selectedCell.memberIds.map((id) => {
                      const m = branchMembers.find((mem) => mem.id === id);
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                      if (!m) return null;
                      const isPresent = !!attendanceStates[id];
                      return (
                        <div
                          key={id}
<<<<<<< HEAD
                          onClick={() => setAttendanceStates(prev => ({ ...prev, [id]: !isPresent }))}
=======
                          onClick={() =>
                            setAttendanceStates((prev) => ({
                              ...prev,
                              [id]: !isPresent,
                            }))
                          }
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                          className={`flex justify-between items-center p-3 rounded-xl border cursor-pointer transition-all ${
                            isPresent
                              ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400'
                              : 'bg-neutral-950/40 border-neutral-900 text-neutral-400 hover:border-neutral-800'
                          }`}
                        >
                          <div>
<<<<<<< HEAD
                            <p className="text-xs font-bold">{m.firstName} {m.lastName}</p>
                            <p className="text-[9px] font-mono opacity-60">{m.memberId}</p>
                          </div>
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                            isPresent ? 'border-emerald-500 bg-emerald-500 text-neutral-950' : 'border-neutral-700'
                          }`}>
                            {isPresent && <Check className="w-3.5 h-3.5 stroke-[3]" />}
=======
                            <p className='text-xs font-bold'>
                              {m.firstName} {m.lastName}
                            </p>
                            <p className='text-[9px] font-mono opacity-60'>
                              {m.memberId}
                            </p>
                          </div>
                          <div
                            className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                              isPresent
                                ? 'border-emerald-500 bg-emerald-500 text-neutral-950'
                                : 'border-neutral-700'
                            }`}
                          >
                            {isPresent && (
                              <Check className='w-3.5 h-3.5 stroke-[3]' />
                            )}
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

<<<<<<< HEAD
            <div className="p-6 border-t border-neutral-900 bg-neutral-950 flex justify-end space-x-2">
              <button
                onClick={closeModals}
                className="px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-neutral-400 hover:text-white text-xs font-bold transition-colors"
=======
            <div className='p-6 border-t border-neutral-900 bg-neutral-950 flex justify-end space-x-2'>
              <button
                onClick={closeModals}
                className='px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-neutral-400 hover:text-white text-xs font-bold transition-colors'
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitAttendance}
                disabled={isSubmitting}
<<<<<<< HEAD
                className="flex items-center space-x-2 px-4 py-2 rounded-lg text-white text-xs font-bold transition-colors disabled:opacity-50"
                style={{ backgroundColor: activeColor }}
              >
                {isSubmitting && <Loader2 className="w-3 h-3 animate-spin" />}
=======
                className='flex items-center space-x-2 px-4 py-2 rounded-lg text-white text-xs font-bold transition-colors disabled:opacity-50'
                style={{ backgroundColor: activeColor }}
              >
                {isSubmitting && <Loader2 className='w-3 h-3 animate-spin' />}
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                <span>Submit Attendance</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
