import React from 'react';
import { Tenant, UserSession } from '../../types';
import { canAccessTab, TAB_REQUIRED_SCOPE } from '../../lib/permissions';
import { ShieldAlert } from 'lucide-react';
import BranchOverviewView from './views/organization/BranchOverviewView';
import MembersView from './views/organization/MembersView';
import DepartmentsView from './views/organization/DepartmentsView';
import CellGroupsView from './views/organization/CellGroupsView';
import EventsView from './views/organization/EventsView';
import RoleManagerView from './views/organization/RoleManagerView';
import PastorOverviewView from './views/organization/PastorOverviewView';
import SermonsView from './views/organization/SermonsView';
import ProfileSettingsView from './views/organization/ProfileSettingsView';

interface OrganizationViewsProps {
  session: UserSession;
  tenant: Tenant;
  activeTab: string;
}

export default function OrganizationViews({ session, tenant, activeTab }: OrganizationViewsProps) {
  if (!canAccessTab(session, activeTab)) {
    const requiredScope = TAB_REQUIRED_SCOPE[activeTab];
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center space-y-3 max-w-lg mx-auto my-8">
        <div className="w-10 h-10 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center mx-auto">
          <ShieldAlert className="w-5 h-5" />
        </div>
        <h3 className="text-sm font-semibold text-foreground">Access Restricted</h3>
        <p className="text-xs text-muted-foreground">
          Your current role (<span className="font-medium text-foreground capitalize">{session.role.replace(/[-_]/g, ' ')}</span>) does not include the{' '}
          <code className="px-1.5 py-0.5 rounded bg-secondary text-foreground font-mono text-[11px]">{requiredScope}</code>{' '}
          scope required to view this section.
        </p>
      </div>
    );
  }

  const isPastorView = session.role === 'organization-administrator' || session.role === 'pastor';

  switch (activeTab) {
    case 'overview':
      return isPastorView ? (
        <PastorOverviewView session={session} tenant={tenant} />
      ) : (
        <BranchOverviewView session={session} tenant={tenant} />
      );
    case 'members':
      return <MembersView session={session} tenant={tenant} />;
    case 'departments':
      return <DepartmentsView session={session} tenant={tenant} />;
    case 'cell-groups':
      return <CellGroupsView session={session} tenant={tenant} />;
    case 'events':
      return <EventsView session={session} tenant={tenant} />;
    case 'role-manager':
      return <RoleManagerView session={session} tenant={tenant} />;
    case 'sermons':
      return <SermonsView session={session} tenant={tenant} />;
    case 'settings':
      return <ProfileSettingsView session={session} tenant={tenant} />;
    default:
      return isPastorView ? (
        <PastorOverviewView session={session} tenant={tenant} />
      ) : (
        <BranchOverviewView session={session} tenant={tenant} />
      );
  }
}
