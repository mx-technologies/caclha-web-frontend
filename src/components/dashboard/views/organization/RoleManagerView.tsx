<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAppSelector, useAppDispatch } from '../../../../lib/hooks';
import { 
  setPlatformUsers,
  setAuditLogs,
} from '../../../../lib/features/cms/cmsSlice';
import { RootState } from '../../../../lib/store';
import { Tenant, UserSession, PlatformUser } from '../../../../types';
import Modal from '../../../common/Modal';
=======
import React, { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../../../../lib/hooks';
import { 
  addPlatformUser, 
  updatePlatformUser, 
  deletePlatformUser 
} from '../../../../lib/features/cms/cmsSlice';
import { RootState } from '../../../../lib/store';
import { Tenant, UserSession, PlatformUser } from '../../../../types';
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
import { UserPlus, Edit2, Trash2 } from 'lucide-react';

interface RoleManagerViewProps {
  session: UserSession;
  tenant: Tenant;
}

export default function RoleManagerView({ session, tenant }: RoleManagerViewProps) {
  const dispatch = useAppDispatch();
  const { platformUsers, auditLogs } = useAppSelector((state: RootState) => state.cms);
  const activeColor = tenant.primaryColor;
<<<<<<< HEAD
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4002';
=======
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

  const branchPlatformUsers = platformUsers.filter(u => u.tenantId === tenant.id);
  const branchAuditLogs = auditLogs.filter(l => l.branchName === tenant.name || l.branchName === 'System Core');

  // Platform Users / Admin State
  const [showUserForm, setShowUserForm] = useState(false);
  const [uName, setUName] = useState('');
  const [uEmail, setUEmail] = useState('');
  const [uRole, setURole] = useState<PlatformUser['role']>('member');
  const [uPermissions, setUPermissions] = useState<string[]>([]);
  const [selectedUserForEdit, setSelectedUserForEdit] = useState<PlatformUser | null>(null);

<<<<<<< HEAD
  const fetchUsersAndLogs = async () => {
    try {
      const [usersRes, logsRes] = await Promise.all([
        axios.get(`${baseUrl}/v1/organization/users`, {
          params: { tenantId: tenant.id, tenantCode: tenant.code },
        }),
        axios.get(`${baseUrl}/v1/denomination/audit-logs`, {
          params: { limit: 30, branchName: tenant.name },
        }),
      ]);
      if (usersRes.data?.data) dispatch(setPlatformUsers(usersRes.data.data));
      if (logsRes.data?.data) dispatch(setAuditLogs(logsRes.data.data));
    } catch (err) {
      console.error('Failed to fetch platform users/logs:', err);
    }
  };

  useEffect(() => {
    fetchUsersAndLogs();
  }, [tenant.id, tenant.code, tenant.name]);

=======
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-neutral-900/40 p-6 rounded-2xl border border-neutral-900/60">
        <div>
          <h3 className="text-sm font-bold text-white">Administration & User Roles</h3>
          <p className="text-xs text-neutral-400">Configure administrative access, staff accounts, role assignments, and check local logs.</p>
        </div>
        <button
          onClick={() => {
<<<<<<< HEAD
            setShowUserForm(true);
=======
            setShowUserForm(!showUserForm);
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
            setUName('');
            setUEmail('');
            setURole('member');
            setUPermissions([]);
            setSelectedUserForEdit(null);
          }}
          className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-bold text-white shadow-lg transition-all"
          style={{ backgroundColor: activeColor }}
        >
          <UserPlus className="w-4 h-4" />
          <span>Assign Platform User</span>
        </button>
      </div>

<<<<<<< HEAD
      <Modal
        open={showUserForm}
        onClose={() => setShowUserForm(false)}
        title={selectedUserForEdit ? 'Edit Platform Permissions' : 'New Platform User Assignment'}
        description="Configure role and scoped system privileges for this branch user."
      >
        <div className="space-y-4">
=======
      {showUserForm && (
        <div className="glass-panel p-6 rounded-2xl border border-neutral-900 space-y-4">
          <h4 className="text-xs font-bold text-white uppercase">
            {selectedUserForEdit ? 'Edit Platform Permissions' : 'New Platform User Assignment'}
          </h4>
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-neutral-500 uppercase">User Name</label>
              <input
                type="text"
                placeholder="Full Name"
                value={uName}
                onChange={(e) => setUName(e.target.value)}
                disabled={!!selectedUserForEdit}
                className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700 disabled:opacity-50"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-neutral-500 uppercase">User Email</label>
              <input
                type="email"
                placeholder="email@domain.com"
                value={uEmail}
                onChange={(e) => setUEmail(e.target.value)}
                disabled={!!selectedUserForEdit}
                className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700 disabled:opacity-50"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-neutral-500 uppercase">Assigned Role</label>
              <select
                value={uRole}
                onChange={(e) => setURole(e.target.value as any)}
                className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5 focus:outline-none focus:border-neutral-700"
              >
                <option value="organization_admin">Organization Administrator</option>
                <option value="pastor">Pastor</option>
                <option value="department_head">Department Head</option>
                <option value="finance_officer">Finance Officer</option>
                <option value="attendance_officer">Attendance Officer</option>
                <option value="follow_up_officer">Follow-Up Officer</option>
                <option value="member">Member</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[9px] font-bold text-neutral-500 uppercase">System Scoped Permissions</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { id: 'manage_members', label: 'Congregation Registry' },
                { id: 'manage_departments', label: 'Department Access' },
<<<<<<< HEAD
                { id: 'manage_cells', label: 'Cell Management' },
                { id: 'manage_events', label: 'Schedule Events' },
                { id: 'publish_sermons', label: 'Sermon Manager' },
                { id: 'manage_roles', label: 'Administration & Roles' }
=======
                { id: 'manage_attendance', label: 'Log Attendance' },
                { id: 'manage_cells', label: 'Cell Management' },
                { id: 'manage_events', label: 'Schedule Events' },
                { id: 'manage_finances', label: 'Finance Ledgers' },
                { id: 'publish_sermons', label: 'Sermon Manager' }
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
              ].map(p => {
                const hasPerm = uPermissions.includes(p.id);
                return (
                  <label
                    key={p.id}
                    className={`flex items-center space-x-2.5 p-3 rounded-xl border cursor-pointer transition-all text-xs font-semibold ${
                      hasPerm 
                        ? 'bg-neutral-900 border-neutral-800 text-white' 
                        : 'bg-neutral-950/40 border-neutral-900/60 text-neutral-500 hover:border-neutral-800'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={hasPerm}
                      onChange={() => {
                        if (hasPerm) {
                          setUPermissions(uPermissions.filter(perm => perm !== p.id));
                        } else {
                          setUPermissions([...uPermissions, p.id]);
                        }
                      }}
                      className="rounded border-neutral-800 text-indigo-600 bg-neutral-950 focus:ring-0 focus:ring-offset-0"
                    />
                    <span>{p.label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-2">
            <button
              onClick={() => setShowUserForm(false)}
              className="px-4 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-400 hover:text-white text-xs font-bold transition-colors"
            >
              Cancel
            </button>
            <button
<<<<<<< HEAD
              onClick={async () => {
                if (!uName || !uEmail) return;
                try {
                  if (selectedUserForEdit) {
                    await axios.put(`${baseUrl}/v1/organization/users/${selectedUserForEdit.id}`, {
                      role: uRole,
                      permissions: uPermissions,
                    });
                  } else {
                    await axios.post(`${baseUrl}/v1/organization/users`, {
                      tenantId: tenant.id,
                      tenantCode: tenant.code,
                      name: uName,
                      email: uEmail,
                      role: uRole,
                      status: 'active',
                      permissions: uPermissions,
                    });
                  }
                  await fetchUsersAndLogs();
                } catch (err) {
                  console.error('Failed to save platform user:', err);
=======
              onClick={() => {
                if (!uName || !uEmail) return;
                if (selectedUserForEdit) {
                  dispatch(updatePlatformUser({
                    ...selectedUserForEdit,
                    role: uRole,
                    permissions: uPermissions
                  }));
                } else {
                  dispatch(addPlatformUser({
                    tenantId: tenant.id,
                    name: uName,
                    email: uEmail,
                    role: uRole,
                    status: 'active',
                    permissions: uPermissions
                  }));
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                }
                setShowUserForm(false);
              }}
              className="px-4 py-2 rounded-lg text-white text-xs font-bold transition-colors"
              style={{ backgroundColor: activeColor }}
            >
              Save Account Permissions
            </button>
          </div>
        </div>
<<<<<<< HEAD
      </Modal>
=======
      )}
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

      <div className="glass-panel rounded-2xl border border-neutral-900 overflow-hidden">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-neutral-950/80 border-b border-neutral-900 text-[10px] font-bold text-neutral-400 uppercase">
              <th className="p-4">Platform User</th>
              <th className="p-4">Assigned Role</th>
              <th className="p-4">Permissions Scoped</th>
              <th className="p-4">Account Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-900">
            {branchPlatformUsers.map(user => (
              <tr key={user.id} className="hover:bg-neutral-900/30 transition-colors">
                <td className="p-4">
                  <p className="font-bold text-white">{user.name}</p>
                  <p className="text-[10px] text-neutral-500 font-mono">
                    {user.email ? <a href={`mailto:${user.email}`} className="hover:text-emerald-400 transition-colors" onClick={(e) => e.stopPropagation()}>{user.email}</a> : ''}
                  </p>
                </td>
                <td className="p-4 text-neutral-400 font-mono text-[10px] uppercase">
                  {user.role.replace('_', ' ')}
                </td>
                <td className="p-4 text-neutral-500 max-w-[200px] truncate">
                  {user.permissions.length === 0 ? 'No Scoped Permissions' : user.permissions.join(', ')}
                </td>
                <td className="p-4">
                  <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${
                    user.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-neutral-800 text-neutral-400'
                  }`}>
                    {user.status}
                  </span>
                </td>
                <td className="p-4 text-right space-x-2">
                  <button
                    onClick={() => {
                      setSelectedUserForEdit(user);
                      setUName(user.name);
                      setUEmail(user.email);
                      setURole(user.role);
                      setUPermissions(user.permissions);
                      setShowUserForm(true);
                    }}
                    className="p-1 hover:text-white transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
<<<<<<< HEAD
                    onClick={async () => {
                      try {
                        await axios.delete(`${baseUrl}/v1/organization/users/${user.id}`);
                        await fetchUsersAndLogs();
                      } catch (err) {
                        console.error('Failed to delete platform user:', err);
                      }
=======
                    onClick={() => {
                      dispatch(deletePlatformUser(user.id));
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
                    }}
                    className="p-1 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3">
        <h4 className="text-xs font-bold text-white uppercase tracking-wider">Local Activity Monitoring Logs</h4>
        <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-4 font-mono text-[10px] text-neutral-400 space-y-2.5 max-h-60 overflow-y-auto">
          {branchAuditLogs.map(log => (
            <div key={log.id} className="flex justify-between border-b border-neutral-900/60 pb-2 last:border-b-0">
              <div className="space-y-0.5">
                <span className="text-neutral-500 mr-2">[{log.timestamp}]</span>
                <span className={`px-1.5 py-0.5 rounded text-[7px] font-bold uppercase mr-2 ${
                  log.level === 'error' ? 'bg-rose-500/15 text-rose-400' : (log.level === 'warn' ? 'bg-amber-500/15 text-amber-400' : 'bg-blue-500/15 text-blue-400')
                }`}>
                  {log.level}
                </span>
                <strong className="text-neutral-300 mr-2">{log.actor}:</strong>
                <span className="text-neutral-400">{log.action}</span>
              </div>
              <span className="text-neutral-600 font-bold uppercase tracking-wider text-[8px]">{log.branchName}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
