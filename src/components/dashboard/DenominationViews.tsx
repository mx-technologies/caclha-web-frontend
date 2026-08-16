import React from 'react';
import { useNavigate } from 'react-router-dom';
import { UserSession } from '../../types';
import GlobalOverviewView from './views/denomination/GlobalOverviewView';
import BranchesView from './views/denomination/BranchesView';
import AuditLogsView from './views/denomination/AuditLogsView';
import OverseerSummaryView from './views/denomination/OverseerSummaryView';
import ConsolidatedFinancesView from './views/denomination/ConsolidatedFinancesView';
import GlobalMembersView from './views/denomination/GlobalMembersView';
import MinistersView from './views/denomination/MinistersView';
import CurriculumView from './views/denomination/CurriculumView';

interface DenominationViewsProps {
  session: UserSession;
  activeTab: string;
}

export default function DenominationViews({ session, activeTab }: DenominationViewsProps) {
  const navigate = useNavigate();

  // DENOMINATION SUPER ADMINISTRATOR
  if (session.role === 'denomination-super-administrator') {
    switch (activeTab) {
      case 'overview':
        return <GlobalOverviewView session={session} onOpenCreateBranch={() => navigate('/branches')} />;
      case 'branches':
        return <BranchesView session={session} />;
      case 'audit-logs':
        return <AuditLogsView session={session} />;
      default:
        return <GlobalOverviewView session={session} onOpenCreateBranch={() => navigate('/branches')} />;
    }
  }

  // DENOMINATION ADMINISTRATOR (OVERSEER / AUDITOR)
  if (session.role === 'denomination-administrator') {
    switch (activeTab) {
      case 'overview':
        return <OverseerSummaryView session={session} />;
      case 'consolidated-finances':
      case 'global-finances':
        return <ConsolidatedFinancesView session={session} />;
      case 'global-members':
        return <GlobalMembersView session={session} />;
      case 'ministers':
        return <MinistersView session={session} />;
      case 'curriculum':
        return <CurriculumView session={session} />;
      default:
        return <OverseerSummaryView session={session} />;
    }
  }

  return null;
}
