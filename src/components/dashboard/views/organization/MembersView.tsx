import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useAppSelector, useAppDispatch } from '../../../../lib/hooks';
import {
  addMember,
  editMember,
  transferMember,
  suspendMember,
  setMembers
} from '../../../../lib/features/cms/cmsSlice';
import { RootState } from '../../../../lib/store';
import { Tenant, UserSession, MemberRecord } from '../../../../types';
import {
  Plus, Search, Edit2, ArrowLeftRight, Eye, Lock, Unlock, RefreshCw
} from 'lucide-react';

interface MembersViewProps {
  session: UserSession;
  tenant: Tenant;
}

export default function MembersView({ session, tenant }: MembersViewProps) {
  const dispatch = useAppDispatch();
  const { tenants, members } = useAppSelector((state: RootState) => state.cms);
  const activeColor = tenant.primaryColor;
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4002';

  // Fetch Real Members from Backend
  const { data: backendMembers, isLoading: isMembersLoading, refetch: refetchMembers } = useQuery<MemberRecord[]>({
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

  const displayMembersList = backendMembers && backendMembers.length > 0 ? backendMembers : members;
  const branchMembers = displayMembersList.filter(m => m.tenantId === tenant.id || !m.tenantId);

  // States for Member Management
  const [selectedMemberForView, setSelectedMemberForView] = useState<MemberRecord | null>(null);
  const [selectedMemberForEdit, setSelectedMemberForEdit] = useState<MemberRecord | null>(null);
  const [selectedMemberForTransfer, setSelectedMemberForTransfer] = useState<MemberRecord | null>(null);
  const [targetTransferTenantId, setTargetTransferTenantId] = useState('');

  const [showMemberForm, setShowMemberForm] = useState(false);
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
    setSelectedMemberForEdit(null);
  };

  const openEditMember = (m: MemberRecord) => {
    setSelectedMemberForEdit(m);
    setMMemberId(m.memberId);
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
    setMPhone(m.phone);
    setMStatus(m.status);
    setMCategory(m.category);
    setMBaptismStatus(m.baptismStatus || 'baptized');
    setMIsWorker(!!m.isWorker);
    setMDepartment(m.department || '');
    setMServiceUnit(m.serviceUnit || '');
    setMGroup(m.smallGroup || 'Youth Fire');
    setShowMemberForm(true);
  };

  const handleSaveMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mFirst || !mLast || !mEmail || !mPhone || !mMemberId) return;

    const memberData = {
      tenantId: tenant.id,
      memberId: mMemberId,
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
      phone: mPhone,
      status: mStatus,
      baptismStatus: mBaptismStatus || undefined,
      isWorker: mIsWorker,
      department: mDepartment || undefined,
      serviceUnit: mServiceUnit || undefined,
      smallGroup: mGroup || undefined,
      category: mCategory
    };

    if (selectedMemberForEdit) {
      dispatch(editMember({
        ...selectedMemberForEdit,
        ...memberData
      }));
    } else {
      dispatch(addMember(memberData));
    }

    resetMemberForm();
  };

  const handleTransfer = () => {
    if (selectedMemberForTransfer && targetTransferTenantId) {
      dispatch(transferMember({
        memberId: selectedMemberForTransfer.id,
        targetTenantId: targetTransferTenantId
      }));
      setSelectedMemberForTransfer(null);
      setTargetTransferTenantId('');
    }
  };

  const filteredMembers = branchMembers.filter(m => {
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

  return (
    <div className="space-y-6 text-neutral-200">
      {/* Header block with search & filter controls */}
      <div className="bg-neutral-900 p-6 rounded-xl border border-neutral-800 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h3 className="text-sm font-bold text-white mb-1">Local Assembly Congregation Roster</h3>
          <p className="text-xs text-neutral-400">Search, classify, and manage members, cell groups, and branch transfers.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-neutral-500" />
            <input
              type="text"
              placeholder="Search by ID, Name, Email..."
              value={memberSearch}
              onChange={(e) => setMemberSearch(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 text-xs rounded-lg pl-9 pr-4 py-2 focus:outline-none focus:border-neutral-700 text-neutral-200"
            />
          </div>

          {/* Status filter selection */}
          <div className="flex items-center space-x-1 p-1 bg-neutral-950 rounded-lg border border-neutral-800">
            {['all', 'active', 'inactive', 'suspended'].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setMemberFilter(f as any)}
                className={`px-2 py-1 text-[9px] font-bold rounded uppercase transition-all ${memberFilter === f
                    ? 'bg-neutral-900 text-white shadow-sm'
                    : 'text-neutral-500 hover:text-neutral-300'
                  }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Category filter dropdown */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-neutral-950 border border-neutral-800 text-neutral-300 text-[10px] rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-neutral-700"
          >
            <option value="all">All Categories</option>
            <option value="visitor">Visitor</option>
            <option value="first-timer">First Timer</option>
            <option value="member">Member</option>
            <option value="worker">Worker</option>
            <option value="minister">Minister</option>
            <option value="pastor">Pastor</option>
            <option value="elder">Elder</option>
            <option value="deacon">Deacon</option>
            <option value="executive">Executive</option>
          </select>

          <button
            type="button"
            onClick={() => refetchMembers()}
            disabled={isMembersLoading}
            className="flex items-center space-x-1 px-2.5 py-2 text-xs font-bold text-neutral-400 hover:text-white bg-neutral-900 border border-neutral-800 rounded-lg transition-all"
            title="Sync Live Data from Backend"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isMembersLoading ? 'animate-spin text-red-400' : ''}`} />
            <span className="hidden sm:inline">Sync</span>
          </button>

          <button
            type="button"
            onClick={() => {
              resetMemberForm();
              setShowMemberForm(true);
            }}
            className="flex items-center space-x-1.5 px-3 py-2 text-xs font-bold text-white rounded-lg shadow transition-colors"
            style={{ backgroundColor: activeColor }}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Register Member</span>
          </button>
        </div>
      </div>

      {/* Add / Edit Member form block */}
      {showMemberForm && (
        <div className="bg-neutral-900 p-6 rounded-xl border border-neutral-800 transition-all">
          <h4 className="text-xs font-bold text-white mb-4 uppercase tracking-wider flex items-center">
            {selectedMemberForEdit ? (
              <>
                <Edit2 className="w-4 h-4 mr-1.5" style={{ color: activeColor }} />
                Update Member Profile: {selectedMemberForEdit.firstName} {selectedMemberForEdit.lastName}
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 mr-1.5" style={{ color: activeColor }} />
                Register Assembly Member
              </>
            )}
          </h4>
          <form onSubmit={handleSaveMember} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Column 1: Personal Information */}
              <div className="space-y-4">
                <h5 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest border-b border-neutral-800 pb-1.5">
                  1. Personal Information
                </h5>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-neutral-500">FIRST NAME *</label>
                    <input
                      type="text"
                      required
                      placeholder="First Name"
                      value={mFirst}
                      onChange={(e) => setMFirst(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-neutral-500">MIDDLE NAME</label>
                    <input
                      type="text"
                      placeholder="Middle Name"
                      value={mMiddle}
                      onChange={(e) => setMMiddle(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-neutral-500">LAST NAME *</label>
                    <input
                      type="text"
                      required
                      placeholder="Last Name"
                      value={mLast}
                      onChange={(e) => setMLast(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-neutral-500">EMAIL ADDRESS *</label>
                    <input
                      type="email"
                      required
                      placeholder="email@example.com"
                      value={mEmail}
                      onChange={(e) => setMEmail(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-neutral-500">PHONE NUMBER *</label>
                    <input
                      type="text"
                      required
                      placeholder="+234 803 000 0000"
                      value={mPhone}
                      onChange={(e) => setMPhone(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-neutral-500">GENDER</label>
                    <select
                      value={mGender}
                      onChange={(e) => setMGender(e.target.value as any)}
                      className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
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
                      className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-neutral-500">MARITAL STATUS</label>
                    <select
                      value={mMaritalStatus}
                      onChange={(e) => setMMaritalStatus(e.target.value as any)}
                      className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                    >
                      <option value="single">Single</option>
                      <option value="married">Married</option>
                      <option value="widowed">Widowed</option>
                      <option value="divorced">Divorced</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-neutral-500">OCCUPATION</label>
                    <input
                      type="text"
                      placeholder="e.g. Engineer"
                      value={mOccupation}
                      onChange={(e) => setMOccupation(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-neutral-500">NATIONALITY</label>
                    <input
                      type="text"
                      value={mNationality}
                      onChange={(e) => setMNationality(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-neutral-500">STATE OF ORIGIN</label>
                    <input
                      type="text"
                      placeholder="e.g. Lagos State"
                      value={mState}
                      onChange={(e) => setMState(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-neutral-500">RESIDENTIAL ADDRESS</label>
                  <input
                    type="text"
                    placeholder="Residential Address"
                    value={mAddress}
                    onChange={(e) => setMAddress(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-neutral-500">PROFILE PICTURE URL</label>
                  <input
                    type="text"
                    placeholder="https://images.unsplash.com/photo-..."
                    value={mAvatarUrl}
                    onChange={(e) => setMAvatarUrl(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                  />
                </div>
              </div>

              {/* Column 2: Church Information */}
              <div className="space-y-4">
                <h5 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest border-b border-neutral-800 pb-1.5">
                  2. Church Information
                </h5>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-neutral-500">MEMBERSHIP ID *</label>
                    <input
                      type="text"
                      required
                      placeholder="CAC-M-001"
                      value={mMemberId}
                      onChange={(e) => setMMemberId(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-neutral-500">MEMBERSHIP CATEGORY *</label>
                    <select
                      value={mCategory}
                      onChange={(e) => setMCategory(e.target.value as any)}
                      className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                    >
                      <option value="visitor">Visitor</option>
                      <option value="first-timer">First Timer</option>
                      <option value="member">Member</option>
                      <option value="worker">Worker</option>
                      <option value="minister">Minister</option>
                      <option value="pastor">Pastor</option>
                      <option value="elder">Elder</option>
                      <option value="deacon">Deacon</option>
                      <option value="executive">Executive</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-neutral-500">MEMBERSHIP STATUS</label>
                    <select
                      value={mStatus}
                      onChange={(e) => setMStatus(e.target.value as any)}
                      className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="suspended">Suspended</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-neutral-500">BAPTISM STATUS</label>
                    <select
                      value={mBaptismStatus}
                      onChange={(e) => setMBaptismStatus(e.target.value as any)}
                      className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                    >
                      <option value="baptized">Water Baptized</option>
                      <option value="unbaptized">Unbaptized</option>
                    </select>
                  </div>
                </div>

                <div className="p-3 bg-neutral-950 border border-neutral-800 rounded-lg space-y-3">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="isWorkerCheckbox"
                      checked={mIsWorker}
                      onChange={(e) => setMIsWorker(e.target.checked)}
                      className="rounded border-neutral-850 bg-neutral-900 text-neutral-200 focus:ring-0"
                    />
                    <label htmlFor="isWorkerCheckbox" className="text-[10px] font-bold text-neutral-300 select-none">
                      DESIGNATED CHURCH WORKER
                    </label>
                  </div>
                  <p className="text-[9px] text-neutral-500">
                    Checking this lists this member under the department and service unit allocations below.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-neutral-500">DEPARTMENT</label>
                    <input
                      type="text"
                      placeholder="e.g. Media"
                      value={mDepartment}
                      onChange={(e) => setMDepartment(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-neutral-500">SERVICE UNIT</label>
                    <input
                      type="text"
                      placeholder="e.g. Audio Tech"
                      value={mServiceUnit}
                      onChange={(e) => setMServiceUnit(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-neutral-500">CELL GROUP / HOUSE CELL</label>
                    <input
                      type="text"
                      placeholder="e.g. Youth Fire"
                      value={mGroup}
                      onChange={(e) => setMGroup(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-700"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-4 border-t border-neutral-800">
              <button
                type="button"
                onClick={resetMemberForm}
                className="px-4 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-400 hover:text-white text-xs font-bold transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg text-white text-xs font-bold shadow transition-colors"
                style={{ backgroundColor: activeColor }}
              >
                {selectedMemberForEdit ? 'Save Changes' : 'Register Member'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Members Table */}
      <div className="bg-neutral-900 rounded-xl border border-neutral-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-neutral-950 border-b border-neutral-800 text-[10px] font-bold text-neutral-400 uppercase">
                <th className="p-4">Member ID</th>
                <th className="p-4">Photo</th>
                <th className="p-4">Name</th>
                <th className="p-4">Category</th>
                <th className="p-4">Contact Info</th>
                <th className="p-4">Small Group</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
              {filteredMembers.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-neutral-500 font-medium">
                    No congregation records matching search filters.
                  </td>
                </tr>
              ) : (
                filteredMembers.map((m) => (
                  <tr key={m.id} className="hover:bg-neutral-950 transition-colors">
                    <td className="p-4 font-mono text-[10px] text-neutral-400 font-bold">{m.memberId}</td>
                    <td className="p-4">
                      {m.avatarUrl ? (
                        <img
                          src={m.avatarUrl}
                          alt={`${m.firstName} avatar`}
                          className="w-7 h-7 rounded-lg object-cover border border-neutral-800"
                        />
                      ) : (
                        <div className="w-7 h-7 rounded-lg bg-neutral-950 border border-neutral-800 flex items-center justify-center font-bold text-neutral-400 text-[10px]">
                          {m.firstName[0]}{m.lastName[0]}
                        </div>
                      )}
                    </td>
                    <td className="p-4 font-bold text-white">
                      {m.firstName} {m.middleName ? `${m.middleName} ` : ''}{m.lastName}
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-neutral-950 text-neutral-400 border border-neutral-800">
                        {m.category}
                      </span>
                    </td>
                    <td className="p-4 space-y-0.5">
                      <p className="text-neutral-300 font-medium">
                        {m.email ? <a href={`mailto:${m.email}`} className="hover:text-emerald-400 transition-colors" onClick={(e) => e.stopPropagation()}>{m.email}</a> : ''}
                      </p>
                      <p className="text-neutral-500 text-[10px]">
                        {m.phone ? <a href={`tel:${m.phone}`} className="hover:text-emerald-400 transition-colors" onClick={(e) => e.stopPropagation()}>{m.phone}</a> : ''}
                      </p>
                    </td>
                    <td className="p-4 text-neutral-400">{m.smallGroup || '-'}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${m.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                          m.status === 'suspended' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                            'bg-neutral-800 text-neutral-400 border border-neutral-700'
                        }`}>
                        {m.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="inline-flex items-center space-x-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedMemberForView(m)}
                          title="View Profile History"
                          className="p-1.5 rounded bg-neutral-950 border border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-white transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => openEditMember(m)}
                          title="Edit Profile"
                          className="p-1.5 rounded bg-neutral-950 border border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-white transition-colors"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>


                        <button
                          type="button"
                          onClick={() => dispatch(suspendMember({ memberId: m.id }))}
                          title={m.status === 'suspended' ? 'Reactivate Membership' : 'Suspend Membership'}
                          className={`p-1.5 rounded bg-neutral-950 border border-neutral-800 hover:border-neutral-700 transition-colors ${m.status === 'suspended' ? 'text-emerald-400 hover:text-emerald-300' : 'text-rose-400 hover:text-rose-300'
                            }`}
                        >
                          {m.status === 'suspended' ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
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
          <div className="w-full max-w-2xl bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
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
                {selectedMemberForView.avatarUrl ? (
                  <img
                    src={selectedMemberForView.avatarUrl}
                    alt={`${selectedMemberForView.firstName} avatar`}
                    className="w-16 h-16 rounded-xl object-cover border border-neutral-800 shadow"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-center font-bold text-neutral-400 text-lg">
                    {selectedMemberForView.firstName[0]}{selectedMemberForView.lastName[0]}
                  </div>
                )}
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-white">
                    {selectedMemberForView.firstName} {selectedMemberForView.middleName ? `${selectedMemberForView.middleName} ` : ''}{selectedMemberForView.lastName}
                  </h4>
                  <p className="text-[10px] text-neutral-500 font-mono font-bold tracking-wider">ID: {selectedMemberForView.memberId}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="px-1.5 py-0.5 rounded text-[8px] font-bold uppercase bg-neutral-950 border border-neutral-800 text-neutral-400">
                      {selectedMemberForView.category}
                    </span>
                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${selectedMemberForView.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                        selectedMemberForView.status === 'suspended' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                          'bg-neutral-800 text-neutral-400 border border-neutral-700'
                      }`}>
                      {selectedMemberForView.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Personal details grid */}
                <div className="space-y-3">
                  <h5 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest border-b border-neutral-800 pb-1">
                    Personal Info
                  </h5>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                    <div>
                      <p className="text-neutral-500 text-[9px] font-bold uppercase">Gender</p>
                      <p className="text-white font-medium capitalize">{selectedMemberForView.gender || '-'}</p>
                    </div>
                    <div>
                      <p className="text-neutral-500 text-[9px] font-bold uppercase">Date of Birth</p>
                      <p className="text-white font-medium">{selectedMemberForView.dob || '-'}</p>
                    </div>
                    <div>
                      <p className="text-neutral-500 text-[9px] font-bold uppercase">Marital Status</p>
                      <p className="text-white font-medium capitalize">{selectedMemberForView.maritalStatus || '-'}</p>
                    </div>
                    <div>
                      <p className="text-neutral-500 text-[9px] font-bold uppercase">Occupation</p>
                      <p className="text-white font-medium">{selectedMemberForView.occupation || '-'}</p>
                    </div>
                    <div>
                      <p className="text-neutral-500 text-[9px] font-bold uppercase">Nationality</p>
                      <p className="text-white font-medium">{selectedMemberForView.nationality || '-'}</p>
                    </div>
                    <div>
                      <p className="text-neutral-500 text-[9px] font-bold uppercase">State of Origin</p>
                      <p className="text-white font-medium">{selectedMemberForView.state || '-'}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-neutral-500 text-[9px] font-bold uppercase">Residential Address</p>
                      <p className="text-white font-medium leading-relaxed">{selectedMemberForView.address || '-'}</p>
                    </div>
                  </div>
                </div>

                {/* Church details grid */}
                <div className="space-y-3">
                  <h5 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest border-b border-neutral-800 pb-1">
                    Church Info
                  </h5>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                    <div>
                      <p className="text-neutral-500 text-[9px] font-bold uppercase">Baptism Status</p>
                      <p className="text-white font-medium capitalize">{selectedMemberForView.baptismStatus || '-'}</p>
                    </div>
                    <div>
                      <p className="text-neutral-500 text-[9px] font-bold uppercase">Worker Status</p>
                      <p className="text-white font-medium">{selectedMemberForView.isWorker ? 'Yes' : 'No'}</p>
                    </div>
                    <div>
                      <p className="text-neutral-500 text-[9px] font-bold uppercase">Department</p>
                      <p className="text-white font-medium">{selectedMemberForView.department || '-'}</p>
                    </div>
                    <div>
                      <p className="text-neutral-500 text-[9px] font-bold uppercase">Service Unit</p>
                      <p className="text-white font-medium">{selectedMemberForView.serviceUnit || '-'}</p>
                    </div>
                    <div>
                      <p className="text-neutral-500 text-[9px] font-bold uppercase">Cell Group</p>
                      <p className="text-white font-medium">{selectedMemberForView.smallGroup || '-'}</p>
                    </div>
                    <div>
                      <p className="text-neutral-500 text-[9px] font-bold uppercase">Date Joined</p>
                      <p className="text-white font-medium font-mono">{selectedMemberForView.joinedDate || '-'}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Membership History / Audit trail */}
              <div className="space-y-3">
                <h5 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest border-b border-neutral-800 pb-1">
                  Membership History Logs
                </h5>
                <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 space-y-2 max-h-40 overflow-y-auto">
                  {selectedMemberForView.history && selectedMemberForView.history.length > 0 ? (
                    selectedMemberForView.history.map((log, index) => (
                      <div key={index} className="text-[10px] text-neutral-400 flex items-start space-x-2 leading-relaxed">
                        <span className="text-neutral-600 font-bold font-mono">[{index + 1}]</span>
                        <span>{log}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-[10px] text-neutral-500 italic text-center py-2">
                      No history transitions logged for this member profile.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TRANSFER MEMBER MODAL */}
      {selectedMemberForTransfer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow-2xl">
            <div className="p-4 border-b border-neutral-800 flex justify-between items-center bg-neutral-950">
              <span className="text-xs font-bold text-white uppercase tracking-wider">Transfer Member to Branch</span>
              <button
                type="button"
                onClick={() => {
                  setSelectedMemberForTransfer(null);
                  setTargetTransferTenantId('');
                }}
                className="text-neutral-500 hover:text-white text-xs font-bold uppercase"
              >
                Close
              </button>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs text-neutral-400 leading-relaxed">
                Select a target Christ Apostolic Church branch to transfer <strong className="text-white">{selectedMemberForTransfer.firstName} {selectedMemberForTransfer.lastName}</strong>.
                This will automatically decrement the congregation count at the current branch, update the target branch, and log the transition in the member history.
              </p>

              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-neutral-500 uppercase">Target Branch / Tenant</label>
                <select
                  value={targetTransferTenantId}
                  onChange={(e) => setTargetTransferTenantId(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700"
                >
                  <option value="">Select Branch...</option>
                  {tenants
                    .filter((t) => t.id !== tenant.id)
                    .map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} ({t.city})
                      </option>
                    ))}
                </select>
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedMemberForTransfer(null);
                    setTargetTransferTenantId('');
                  }}
                  className="px-4 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-400 hover:text-white text-xs font-bold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!targetTransferTenantId}
                  onClick={handleTransfer}
                  className="px-4 py-2 rounded-lg text-white text-xs font-bold shadow transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ backgroundColor: activeColor }}
                >
                  Initiate Transfer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
