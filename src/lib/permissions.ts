import { UserSession } from '../types';

export type ScopePermission =
  | '*'
  | 'view_overview'
  | 'manage_members'
  | 'manage_departments'
  | 'manage_cells'
  | 'manage_events'
  | 'publish_sermons'
  | 'manage_roles'
  | 'manage_settings';

const ROLE_DEFAULT_SCOPES: Record<string, ScopePermission[]> = {
  'organization-super-administrator': ['*'],
  'denomination-super-administrator': ['*'],
  'denomination-administrator': ['*'],
  'organization-administrator': [
    'view_overview',
    'publish_sermons',
    'manage_settings',
  ],
  pastor: [
    'view_overview',
    'publish_sermons',
    'manage_settings',
  ],
  department_head: ['view_overview', 'manage_departments', 'manage_settings'],
  finance_officer: ['view_overview', 'manage_settings'],
  attendance_officer: ['view_overview', 'manage_cells', 'manage_settings'],
  follow_up_officer: ['view_overview', 'manage_members', 'manage_settings'],
  member: ['view_overview', 'manage_settings'],
};

export const TAB_REQUIRED_SCOPE: Record<string, ScopePermission> = {
  overview: 'view_overview',
  members: 'manage_members',
  departments: 'manage_departments',
  'cell-groups': 'manage_cells',
  events: 'manage_events',
  'role-manager': 'manage_roles',
  sermons: 'publish_sermons',
  settings: 'manage_settings',
};

export function getEffectiveScopes(session: UserSession | null): Set<string> {
  if (!session) return new Set();

  const roleDefaults = ROLE_DEFAULT_SCOPES[session.role] || ['view_overview', 'manage_settings'];
  if (roleDefaults.includes('*')) {
    return new Set(['*']);
  }

  const explicit = Array.isArray(session.permissions) ? session.permissions : [];
  // Always allow overview and profile settings for authenticated org users, plus explicit or role-default scopes
  const merged = explicit.length > 0
    ? ['view_overview', 'manage_settings', ...explicit]
    : roleDefaults;

  return new Set(merged);
}

export function hasPermission(session: UserSession | null, scope: ScopePermission): boolean {
  if (!session) return false;
  const scopes = getEffectiveScopes(session);
  return scopes.has('*') || scopes.has(scope);
}

export function canAccessTab(session: UserSession | null, tabId: string): boolean {
  const required = TAB_REQUIRED_SCOPE[tabId];
  if (!required) return true;
  return hasPermission(session, required);
}
