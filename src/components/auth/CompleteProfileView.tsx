import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';
import PhoneInput from '../common/PhoneInput';
import {
  User, CheckCircle2, AlertCircle, Sparkles, RefreshCw,
  Building2, Calendar, MapPin, Briefcase, Mail, Phone,
  Shield, ArrowLeft, Heart, Layers, Church
} from 'lucide-react';

export default function CompleteProfileView() {
  const [searchParams] = useSearchParams();
  const memberIdQuery = searchParams.get('memberId') || searchParams.get('id') || '';
  const emailQuery = searchParams.get('email') || '';

  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4002';

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [error, setError] = useState('');
  const [memberDbId, setMemberDbId] = useState('');

  // Form Fields
  const [memberId, setMemberId] = useState('');
  const [firstName, setFirstName] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [dob, setDob] = useState('');
  const [maritalStatus, setMaritalStatus] = useState<'single' | 'married' | 'widowed' | 'divorced'>('single');
  const [occupation, setOccupation] = useState('');
  const [nationality, setNationality] = useState('Nigerian');
  const [state, setState] = useState('Lagos State');
  const [address, setAddress] = useState('');
  const [baptismStatus, setBaptismStatus] = useState<'baptized' | 'unbaptized'>('baptized');
  const [isWorker, setIsWorker] = useState(false);
  const [category, setCategory] = useState('member');
  const [department, setDepartment] = useState('');
  const [smallGroup, setSmallGroup] = useState('');
  const [tenantName, setTenantName] = useState('CACLHA Assembly');

  useEffect(() => {
    const fetchMemberDetails = async () => {
      if (!memberIdQuery && !emailQuery) {
        setIsLoading(false);
        return;
      }

      try {
        const lookupKey = memberIdQuery || emailQuery;
        const res = await axios.get(`${baseUrl}/v1/organization/members/${encodeURIComponent(lookupKey)}`);
        const data = res.data?.data;
        if (data) {
          setMemberDbId(data.id);
          setMemberId(data.memberId || '');
          setFirstName(data.firstName || '');
          setMiddleName(data.middleName || '');
          setLastName(data.lastName || '');
          setEmail(data.email || '');
          setPhone(data.phone || '');
          setGender(data.gender || 'male');
          setDob(data.dob || '');
          setMaritalStatus(data.maritalStatus || 'single');
          setOccupation(data.occupation || '');
          setNationality(data.nationality || 'Nigerian');
          setState(data.state || 'Lagos State');
          setAddress(data.address || '');
          setBaptismStatus(data.baptismStatus || 'baptized');
          setIsWorker(!!data.isWorker);
          setCategory(data.category || 'member');
          setDepartment(data.department || '');
          setSmallGroup(data.smallGroup || '');
        }
      } catch (err: any) {
        console.warn('Could not auto-fetch member profile details from backend:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMemberDetails();
  }, [memberIdQuery, emailQuery, baseUrl]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!firstName.trim() || !lastName.trim() || !email.trim()) {
      setError('Please fill in your required contact details (First Name, Last Name, and Email).');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        memberId: memberId || undefined,
        firstName: firstName.trim(),
        middleName: middleName.trim() || undefined,
        lastName: lastName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim() || undefined,
        gender,
        dob: dob || undefined,
        maritalStatus,
        occupation: occupation.trim() || undefined,
        nationality,
        state,
        address: address.trim() || undefined,
        baptismStatus,
        isWorker,
        category,
        department: department.trim() || undefined,
        smallGroup: smallGroup.trim() || undefined,
      };

      if (memberDbId) {
        await axios.put(`${baseUrl}/v1/organization/members/${memberDbId}`, payload);
      } else {
        await axios.post(`${baseUrl}/v1/organization/members`, payload);
      }

      setIsCompleted(true);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to submit profile updates. Please check your network connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-1 min-h-screen font-sans items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden bg-neutral-950 text-neutral-100">
      {/* Background Glows */}
      <div className="absolute inset-0 bg-gradient-to-tr from-neutral-950 via-neutral-900 to-red-950/80 pointer-events-none"></div>
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-red-600/20 rounded-full blur-[128px] pointer-events-none"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-red-900/30 rounded-full blur-[128px] pointer-events-none"></div>

      <div className="w-full max-w-3xl bg-neutral-900/80 backdrop-blur-2xl border border-red-500/20 rounded-3xl p-6 sm:p-10 shadow-2xl relative z-10 my-8">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center space-y-3 pb-6 border-b border-neutral-800">
          <img
            src="/images/caclha_logo.png"
            alt="CACLHA Logo"
            className="w-20 h-20 rounded-full object-cover shadow-lg border-2 border-red-500/40"
          />
          <div>
            <span className="font-extrabold text-[10px] tracking-widest text-red-400 uppercase block">
              CHRIST APOSTOLIC CHURCH • LIGHTHOUSE ASSEMBLY
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-white bg-gradient-to-r from-white via-neutral-100 to-neutral-300 bg-clip-text text-transparent mt-0.5">
              Member Account Profile Completion Portal
            </h1>
            <p className="text-xs text-neutral-400 mt-1">
              Please review and complete your member information for church records.
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="py-16 text-center space-y-3">
            <RefreshCw className="w-8 h-8 text-red-500 animate-spin mx-auto" />
            <p className="text-xs text-neutral-400 font-medium">Loading your profile record...</p>
          </div>
        ) : isCompleted ? (
          <div className="py-12 text-center space-y-6 animate-fadeIn">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto shadow-xl">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-white">Profile Submitted Successfully!</h2>
              <p className="text-xs text-neutral-400 max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-neutral-200">{firstName} {lastName}</strong>! Your updated member profile records have been saved to the CACLHA assembly directory database.
              </p>
            </div>
            <div className="pt-4">
              <Link
                to="/organization-login"
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to Portal Login</span>
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 pt-6">
            {error && (
              <div className="p-4 rounded-2xl bg-rose-950/80 border border-rose-500/40 text-rose-300 text-xs flex items-center space-x-3">
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Member ID & Category Banner */}
            {memberId && (
              <div className="p-4 bg-neutral-950/60 border border-neutral-800 rounded-2xl flex items-center justify-between text-xs">
                <span className="text-neutral-400 font-semibold">Assigned Member ID:</span>
                <span className="font-mono font-bold text-red-400 bg-red-950/40 px-3 py-1 rounded-lg border border-red-500/20">
                  {memberId}
                </span>
              </div>
            )}

            {/* Section 1: Personal Information */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-neutral-300 uppercase tracking-wider flex items-center border-b border-neutral-800 pb-2">
                <User className="w-4 h-4 mr-2 text-red-400" />
                1. Personal Information
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-neutral-400 uppercase">First Name *</label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="e.g. Samuel"
                    className="w-full bg-neutral-950 border border-neutral-800 text-white text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/60"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-neutral-400 uppercase">Middle Name</label>
                  <input
                    type="text"
                    value={middleName}
                    onChange={(e) => setMiddleName(e.target.value)}
                    placeholder="e.g. Oluwaseun"
                    className="w-full bg-neutral-950 border border-neutral-800 text-white text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/60"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-neutral-400 uppercase">Last Name *</label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="e.g. Adeleke"
                    className="w-full bg-neutral-950 border border-neutral-800 text-white text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/60"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-neutral-400 uppercase">Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as any)}
                    className="w-full bg-neutral-950 border border-neutral-800 text-white text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/60"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-neutral-400 uppercase">Date of Birth</label>
                  <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 text-white text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/60"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-neutral-400 uppercase">Marital Status</label>
                  <select
                    value={maritalStatus}
                    onChange={(e) => setMaritalStatus(e.target.value as any)}
                    className="w-full bg-neutral-950 border border-neutral-800 text-white text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/60"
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
                  <label className="text-[10px] font-bold text-neutral-400 uppercase">Occupation / Profession</label>
                  <input
                    type="text"
                    value={occupation}
                    onChange={(e) => setOccupation(e.target.value)}
                    placeholder="e.g. Engineer, Business Owner, Student"
                    className="w-full bg-neutral-950 border border-neutral-800 text-white text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/60"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-neutral-400 uppercase">State of Origin / Residence</label>
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="e.g. Lagos State"
                    className="w-full bg-neutral-950 border border-neutral-800 text-white text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/60"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Contact Details */}
            <div className="space-y-4 pt-2">
              <h3 className="text-xs font-bold text-neutral-300 uppercase tracking-wider flex items-center border-b border-neutral-800 pb-2">
                <Mail className="w-4 h-4 mr-2 text-red-400" />
                2. Contact & Address Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-neutral-400 uppercase">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. samuel@caclha.org"
                    className="w-full bg-neutral-950 border border-neutral-800 text-white text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/60"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-neutral-400 uppercase">Phone Number</label>
                  <PhoneInput
                    value={phone}
                    onChange={setPhone}
                    placeholder="802 345 6789"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-neutral-400 uppercase">Residential Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. Plot 12, Praise Avenue, Ikeja, Lagos"
                  className="w-full bg-neutral-950 border border-neutral-800 text-white text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/60"
                />
              </div>
            </div>

            {/* Section 3: Assembly & Spiritual Information */}
            <div className="space-y-4 pt-2">
              <h3 className="text-xs font-bold text-neutral-300 uppercase tracking-wider flex items-center border-b border-neutral-800 pb-2">
                <Church className="w-4 h-4 mr-2 text-red-400" />
                3. Assembly & Spiritual Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-neutral-400 uppercase">Baptism Status</label>
                  <select
                    value={baptismStatus}
                    onChange={(e) => setBaptismStatus(e.target.value as any)}
                    className="w-full bg-neutral-950 border border-neutral-800 text-white text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/60"
                  >
                    <option value="baptized">Water Baptized</option>
                    <option value="unbaptized">Unbaptized</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-neutral-400 uppercase">Department</label>
                  <input
                    type="text"
                    list="complete-profile-departments-list"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="Select or enter department..."
                    className="w-full bg-neutral-950 border border-neutral-800 text-white text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/60"
                  />
                  <datalist id="complete-profile-departments-list">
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
                  <label className="text-[10px] font-bold text-neutral-400 uppercase">Cell / House Fellowship</label>
                  <input
                    type="text"
                    value={smallGroup}
                    onChange={(e) => setSmallGroup(e.target.value)}
                    placeholder="e.g. Youth Fire"
                    className="w-full bg-neutral-950 border border-neutral-800 text-white text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-red-500/60"
                  />
                </div>
              </div>
            </div>

            {/* Submit CTA */}
            <div className="pt-4 border-t border-neutral-800 flex justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-extrabold text-xs shadow-xl transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Submitting Profile Updates...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Complete & Submit Profile</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
