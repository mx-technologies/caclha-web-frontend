import React, { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { useAppSelector, useAppDispatch } from '../../../../lib/hooks';
import {
  addMember,
  editMember,
  suspendMember,
  deleteMember,
  setMembers,
<<<<<<< HEAD
  setCellGroups,
} from '../../../../lib/features/cms/cmsSlice';
import { RootState } from '../../../../lib/store';
import { Tenant, UserSession, MemberRecord, CellGroup } from '../../../../types';
import Modal from '../../../common/Modal';
=======
} from '../../../../lib/features/cms/cmsSlice';
import { RootState } from '../../../../lib/store';
import { Tenant, UserSession, MemberRecord } from '../../../../types';
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
import PhoneInput from '../../../common/PhoneInput';
import PhoneDisplay from '../../../common/PhoneDisplay';
import {
  Plus,
  Search,
  Edit2,
  Eye,
  Lock,
  Unlock,
  RefreshCw,
  Trash2,
  CheckCircle2,
  AlertCircle,
  X,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Briefcase,
  Shield,
  Layers,
  Share2,
  Copy,
  Link as LinkIcon,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from 'lucide-react';

interface MembersViewProps {
  session: UserSession;
  tenant: Tenant;
}

export default function MembersView({ session, tenant }: MembersViewProps) {
  const dispatch = useAppDispatch();
<<<<<<< HEAD
  const { members, cellGroups } = useAppSelector((state: RootState) => state.cms);
=======
  const { members } = useAppSelector((state: RootState) => state.cms);
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
  const activeColor = tenant.primaryColor || '#dc2626';
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4002';

  // Feedback State
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Auto clear feedback after 5 seconds
  useEffect(() => {
    if (feedback) {
      const t = setTimeout(() => setFeedback(null), 5000);
      return () => clearTimeout(t);
    }
  }, [feedback]);

  // 1. Fetch Real Members from Backend
  const {
    data: backendMembers,
    isLoading: isMembersLoading,
    refetch: refetchMembers,
  } = useQuery<MemberRecord[]>({
    queryKey: ['organization-members', tenant.id],
    queryFn: async () => {
      const res = await axios.get(`${baseUrl}/v1/organization/members`, {
        params: { tenantId: tenant.id, tenantCode: tenant.code },
      });
      return res.data?.data;
    },
    staleTime: 30000,
  });

  useEffect(() => {
    if (backendMembers && backendMembers.length > 0) {
      dispatch(setMembers(backendMembers));
    }
  }, [backendMembers, dispatch]);

<<<<<<< HEAD
  const { data: backendCells } = useQuery<CellGroup[]>({
    queryKey: ['organization-cells', tenant.id],
    queryFn: async () => {
      const res = await axios.get(`${baseUrl}/v1/organization/cells`, {
        params: { tenantId: tenant.id, tenantCode: tenant.code },
      });
      return res.data?.data || [];
    },
    staleTime: 60000,
  });

  useEffect(() => {
    if (backendCells && backendCells.length > 0) {
      dispatch(setCellGroups(backendCells));
    }
  }, [backendCells, dispatch]);

  const branchCells = (backendCells && backendCells.length > 0 ? backendCells : cellGroups).filter(
    (c) => c.tenantId === tenant.id || !c.tenantId,
  );

=======
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
  const displayMembersList = backendMembers && backendMembers.length > 0 ? backendMembers : members;
  const branchMembers = displayMembersList.filter((m) => m.tenantId === tenant.id || !m.tenantId);

  // States for Member Management
  const [selectedMemberForView, setSelectedMemberForView] = useState<MemberRecord | null>(null);
  const [selectedMemberForEdit, setSelectedMemberForEdit] = useState<MemberRecord | null>(null);
  const [memberToDelete, setMemberToDelete] = useState<MemberRecord | null>(null);

  const [showMemberForm, setShowMemberForm] = useState(false);
  const [showExtendedFields, setShowExtendedFields] = useState(false);
  const [memberSearch, setMemberSearch] = useState('');
  const [memberFilter, setMemberFilter] = useState<'all' | 'active' | 'inactive' | 'suspended'>('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Form Fields
  const [mMemberId, setMMemberId] = useState('');
  const [mFirst, setMFirst] = useState('');
  const [mMiddle, setMMiddle] = useState('');
  const [mLast, setMLast] = useState('');
  const [mAvatarUrl, setMAvatarUrl] = useState('');
  const [mGender, setMGender] = useState<'male' | 'female'>('male');
  const [mDob, setMDob] = useState('');
  const [mMaritalStatus, setMMaritalStatus] = useState<'single' | 'married' | 'widowed' | 'divorced'>('single');
  const [mOccupation, setMOccupation] = useState('');
  const [mNationality, setMNationality] = useState('Nigerian');
  const [mState, setMState] = useState('');
  const [mAddress, setMAddress] = useState('');
  const [mEmail, setMEmail] = useState('');
  const [mPhone, setMPhone] = useState('');
  const [mStatus, setMStatus] = useState<'active' | 'inactive' | 'suspended'>('active');
  const [mCategory, setMCategory] = useState<MemberRecord['category']>('member');
  const [mBaptismStatus, setMBaptismStatus] = useState<'baptized' | 'unbaptized'>('baptized');
  const [mIsWorker, setMIsWorker] = useState(false);
  const [mDepartment, setMDepartment] = useState('');
  const [mServiceUnit, setMServiceUnit] = useState('');
  const [mGroup, setMGroup] = useState('Youth Fire');

  // Random Member ID Generator
  const generateRandomMemberId = () => {
    const year = new Date().getFullYear();
    const randomStr = Math.random().toString(36).substring(2, 7).toUpperCase();
    return `CACLHA-${year}-${randomStr}`;
  };

  // Dynamic Profile Completion Link Copy
  const handleCopyProfileLink = (m: MemberRecord) => {
    const origin = window.location.origin;
    const dynamicUrl = `${origin}/complete-profile?memberId=${encodeURIComponent(m.memberId || m.id)}&email=${encodeURIComponent(m.email)}`;
    navigator.clipboard.writeText(dynamicUrl);
    setFeedback({
      type: 'success',
      message: `Dynamic profile completion link for ${m.firstName} ${m.lastName} copied to clipboard! Share this link with the member.`,
    });
  };

  // ----------------------------------------------------
  // BACKEND MUTATIONS
  // ----------------------------------------------------

  // Create Member Mutation
  const createMemberMutation = useMutation({
    mutationFn: async (payload: any) => {
      const res = await axios.post(`${baseUrl}/v1/organization/members`, payload);
      return res.data;
    },
    onSuccess: (res) => {
      dispatch(addMember(res.data));
      refetchMembers();
      resetMemberForm();
      const dynamicUrl = `${window.location.origin}/complete-profile?memberId=${encodeURIComponent(res.data.memberId || res.data.id)}&email=${encodeURIComponent(res.data.email)}`;
      navigator.clipboard.writeText(dynamicUrl);
      setFeedback({
        type: 'success',
        message: `Member ${res.data.firstName} ${res.data.lastName} registered successfully! Profile completion link copied to clipboard.`,
      });
    },
    onError: (err: any) => {
      setFeedback({ type: 'error', message: err.response?.data?.message || 'Failed to register member in backend.' });
    },
  });

  // Update Member Mutation
  const updateMemberMutation = useMutation({
    mutationFn: async ({ id, payload }: { id: string; payload: any }) => {
      const res = await axios.put(`${baseUrl}/v1/organization/members/${id}`, payload);
      return res.data;
    },
    onSuccess: (res) => {
      dispatch(editMember(res.data));
      refetchMembers();
      resetMemberForm();
      setFeedback({ type: 'success', message: `Member ${res.data.firstName} ${res.data.lastName} updated successfully!` });
    },
    onError: (err: any) => {
      setFeedback({ type: 'error', message: err.response?.data?.message || 'Failed to update member profile.' });
    },
  });

  // Status Toggle Mutation
  const statusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const res = await axios.patch(`${baseUrl}/v1/organization/members/${id}/status`, { status });
      return res.data;
    },
    onSuccess: (res) => {
      dispatch(editMember(res.data));
      refetchMembers();
      setFeedback({ type: 'success', message: `Member status updated to "${res.data.status}".` });
    },
    onError: (err: any) => {
      setFeedback({ type: 'error', message: err.response?.data?.message || 'Failed to update member status.' });
    },
  });

  // Delete Member Mutation
  const deleteMemberMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await axios.delete(`${baseUrl}/v1/organization/members/${id}`);
      return res.data;
    },
    onSuccess: (res) => {
      dispatch(deleteMember(res.data.id));
      refetchMembers();
      setMemberToDelete(null);
      setFeedback({ type: 'success', message: 'Member successfully removed from congregation roster.' });
    },
    onError: (err: any) => {
      setFeedback({ type: 'error', message: err.response?.data?.message || 'Failed to delete member from backend.' });
    },
  });

  const resetMemberForm = () => {
    setMMemberId('');
    setMFirst('');
    setMMiddle('');
    setMLast('');
    setMAvatarUrl('');
    setMGender('male');
    setMDob('');
    setMMaritalStatus('single');
    setMOccupation('');
    setMNationality('Nigerian');
    setMState('');
    setMAddress('');
    setMEmail('');
    setMPhone('');
    setMStatus('active');
    setMCategory('member');
    setMBaptismStatus('baptized');
    setMIsWorker(false);
    setMDepartment('');
    setMServiceUnit('');
    setMGroup('Youth Fire');
    setShowMemberForm(false);
    setShowExtendedFields(false);
    setSelectedMemberForEdit(null);
  };

  const openAddMember = () => {
    resetMemberForm();
    setMMemberId(generateRandomMemberId());
    setShowExtendedFields(false);
    setShowMemberForm(true);
  };

  const openEditMember = (m: MemberRecord) => {
    setSelectedMemberForEdit(m);
    setMMemberId(m.memberId || generateRandomMemberId());
    setMFirst(m.firstName);
    setMMiddle(m.middleName || '');
    setMLast(m.lastName);
    setMAvatarUrl(m.avatarUrl || '');
    setMGender(m.gender || 'male');
    setMDob(m.dob || '');
    setMMaritalStatus(m.maritalStatus || 'single');
    setMOccupation(m.occupation || '');
    setMNationality(m.nationality || 'Nigerian');
    setMState(m.state || '');
    setMAddress(m.address || '');
    setMEmail(m.email);
    setMPhone(m.phone || '');
    setMStatus(m.status);
    setMCategory(m.category);
    setMBaptismStatus(m.baptismStatus || 'baptized');
    setMIsWorker(!!m.isWorker);
    setMDepartment(m.department || '');
    setMServiceUnit(m.serviceUnit || '');
    setMGroup(m.smallGroup || 'Youth Fire');
    setShowExtendedFields(true);
    setShowMemberForm(true);
  };

  const handleSaveMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mFirst || !mLast || !mEmail) return;

    const memberData = {
      tenantId: tenant.id,
      memberId: mMemberId || undefined,
      firstName: mFirst,
      middleName: mMiddle || undefined,
      lastName: mLast,
      avatarUrl: mAvatarUrl || undefined,
      gender: mGender || undefined,
      dob: mDob || undefined,
      maritalStatus: mMaritalStatus || undefined,
      occupation: mOccupation || undefined,
      nationality: mNationality || undefined,
      state: mState || undefined,
      address: mAddress || undefined,
      email: mEmail,
      phone: mPhone || '',
      status: mStatus,
      baptismStatus: mBaptismStatus || undefined,
      isWorker: mIsWorker,
      department: mDepartment || undefined,
      serviceUnit: mServiceUnit || undefined,
      smallGroup: mGroup || undefined,
      category: mCategory,
    };

    if (selectedMemberForEdit) {
      updateMemberMutation.mutate({
        id: selectedMemberForEdit.id,
        payload: memberData,
      });
    } else {
      createMemberMutation.mutate(memberData);
    }
  };

  const handleToggleStatus = (m: MemberRecord) => {
    const nextStatus = m.status === 'suspended' ? 'active' : 'suspended';
    statusMutation.mutate({ id: m.id, status: nextStatus });
  };

  const handleDeleteMember = () => {
    if (memberToDelete) {
      deleteMemberMutation.mutate(memberToDelete.id);
    }
  };

  const filteredMembers = branchMembers.filter((m) => {
    const fullName = `${m.firstName} ${m.lastName}`.toLowerCase();
    const matchesSearch =
      fullName.includes(memberSearch.toLowerCase()) ||
      m.email.toLowerCase().includes(memberSearch.toLowerCase()) ||
      m.memberId.toLowerCase().includes(memberSearch.toLowerCase()) ||
      (m.phone && m.phone.includes(memberSearch));
    const matchesFilter = memberFilter === 'all' || m.status === memberFilter;
    const matchesCategory = categoryFilter === 'all' || m.category === categoryFilter;
    return matchesSearch && matchesFilter && matchesCategory;
  });

  const isFormSubmitting = createMemberMutation.isPending || updateMemberMutation.isPending;

  return (
    <div className="space-y-6">
      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`p-4 rounded-2xl border flex items-center justify-between text-xs font-bold transition-all shadow-lg animate-in fade-in ${
            feedback.type === 'success'
              ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-300'
              : 'bg-rose-950/80 border-rose-500/40 text-rose-300'
          }`}
        >
          <div className="flex items-center space-x-2.5">
            {feedback.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            )}
            <span>{feedback.message}</span>
          </div>
          <button
            onClick={() => setFeedback(null)}
            className="p-1 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Header Panel with search, filters & actions */}
      <div className="bg-neutral-900/40 p-6 rounded-2xl border border-neutral-900/60 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-white mb-1">Local Assembly Congregation Roster</h3>
          <p className="text-xs text-neutral-400">
            Search, classify, and manage members, cell groups, and departments live with backend database.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-neutral-500" />
            <input
              type="text"
              placeholder="Search member name, ID, phone..."
              value={memberSearch}
              onChange={(e) => setMemberSearch(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-neutral-700 transition-colors"
            />
          </div>

          {/* Status filter pills */}
          <div className="flex bg-neutral-950 border border-neutral-800 rounded-xl p-1">
            {['all', 'active', 'inactive', 'suspended'].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setMemberFilter(f as any)}
                className={`px-2.5 py-1 text-[10px] font-bold rounded-lg uppercase transition-all ${
                  memberFilter === f ? 'bg-neutral-900 text-white shadow-sm' : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Category dropdown */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-neutral-950 border border-neutral-800 text-neutral-300 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-neutral-700"
          >
            <option value="all">All Roles / Categories</option>
            <option value="member">Regular Member</option>
            <option value="first-timer">First Timer</option>
            <option value="visitor">Visitor</option>
            <option value="worker">Church Worker</option>
            <option value="minister">Minister</option>
            <option value="pastor">Pastor</option>
            <option value="elder">Elder</option>
            <option value="deacon">Deacon</option>
            <option value="executive">Executive</option>
          </select>

          {/* Live Sync button */}
          <button
            type="button"
            onClick={() => refetchMembers()}
            disabled={isMembersLoading}
            className="flex items-center space-x-1 px-3 py-2 text-xs font-bold text-neutral-400 hover:text-white bg-neutral-950 border border-neutral-800 rounded-xl transition-all shadow-sm active:scale-95 disabled:opacity-50"
            title="Sync Live Data from Backend"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isMembersLoading ? 'animate-spin text-red-400' : ''}`} />
            <span className="hidden sm:inline">Sync</span>
          </button>

          {/* Register Member CTA */}
          <button
            type="button"
            onClick={openAddMember}
            className="flex items-center space-x-1.5 px-4 py-2 text-xs font-bold text-white rounded-xl shadow-lg transition-transform active:scale-95 cursor-pointer"
            style={{ backgroundColor: activeColor }}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Register Member</span>
          </button>
        </div>
      </div>

<<<<<<< HEAD
      {/* Add / Edit Member Modal */}
      <Modal
        open={showMemberForm}
        onClose={resetMemberForm}
        maxWidth="max-w-3xl"
        title={
          selectedMemberForEdit
            ? `Update Member Profile: ${selectedMemberForEdit.firstName} ${selectedMemberForEdit.lastName}`
            : 'Register New Assembly Member'
        }
        description="Complete member details, ministry assignment, and contact info."
      >
=======
      {/* Add / Edit Member Form Modal / Block */}
      {showMemberForm && (
        <div
          className="glass-panel p-6 rounded-2xl border transition-all"
          style={{ borderColor: `${activeColor}40` }}
        >
          <h4 className="text-xs font-bold text-white mb-4 uppercase tracking-wider flex items-center">
            {selectedMemberForEdit ? (
              <>
                <Edit2 className="w-4 h-4 mr-1.5" style={{ color: activeColor }} />
                Update Member Profile: {selectedMemberForEdit.firstName} {selectedMemberForEdit.lastName}
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 mr-1.5" style={{ color: activeColor }} />
                Register New Assembly Member
              </>
            )}
          </h4>

>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
          <form onSubmit={handleSaveMember} className="space-y-6">
            {/* 1. Basic Profile Information */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                <h5 className="text-[10px] font-bold text-neutral-300 uppercase tracking-widest flex items-center">
                  <User className="w-3.5 h-3.5 mr-1.5 text-red-400" />
                  1. Basic Profile Information
                </h5>
                <span className="text-[9px] text-neutral-500 font-medium">
                  {selectedMemberForEdit ? 'Editing Existing Member' : 'Quick Onboarding Mode'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-neutral-500">FIRST NAME *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Samuel"
                    value={mFirst}
                    onChange={(e) => setMFirst(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-neutral-800"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-neutral-500">MIDDLE NAME</label>
                  <input
                    type="text"
                    placeholder="e.g. Oluwaseun"
                    value={mMiddle}
                    onChange={(e) => setMMiddle(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-neutral-800"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-neutral-500">LAST NAME *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Adeleke"
                    value={mLast}
                    onChange={(e) => setMLast(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-neutral-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-neutral-500">EMAIL ADDRESS *</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. samuel@caclha.org"
                    value={mEmail}
                    onChange={(e) => setMEmail(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-neutral-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-neutral-500">PHONE NUMBER</label>
                  <PhoneInput
                    value={mPhone}
                    onChange={setMPhone}
                    placeholder="802 345 6789"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="text-[9px] font-bold text-neutral-500">MEMBER ID (AUTO-GENERATED)</label>
                    <button
                      type="button"
                      onClick={() => setMMemberId(generateRandomMemberId())}
                      className="text-[9px] font-bold text-red-400 hover:text-red-300 flex items-center space-x-1"
                      title="Generate new random Member ID"
                    >
                      <RefreshCw className="w-2.5 h-2.5" />
                      <span>Regenerate</span>
                    </button>
                  </div>
                  <input
                    type="text"
                    placeholder="e.g. CACLHA-2026-X8F92"
                    value={mMemberId}
                    onChange={(e) => setMMemberId(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-neutral-800 font-mono font-bold text-red-400"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-neutral-500">CONGREGATION CATEGORY</label>
                  <select
                    value={mCategory}
                    onChange={(e) => setMCategory(e.target.value as any)}
                    className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-neutral-800"
                  >
                    <option value="member">Regular Member</option>
                    <option value="first-timer">First Timer</option>
                    <option value="visitor">Visitor</option>
                    <option value="worker">Church Worker</option>
                    <option value="minister">Minister</option>
                    <option value="pastor">Pastor</option>
                    <option value="elder">Elder</option>
                    <option value="deacon">Deacon</option>
                    <option value="executive">Executive</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-neutral-500">CELL / SMALL GROUP</label>
<<<<<<< HEAD
                  <select
                    value={mGroup}
                    onChange={(e) => setMGroup(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-neutral-800"
                  >
                    <option value="">Select Cell Group...</option>
                    {branchCells.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                    {mGroup && !branchCells.some((c) => c.name === mGroup) && (
                      <option value={mGroup}>{mGroup}</option>
                    )}
                  </select>
=======
                  <input
                    type="text"
                    placeholder="e.g. Youth Fire, Men of Honor"
                    value={mGroup}
                    onChange={(e) => setMGroup(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-neutral-800"
                  />
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                </div>
              </div>
            </div>

            {/* Collapsible Extended Profile Details */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowExtendedFields(!showExtendedFields)}
                className="w-full py-2.5 px-4 bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 rounded-xl text-xs font-bold text-neutral-300 flex items-center justify-between transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>{showExtendedFields ? 'Hide Extended Profile Details' : 'Show Extended Profile Details (Address, DOB, Occupation...)'}</span>
                </div>
                {showExtendedFields ? <ChevronUp className="w-4 h-4 text-neutral-500" /> : <ChevronDown className="w-4 h-4 text-neutral-500" />}
              </button>

              {showExtendedFields && (
                <div className="p-4 mt-3 bg-neutral-950/60 rounded-2xl border border-neutral-800/80 space-y-4 animate-in fade-in">
                  <h5 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest border-b border-neutral-800 pb-1.5">
                    2. Extended Profile Information
                  </h5>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-neutral-500">GENDER</label>
                      <select
                        value={mGender}
                        onChange={(e) => setMGender(e.target.value as any)}
                        className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-neutral-800"
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-neutral-500">DATE OF BIRTH</label>
                      <input
                        type="date"
                        value={mDob}
                        onChange={(e) => setMDob(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-neutral-800"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-neutral-500">MARITAL STATUS</label>
                      <select
                        value={mMaritalStatus}
                        onChange={(e) => setMMaritalStatus(e.target.value as any)}
                        className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-neutral-800"
                      >
                        <option value="single">Single</option>
                        <option value="married">Married</option>
                        <option value="widowed">Widowed</option>
                        <option value="divorced">Divorced</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-neutral-500">OCCUPATION / PROFESSION</label>
                      <input
                        type="text"
                        placeholder="e.g. Chartered Accountant, Teacher"
                        value={mOccupation}
                        onChange={(e) => setMOccupation(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-neutral-800"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-neutral-500">STATE OF ORIGIN</label>
                      <input
                        type="text"
                        placeholder="e.g. Lagos State"
                        value={mState}
                        onChange={(e) => setMState(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-neutral-800"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-neutral-500">BAPTISM STATUS</label>
                      <select
                        value={mBaptismStatus}
                        onChange={(e) => setMBaptismStatus(e.target.value as any)}
                        className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-neutral-800"
                      >
                        <option value="baptized">Water Baptized</option>
                        <option value="unbaptized">Unbaptized</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-neutral-500">DEPARTMENT</label>
                      <input
                        type="text"
                        list="church-departments-list"
                        placeholder="Select or enter department..."
                        value={mDepartment}
                        onChange={(e) => setMDepartment(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-neutral-800"
                      />
                      <datalist id="church-departments-list">
                        <option value="Asset Management" />
                        <option value="Children" />
                        <option value="Choir" />
                        <option value="Drama" />
                        <option value="Evangelism" />
                        <option value="Home Cell" />
                        <option value="Multimedia" />
                        <option value="Prayer" />
                        <option value="Sanctuary Keeping" />
                        <option value="Sunday School" />
                        <option value="Teenagers" />
                        <option value="Ushering" />
                        <option value="Workers' Development" />
                      </datalist>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-neutral-500">MEMBERSHIP STATUS</label>
                      <select
                        value={mStatus}
                        onChange={(e) => setMStatus(e.target.value as any)}
                        className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-neutral-800"
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="suspended">Suspended</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-neutral-500">RESIDENTIAL ADDRESS</label>
                    <input
                      type="text"
                      placeholder="e.g. Plot 12, Praise Avenue, Ikeja, Lagos"
                      value={mAddress}
                      onChange={(e) => setMAddress(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-900 text-neutral-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-neutral-800"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Form Actions */}
            <div className="flex justify-end space-x-3 pt-4 border-t border-neutral-900">
              <button
                type="button"
                onClick={resetMemberForm}
                disabled={isFormSubmitting}
                className="px-4 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-neutral-400 hover:text-white text-xs font-bold transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isFormSubmitting}
                className="px-6 py-2.5 rounded-xl text-white text-xs font-bold shadow-lg transition-transform active:scale-95 disabled:opacity-60 flex items-center space-x-2"
                style={{ backgroundColor: activeColor }}
              >
                {isFormSubmitting && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                <span>{selectedMemberForEdit ? 'Save Changes' : 'Register Member'}</span>
              </button>
            </div>
          </form>
<<<<<<< HEAD
      </Modal>
=======
        </div>
      )}
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

      {/* Members Directory Table Panel */}
      <div className="glass-panel rounded-2xl border border-neutral-900/60 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-neutral-950/80 border-b border-neutral-900 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                <th className="p-4">Member / Name</th>
                <th className="p-4">Contact Info</th>
                <th className="p-4">Role / Category</th>
                <th className="p-4">Department / Unit</th>
                <th className="p-4">Cell Group</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-900">
              {filteredMembers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-neutral-500 text-xs">
                    No members match the selected filter criteria.
                  </td>
                </tr>
              ) : (
                filteredMembers.map((m) => (
                  <tr key={m.id} className="hover:bg-neutral-900/30 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <div
                          className="w-9 h-9 rounded-xl border flex items-center justify-center font-bold text-xs shrink-0"
                          style={{
                            backgroundColor: `${activeColor}15`,
                            borderColor: `${activeColor}30`,
                            color: activeColor,
                          }}
                        >
                          {(m.firstName?.[0] || 'M')}{(m.lastName?.[0] || 'R')}
                        </div>
                        <div>
                          <p className="font-bold text-white">
                            {m.firstName} {m.middleName ? `${m.middleName} ` : ''}{m.lastName}
                          </p>
                          <p className="text-[10px] text-neutral-500 font-mono">
                            {m.memberId || `CACLHA-${m.id.substring(0, 8).toUpperCase()}`}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-1">
                        <p className="text-neutral-300">
                          {m.email ? (
                            <a
                              href={`mailto:${m.email}`}
                              className="hover:text-red-400 transition-colors"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {m.email}
                            </a>
                          ) : (
                            '-'
                          )}
                        </p>
                        <div>
                          <PhoneDisplay phone={m.phone} className="text-[11px]" />
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded-md text-[9px] font-bold uppercase bg-neutral-950 border border-neutral-800 text-neutral-300">
                        {m.category}
                      </span>
                    </td>
                    <td className="p-4 text-neutral-400">
                      {m.department || (m.serviceUnit ? `${m.serviceUnit}` : '-')}
                    </td>
                    <td className="p-4 text-neutral-400">{m.smallGroup || '-'}</td>
                    <td className="p-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${
                          m.status === 'active'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : m.status === 'suspended'
                            ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                            : 'bg-neutral-800 text-neutral-400 border border-neutral-700'
                        }`}
                      >
                        {m.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="inline-flex items-center space-x-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedMemberForView(m)}
                          title="View Profile Details"
                          className="p-1.5 rounded-lg bg-neutral-950 border border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-white transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleCopyProfileLink(m)}
                          title="Copy Dynamic Profile Completion Link"
                          className="p-1.5 rounded-lg bg-neutral-950 border border-neutral-800 hover:border-sky-700/60 text-sky-400 hover:text-sky-300 transition-colors"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => openEditMember(m)}
                          title="Edit Profile"
                          className="p-1.5 rounded-lg bg-neutral-950 border border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-white transition-colors"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleToggleStatus(m)}
                          title={m.status === 'suspended' ? 'Reactivate Membership' : 'Suspend Membership'}
                          className={`p-1.5 rounded-lg bg-neutral-950 border border-neutral-800 hover:border-neutral-700 transition-colors ${
                            m.status === 'suspended'
                              ? 'text-emerald-400 hover:text-emerald-300'
                              : 'text-amber-400 hover:text-amber-300'
                          }`}
                        >
                          {m.status === 'suspended' ? (
                            <Unlock className="w-3.5 h-3.5" />
                          ) : (
                            <Lock className="w-3.5 h-3.5" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => setMemberToDelete(m)}
                          title="Delete Member"
                          className="p-1.5 rounded-lg bg-neutral-950 border border-neutral-800 hover:border-rose-900/60 text-neutral-500 hover:text-rose-400 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* VIEW PROFILE MODAL */}
      {selectedMemberForView && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
            <div className="p-4 border-b border-neutral-800 flex justify-between items-center bg-neutral-950">
              <span className="text-xs font-bold text-white uppercase tracking-wider">Member Details Card</span>
              <button
                type="button"
                onClick={() => setSelectedMemberForView(null)}
                className="text-neutral-500 hover:text-white text-xs font-bold uppercase"
              >
                Close
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              {/* Hero card */}
              <div className="flex items-center space-x-4 bg-neutral-950/50 p-4 rounded-xl border border-neutral-800">
                <div
                  className="w-14 h-14 rounded-2xl border flex items-center justify-center font-bold text-lg text-white"
                  style={{
                    backgroundColor: `${activeColor}20`,
                    borderColor: `${activeColor}40`,
                    color: activeColor,
                  }}
                >
                  {(selectedMemberForView.firstName?.[0] || 'M')}{(selectedMemberForView.lastName?.[0] || 'R')}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    {selectedMemberForView.firstName} {selectedMemberForView.middleName ? `${selectedMemberForView.middleName} ` : ''}{selectedMemberForView.lastName}
                  </h3>
                  <p className="text-xs text-neutral-400 font-mono">{selectedMemberForView.memberId}</p>
                  <div className="flex items-center space-x-2 mt-1.5">
                    <span className="px-2 py-0.5 rounded text-[8px] font-bold uppercase bg-neutral-950 border border-neutral-800 text-neutral-400">
                      {selectedMemberForView.category}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${
                        selectedMemberForView.status === 'active'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : selectedMemberForView.status === 'suspended'
                          ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                          : 'bg-neutral-800 text-neutral-400 border border-neutral-700'
                      }`}
                    >
                      {selectedMemberForView.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyProfileLink(selectedMemberForView)}
                      className="px-2.5 py-1 rounded-lg bg-sky-950/60 border border-sky-500/30 hover:bg-sky-900/50 text-sky-300 text-[10px] font-bold transition-all flex items-center space-x-1 ml-auto cursor-pointer"
                    >
                      <Share2 className="w-3 h-3" />
                      <span>Copy Profile Link</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Grid data */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3 bg-neutral-950/40 rounded-xl border border-neutral-800 space-y-1">
                  <span className="text-[9px] font-bold text-neutral-500 uppercase">Email</span>
                  <p className="text-neutral-200">{selectedMemberForView.email || '-'}</p>
                </div>
                <div className="p-3 bg-neutral-950/40 rounded-xl border border-neutral-800 space-y-1">
                  <span className="text-[9px] font-bold text-neutral-500 uppercase">Phone</span>
                  <div>
                    <PhoneDisplay phone={selectedMemberForView.phone} fallbackText="-" />
                  </div>
                </div>
                <div className="p-3 bg-neutral-950/40 rounded-xl border border-neutral-800 space-y-1">
                  <span className="text-[9px] font-bold text-neutral-500 uppercase">Gender</span>
                  <p className="text-neutral-200 capitalize">{selectedMemberForView.gender || '-'}</p>
                </div>
                <div className="p-3 bg-neutral-950/40 rounded-xl border border-neutral-800 space-y-1">
                  <span className="text-[9px] font-bold text-neutral-500 uppercase">Marital Status</span>
                  <p className="text-neutral-200 capitalize">{selectedMemberForView.maritalStatus || '-'}</p>
                </div>
                <div className="p-3 bg-neutral-950/40 rounded-xl border border-neutral-800 space-y-1">
                  <span className="text-[9px] font-bold text-neutral-500 uppercase">Department</span>
                  <p className="text-neutral-200">{selectedMemberForView.department || '-'}</p>
                </div>
                <div className="p-3 bg-neutral-950/40 rounded-xl border border-neutral-800 space-y-1">
                  <span className="text-[9px] font-bold text-neutral-500 uppercase">Cell Group</span>
                  <p className="text-neutral-200">{selectedMemberForView.smallGroup || '-'}</p>
                </div>
                <div className="p-3 bg-neutral-950/40 rounded-xl border border-neutral-800 space-y-1 sm:col-span-2">
                  <span className="text-[9px] font-bold text-neutral-500 uppercase">Residential Address</span>
                  <p className="text-neutral-200">{selectedMemberForView.address || '-'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {memberToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl">
            <div className="p-4 border-b border-neutral-800 flex justify-between items-center bg-neutral-950">
              <span className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center">
                <Trash2 className="w-3.5 h-3.5 mr-1.5" />
                Confirm Deletion
              </span>
              <button
                type="button"
                onClick={() => setMemberToDelete(null)}
                className="text-neutral-500 hover:text-white text-xs font-bold uppercase"
              >
                Close
              </button>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs text-neutral-300 leading-relaxed">
                Are you sure you want to remove <strong className="text-white">{memberToDelete.firstName} {memberToDelete.lastName}</strong> from the active branch congregation database?
              </p>
              <p className="text-[10px] text-neutral-500">
                This will soft-delete the user and decrement the branch active member count.
              </p>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setMemberToDelete(null)}
                  disabled={deleteMemberMutation.isPending}
                  className="px-4 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-neutral-400 hover:text-white text-xs font-bold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={deleteMemberMutation.isPending}
                  onClick={handleDeleteMember}
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-lg transition-transform active:scale-95 disabled:opacity-50 flex items-center space-x-1.5"
                >
                  {deleteMemberMutation.isPending && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                  <span>Delete Member</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
