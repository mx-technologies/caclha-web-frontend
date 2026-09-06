import React from 'react';
import { Tenant, UserSession } from '../../types';
import BranchOverviewView from './views/organization/BranchOverviewView';
import MembersView from './views/organization/MembersView';
import DepartmentsView from './views/organization/DepartmentsView';
import AttendanceView from './views/organization/AttendanceView';
import CellGroupsView from './views/organization/CellGroupsView';
import EventsView from './views/organization/EventsView';
import RoleManagerView from './views/organization/RoleManagerView';
import PastorOverviewView from './views/organization/PastorOverviewView';
import SermonsView from './views/organization/SermonsView';
import CareLogsView from './views/organization/CareLogsView';
import ContributionsView from './views/organization/ContributionsView';
import ProfileSettingsView from './views/organization/ProfileSettingsView';

interface OrganizationViewsProps {
  session: UserSession;
  tenant: Tenant;
  activeTab: string;
}

export default function OrganizationViews({ session, tenant, activeTab }: OrganizationViewsProps) {
  // BRANCH ADMIN (SUPER ADMINISTRATOR)
  if (session.role === 'organization-super-administrator') {
    switch (activeTab) {
      case 'overview':
        return <BranchOverviewView session={session} tenant={tenant} />;
      case 'members':
        return <MembersView session={session} tenant={tenant} />;
      case 'departments':
        return <DepartmentsView session={session} tenant={tenant} />;
      case 'attendance':
        return <AttendanceView session={session} tenant={tenant} />;
      case 'cell-groups':
        return <CellGroupsView session={session} tenant={tenant} />;
      case 'events':
        return <EventsView session={session} tenant={tenant} />;
      case 'role-manager':
        return <RoleManagerView session={session} tenant={tenant} />;
      case 'settings':
        return <ProfileSettingsView session={session} tenant={tenant} />;
      default:
        return <BranchOverviewView session={session} tenant={tenant} />;
    }
  }

  // PASTOR / LEADER (ADMINISTRATOR)
  if (session.role === 'organization-administrator') {
    switch (activeTab) {
      case 'overview':
        return <PastorOverviewView session={session} tenant={tenant} />;
      case 'sermons':
        return <SermonsView session={session} tenant={tenant} />;
      case 'care-logs':
        return <CareLogsView session={session} tenant={tenant} />;
      case 'contributions':
        return <ContributionsView session={session} tenant={tenant} />;
      case 'settings':
        return <ProfileSettingsView session={session} tenant={tenant} />;
      default:
        return <PastorOverviewView session={session} tenant={tenant} />;
    }
  }

  // DEFAULT / FALLBACK (BRANCH SUPER ADMINISTRATOR)
  switch (activeTab) {
    case 'overview':
      return <BranchOverviewView session={session} tenant={tenant} />;
    case 'members':
      return <MembersView session={session} tenant={tenant} />;
    case 'departments':
      return <DepartmentsView session={session} tenant={tenant} />;
    case 'attendance':
      return <AttendanceView session={session} tenant={tenant} />;
    case 'cell-groups':
      return <CellGroupsView session={session} tenant={tenant} />;
    case 'events':
      return <EventsView session={session} tenant={tenant} />;
    case 'role-manager':
      return <RoleManagerView session={session} tenant={tenant} />;
    case 'settings':
      return <ProfileSettingsView session={session} tenant={tenant} />;
    default:
      return <BranchOverviewView session={session} tenant={tenant} />;
  }
}
