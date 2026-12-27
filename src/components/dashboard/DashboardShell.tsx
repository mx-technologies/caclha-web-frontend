import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { UserSession, Tenant, UserRole } from '../../types';
import { useTheme } from '../../lib/theme';
import { canAccessTab } from '../../lib/permissions';
import {
  Menu, X, LogOut, Shield, Bell, Globe,
  Activity, Users, DollarSign, BookOpen, Layers,
  ListCollapse, UserCheck, Calendar, ClipboardList, Settings,
  Sun, Moon
} from 'lucide-react';

interface DashboardShellProps {
  session: UserSession;
  tenant?: Tenant;
  onLogout: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  children: React.ReactNode;
}

export default function DashboardShell({
  session,
  tenant,
  onLogout,
  activeTab,
  children
}: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const activeColor = tenant?.primaryColor || '#18181b';

  const getNavItems = (role: UserRole) => {
    switch (role) {
      case 'denomination-super-administrator':
        return [
          { id: 'overview', label: 'Overview', icon: Globe },
          { id: 'branches', label: 'Branches', icon: Layers },
          { id: 'audit-logs', label: 'Audit Logs', icon: ClipboardList }
        ];
      case 'denomination-administrator':
        return [
          { id: 'overview', label: 'Overseer Summary', icon: Globe },
          { id: 'consolidated-finances', label: 'Financial Audits', icon: DollarSign },
          { id: 'global-members', label: 'Global Directory', icon: Users }
        ];
      case 'organization-administrator':
      case 'pastor':
        return [
          { id: 'overview', label: 'Overview', icon: Calendar },
          { id: 'sermons', label: 'Sermons', icon: BookOpen },
          { id: 'members', label: 'Members', icon: Users },
          { id: 'departments', label: 'Departments', icon: Layers },
          { id: 'cell-groups', label: 'Cell Groups', icon: Users },
          { id: 'events', label: 'Events', icon: Calendar },
          { id: 'settings', label: 'Settings', icon: Settings }
        ].filter((item) => canAccessTab(session, item.id));
      default:
        return [
          { id: 'overview', label: 'Overview', icon: Activity },
          { id: 'members', label: 'Members', icon: Users },
          { id: 'departments', label: 'Departments', icon: Layers },
          { id: 'cell-groups', label: 'Cell Groups', icon: Users },
          { id: 'events', label: 'Events', icon: Calendar },
          { id: 'sermons', label: 'Sermons', icon: BookOpen },
          { id: 'role-manager', label: 'Administration', icon: UserCheck },
          { id: 'settings', label: 'Settings', icon: Settings }
        ].filter((item) => canAccessTab(session, item.id));
    }
  };

  const navItems = getNavItems(session.role);

  return (
    <div className="flex min-h-screen bg-background font-sans text-foreground relative">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-card border-r border-border flex flex-col justify-between transform transition-transform duration-200 ease-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-64'
          } lg:translate-x-0 lg:h-screen lg:z-50 overflow-y-auto`}
      >
        <div>
          {/* Brand Header */}
          <div className="h-14 flex items-center justify-between px-4 border-b border-border">
            <div className="flex items-center space-x-2.5">
              <div
                className="w-7 h-7 rounded-md flex items-center justify-center text-white text-xs font-semibold"
                style={{ backgroundColor: activeColor }}
              >
                <Layers className="w-4 h-4" />
              </div>
              <div className="leading-none">
                <span className="font-semibold text-sm tracking-tight text-foreground block">
                  CACLHA
                </span>
                <span className="text-[10px] text-muted-foreground font-medium">
                  Church Workspace
                </span>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-muted-foreground hover:text-foreground p-1 rounded-md transition-colors"
              aria-label="Close sidebar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Navigation */}
          <div className="px-3 py-4">
            <p className="px-2.5 mb-2 text-[11px] font-medium text-muted-foreground">
              Navigation
            </p>
            <nav className="space-y-0.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <Link
                    key={item.id}
                    to={`/${item.id}`}
                    onClick={() => setSidebarOpen(false)}
                    className={`w-full flex items-center space-x-2.5 px-2.5 py-2 rounded-md text-[13px] font-medium transition-colors ${isActive
                        ? 'bg-accent text-accent-foreground'
                        : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground'
                      }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-border space-y-2">
          <Link
            to="/settings"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center space-x-2.5 p-2 rounded-md hover:bg-accent transition-colors cursor-pointer group"
          >
            <img
              src={session.avatarUrl}
              alt={session.name}
              className="w-8 h-8 rounded-full object-cover border border-border shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-foreground truncate">{session.name}</p>
              <p className="text-[11px] text-muted-foreground truncate capitalize">
                {session.role.replace(/[-_]/g, ' ')}
              </p>
            </div>
            <Settings className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
          </Link>

          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center space-x-2 py-2 px-3 rounded-md border border-border bg-background hover:bg-accent text-muted-foreground hover:text-foreground transition-colors text-xs font-medium"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-h-screen flex flex-col overflow-x-hidden lg:pl-64">
        {/* Top Bar */}
        <header className="h-14 flex items-center justify-between px-4 sm:px-6 border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-20">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-muted-foreground hover:text-foreground p-1.5 rounded-md hover:bg-accent transition-colors"
              aria-label="Open sidebar"
            >
              <Menu className="w-4 h-4" />
            </button>

            <div className="flex items-center space-x-2.5">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: activeColor }}
              />
              <div>
                <h1 className="text-sm font-semibold text-foreground leading-tight">
                  {tenant
                    ? tenant.name?.startsWith('CACLHA')
                      ? tenant.name
                      : `CACLHA • ${tenant.name}`
                    : 'Global Denomination Office'}
                </h1>
                <p className="text-[11px] text-muted-foreground leading-tight">
                  {tenant
                    ? `${tenant.city || 'Lagos'}${tenant.address ? ` · ${tenant.address}` : ''}`
                    : 'Headquarters Oversight'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="hidden sm:inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md border border-border bg-secondary text-secondary-foreground text-[11px] font-medium capitalize">
              <Shield className="w-3 h-3 text-muted-foreground" />
              <span>{session.role.replace(/[-_]/g, ' ')}</span>
            </span>

            {/* Light / Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-md border border-border bg-background hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              className="p-2 rounded-md border border-border bg-background hover:bg-accent text-muted-foreground hover:text-foreground transition-colors relative"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span
                className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: activeColor }}
              />
            </button>
          </div>
        </header>

        {/* Page Container */}
        <div className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-[1400px] mx-auto w-full pb-12">
          {children}
        </div>
      </main>
    </div>
  );
}
