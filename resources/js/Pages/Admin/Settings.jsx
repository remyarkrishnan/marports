import React, { useState } from 'react';
import { useForm, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import {
  User,
  Shield,
  Users,
  Calendar,
  Save,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Lock,
  Mail,
  Phone,
  Building,
  Globe,
  Award,
  X,
  ShieldCheck,
  Crown,
  Key,
  Sliders,
  CheckSquare,
  Square,
  Sparkles,
  Info,
} from 'lucide-react';

export default function Settings({
  currentUser,
  staffUsers = [],
  eventSettings = {},
  availablePermissions = {},
  availableRoles = ['SUPER ADMIN', 'SYSTEM ADMIN', 'EDITOR'],
  isSuperAdmin = false,
}) {
  const { props } = usePage();
  const adminUrls = props?.adminUrls || {};
  const authUser = props?.auth?.user;

  const [activeTab, setActiveTab] = useState('profile');
  const [isAddStaffOpen, setIsAddStaffOpen] = useState(false);
  const [permModalUser, setPermModalUser] = useState(null);

  // 1. Profile Form
  const profileForm = useForm({
    first_name: currentUser?.first_name || '',
    last_name: currentUser?.last_name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
  });

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    profileForm.put(adminUrls.settingsProfile || '/cms/settings/profile', { preserveScroll: true });
  };

  // 2. Password Form
  const passwordForm = useForm({
    current_password: '',
    new_password: '',
    new_password_confirmation: '',
  });

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    passwordForm.put(adminUrls.settingsPassword || '/cms/settings/password', {
      preserveScroll: true,
      onSuccess: () => passwordForm.reset(),
    });
  };

  // 3. New Staff User Form
  const staffForm = useForm({
    name: '',
    email: '',
    role: 'EDITOR',
    password: '',
    phone: '',
    permissions: [
      'dashboard',
      'registrations',
      'pages',
      'speakers',
      'advisory_board',
      'sponsors',
    ],
  });

  const handleStaffSubmit = (e) => {
    e.preventDefault();
    staffForm.post(adminUrls.settingsUsersStore || '/cms/settings/users', {
      preserveScroll: true,
      onSuccess: () => {
        staffForm.reset();
        setIsAddStaffOpen(false);
      },
    });
  };

  // 4. Permissions Edit Form (Super Admin only)
  const permForm = useForm({
    role: 'EDITOR',
    permissions: [],
  });

  const openPermissionsModal = (user) => {
    setPermModalUser(user);
    permForm.setData({
      role: user.role || 'EDITOR',
      permissions: user.permissions || [],
    });
  };

  const handlePermSubmit = (e) => {
    e.preventDefault();
    if (!permModalUser) return;

    permForm.put(`/cms/settings/users/${permModalUser.id}/permissions`, {
      preserveScroll: true,
      onSuccess: () => {
        setPermModalUser(null);
      },
    });
  };

  const togglePermKey = (key) => {
    const current = permForm.data.permissions || [];
    if (current.includes(key)) {
      permForm.setData(
        'permissions',
        current.filter((k) => k !== key)
      );
    } else {
      permForm.setData('permissions', [...current, key]);
    }
  };

  const selectAllPerms = () => {
    permForm.setData('permissions', Object.keys(availablePermissions));
  };

  const clearAllPerms = () => {
    permForm.setData('permissions', []);
  };

  const selectEditorDefaultPerms = () => {
    permForm.setData('permissions', [
      'dashboard',
      'registrations',
      'pages',
      'speakers',
      'advisory_board',
      'sponsors',
    ]);
  };

  const handleDeleteStaff = (user) => {
    if (confirm(`Are you sure you want to remove staff user ${user.name} (${user.email})?`)) {
      router.delete(`${adminUrls.settingsUsersStore || '/cms/settings/users'}/${user.id}`, {
        preserveScroll: true,
      });
    }
  };

  // 5. Event Settings Form
  const eventForm = useForm({
    event_name: eventSettings?.event_name || 'MARPORTS GLOBAL 2027',
    event_edition: eventSettings?.event_edition || 'Conference & Excellence Awards',
    event_date: eventSettings?.event_date || '2027-02-05',
    event_date_display: eventSettings?.event_date_display || '5th February 2027',
    event_venue: eventSettings?.event_venue || 'Taj Coromandel',
    event_city: eventSettings?.event_city || 'Chennai',
    event_state: eventSettings?.event_state || 'Tamil Nadu',
    event_country: eventSettings?.event_country || 'India',
    organizer_name: eventSettings?.organizer_name || 'E HUB EVENTS PRIVATE LIMITED',
    organizer_url: eventSettings?.organizer_url || 'https://www.ehub.events',
    contact_email: eventSettings?.contact_email || 'jayadev@marportsglobal.com',
    awards_email: eventSettings?.awards_email || 'awards@marportsglobal.com',
    contact_phone: eventSettings?.contact_phone || '+91 9633958465',
    registration_url: eventSettings?.registration_url || 'https://ehub.events/events?register=marports',
  });

  const handleEventSubmit = (e) => {
    e.preventDefault();
    eventForm.put(adminUrls.settingsEvent || '/cms/settings/event', { preserveScroll: true });
  };

  // Group available permissions for clear UI rendering
  const permissionGroups = React.useMemo(() => {
    const groups = {};
    Object.entries(availablePermissions).forEach(([key, info]) => {
      const g = info.group || 'General';
      if (!groups[g]) groups[g] = [];
      groups[g].push({ key, ...info });
    });
    return groups;
  }, [availablePermissions]);

  // Tab configuration filtered by permissions
  const tabs = [
    { id: 'profile', label: 'Admin Profile', icon: User, show: true },
    { id: 'security', label: 'Security & Password', icon: Shield, show: true },
    {
      id: 'staff',
      label: 'Staff & Permissions',
      icon: Users,
      show: isSuperAdmin || authUser?.permissions?.includes('settings.users'),
    },
    {
      id: 'event',
      label: 'Event Configuration',
      icon: Calendar,
      show: isSuperAdmin || authUser?.permissions?.includes('settings.event'),
    },
  ].filter((t) => t.show);

  return (
    <AdminLayout
      title="System Settings"
      subtitle="Configure administrative privileges, account credentials, staff permissions, and summit data"
    >
      <div className="space-y-6">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-[#152747] pb-3 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#22C55E] text-[#0A1E3F] shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-[#112344]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#0A1E3F]' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: Admin Profile */}
        {activeTab === 'profile' && (
          <div className="bg-[#0A1529] border border-[#152747] rounded-2xl p-6">
            <div className="pb-5 border-b border-[#152747] mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Administrator Profile Details
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Update your contact details and administrative identity
                </p>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#112344] border border-[#1E3A68] text-xs text-slate-300">
                {currentUser?.role === 'SUPER ADMIN' ? (
                  <Crown className="w-3.5 h-3.5 text-[#D9A441]" />
                ) : (
                  <ShieldCheck className="w-3.5 h-3.5 text-[#22C55E]" />
                )}
                <span className="font-bold">{currentUser?.role || 'SYSTEM ADMIN'}</span>
              </div>
            </div>

            <form onSubmit={handleProfileSubmit} className="space-y-4 max-w-2xl text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">First Name</label>
                  <input
                    type="text"
                    value={profileForm.data.first_name}
                    onChange={(e) => profileForm.setData('first_name', e.target.value)}
                    placeholder="First name"
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2.5 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">Last Name</label>
                  <input
                    type="text"
                    value={profileForm.data.last_name}
                    onChange={(e) => profileForm.setData('last_name', e.target.value)}
                    placeholder="Last name"
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2.5 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-400 mb-1">Email Address *</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={profileForm.data.email}
                    onChange={(e) => profileForm.setData('email', e.target.value)}
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl pl-9 pr-3 py-2.5 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
                {profileForm.errors.email && (
                  <p className="text-rose-400 text-[11px] mt-1">{profileForm.errors.email}</p>
                )}
              </div>

              <div>
                <label className="block font-semibold text-slate-400 mb-1">Phone Number</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={profileForm.data.phone}
                    onChange={(e) => profileForm.setData('phone', e.target.value)}
                    placeholder="+91 99999 99999"
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl pl-9 pr-3 py-2.5 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={profileForm.processing}
                  className="px-5 py-2.5 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-[#0A1E3F] font-bold flex items-center gap-2 transition-all shadow-sm cursor-pointer disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  <span>{profileForm.processing ? 'Saving...' : 'Save Profile Changes'}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 2: Security & Password */}
        {activeTab === 'security' && (
          <div className="bg-[#0A1529] border border-[#152747] rounded-2xl p-6">
            <div className="pb-5 border-b border-[#152747] mb-5">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Change Account Password
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Ensure your account uses a strong, unique password
              </p>
            </div>

            <form onSubmit={handlePasswordSubmit} className="space-y-4 max-w-md text-xs">
              <div>
                <label className="block font-semibold text-slate-400 mb-1">
                  Current Password *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={passwordForm.data.current_password}
                    onChange={(e) => passwordForm.setData('current_password', e.target.value)}
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl pl-9 pr-3 py-2.5 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
                {passwordForm.errors.current_password && (
                  <p className="text-rose-400 text-[11px] mt-1">
                    {passwordForm.errors.current_password}
                  </p>
                )}
              </div>

              <div>
                <label className="block font-semibold text-slate-400 mb-1">New Password *</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={passwordForm.data.new_password}
                    onChange={(e) => passwordForm.setData('new_password', e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl pl-9 pr-3 py-2.5 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
                {passwordForm.errors.new_password && (
                  <p className="text-rose-400 text-[11px] mt-1">
                    {passwordForm.errors.new_password}
                  </p>
                )}
              </div>

              <div>
                <label className="block font-semibold text-slate-400 mb-1">
                  Confirm New Password *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={passwordForm.data.new_password_confirmation}
                    onChange={(e) =>
                      passwordForm.setData('new_password_confirmation', e.target.value)
                    }
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl pl-9 pr-3 py-2.5 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={passwordForm.processing}
                  className="px-5 py-2.5 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-[#0A1E3F] font-bold flex items-center gap-2 transition-all shadow-sm cursor-pointer disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  <span>{passwordForm.processing ? 'Updating...' : 'Update Password'}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 3: Staff Management & Permissions */}
        {activeTab === 'staff' && (
          <div className="bg-[#0A1529] border border-[#152747] rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-[#152747] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    Staff Users & Permissions Matrix
                  </h3>
                  {isSuperAdmin && (
                    <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-[#D9A441]/20 to-[#22C55E]/20 text-[#F0D9A0] text-[10px] font-bold border border-[#D9A441]/40 flex items-center gap-1">
                      <Crown className="w-3 h-3 text-[#D9A441]" />
                      Super Admin Controls Active
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Manage staff accounts and configure granular permissions across all summit modules
                </p>
              </div>

              {isSuperAdmin && (
                <button
                  type="button"
                  onClick={() => setIsAddStaffOpen(true)}
                  className="px-3.5 py-2 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-[#0A1E3F] text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer self-start sm:self-auto shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Staff User</span>
                </button>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#152747] bg-[#070E1B] text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    <th className="py-3 px-5">Staff Member</th>
                    <th className="py-3 px-5">Email</th>
                    <th className="py-3 px-5">Role</th>
                    <th className="py-3 px-5">Module Permissions</th>
                    <th className="py-3 px-5">Status</th>
                    <th className="py-3 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#152747]/60">
                  {staffUsers?.map((user) => {
                    const isUserSuperAdmin = user.role === 'SUPER ADMIN';
                    const activePermCount = Array.isArray(user.permissions)
                      ? user.permissions.length
                      : Object.keys(availablePermissions).length;

                    return (
                      <tr key={user.id} className="hover:bg-[#0E1E38] transition-colors">
                        <td className="py-3.5 px-5">
                          <div className="flex items-center gap-2">
                            <div className="font-semibold text-white">{user.name}</div>
                            {user.id === currentUser?.id && (
                              <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#112344] text-slate-400 italic">
                                You
                              </span>
                            )}
                          </div>
                          {user.phone && (
                            <div className="text-[11px] text-slate-400 mt-0.5">{user.phone}</div>
                          )}
                        </td>
                        <td className="py-3.5 px-5 text-slate-300 font-mono text-[11px] select-all">
                          {user.email}
                        </td>
                        <td className="py-3.5 px-5">
                          {isUserSuperAdmin ? (
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-gradient-to-r from-[#D9A441]/20 via-[#F0D9A0]/15 to-[#D9A441]/20 text-[#F0D9A0] border border-[#D9A441]/50 shadow-xs">
                              <Crown className="w-3 h-3 text-[#D9A441]" />
                              SUPER ADMIN
                            </span>
                          ) : (
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                user.role === 'SYSTEM ADMIN'
                                  ? 'bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/25'
                                  : 'bg-sky-500/15 text-sky-400 border border-sky-500/25'
                              }`}
                            >
                              {user.role}
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-5">
                          {isUserSuperAdmin ? (
                            <span className="text-[11px] font-semibold text-[#F0D9A0] flex items-center gap-1.5">
                              <Sparkles className="w-3 h-3 text-[#D9A441]" />
                              Full System Access (Unrestricted)
                            </span>
                          ) : (
                            <div className="flex items-center gap-2">
                              <span className="text-[11px] text-slate-300 font-medium">
                                {activePermCount} of {Object.keys(availablePermissions).length} active
                              </span>
                              {isSuperAdmin && (
                                <button
                                  type="button"
                                  onClick={() => openPermissionsModal(user)}
                                  className="text-[10px] text-[#22C55E] hover:underline font-semibold"
                                >
                                  Configure
                                </button>
                              )}
                            </div>
                          )}
                        </td>
                        <td className="py-3.5 px-5">
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase text-emerald-400">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            {user.status || 'Active'}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {isSuperAdmin && (
                              <button
                                type="button"
                                onClick={() => openPermissionsModal(user)}
                                className="px-2.5 py-1.5 rounded-lg bg-[#112344] hover:bg-[#1A3668] text-slate-200 hover:text-white text-[11px] font-semibold flex items-center gap-1 transition-colors"
                                title="Configure role & permissions"
                              >
                                <Sliders className="w-3 h-3 text-[#22C55E]" />
                                <span>Permissions</span>
                              </button>
                            )}

                            {isSuperAdmin && user.id !== currentUser?.id && (
                              <button
                                type="button"
                                onClick={() => handleDeleteStaff(user)}
                                className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors cursor-pointer"
                                title="Remove staff member"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: Event Configuration */}
        {activeTab === 'event' && (
          <div className="bg-[#0A1529] border border-[#152747] rounded-2xl p-6">
            <div className="pb-5 border-b border-[#152747] mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Summit & Event Configuration
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Update official summit metadata saved directly to MySQL database
                </p>
              </div>
            </div>

            <form onSubmit={handleEventSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">Event Name</label>
                  <input
                    type="text"
                    required
                    value={eventForm.data.event_name}
                    onChange={(e) => eventForm.setData('event_name', e.target.value)}
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2.5 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">Event Edition</label>
                  <input
                    type="text"
                    required
                    value={eventForm.data.event_edition}
                    onChange={(e) => eventForm.setData('event_edition', e.target.value)}
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2.5 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">
                    Event Date (ISO: YYYY-MM-DD)
                  </label>
                  <input
                    type="date"
                    required
                    value={eventForm.data.event_date}
                    onChange={(e) => eventForm.setData('event_date', e.target.value)}
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2.5 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">
                    Event Date Display Label
                  </label>
                  <input
                    type="text"
                    required
                    value={eventForm.data.event_date_display}
                    onChange={(e) => eventForm.setData('event_date_display', e.target.value)}
                    placeholder="e.g. 5th February 2027"
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2.5 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">Venue Name</label>
                  <input
                    type="text"
                    required
                    value={eventForm.data.event_venue}
                    onChange={(e) => eventForm.setData('event_venue', e.target.value)}
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2.5 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">City, State</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      value={eventForm.data.event_city}
                      onChange={(e) => eventForm.setData('event_city', e.target.value)}
                      placeholder="City"
                      className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2.5 text-white outline-none focus:border-[#22C55E]"
                    />
                    <input
                      type="text"
                      required
                      value={eventForm.data.event_state}
                      onChange={(e) => eventForm.setData('event_state', e.target.value)}
                      placeholder="State"
                      className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2.5 text-white outline-none focus:border-[#22C55E]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">Organizer Name</label>
                  <input
                    type="text"
                    required
                    value={eventForm.data.organizer_name}
                    onChange={(e) => eventForm.setData('organizer_name', e.target.value)}
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2.5 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">Organizer URL</label>
                  <input
                    type="url"
                    required
                    value={eventForm.data.organizer_url}
                    onChange={(e) => eventForm.setData('organizer_url', e.target.value)}
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2.5 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">
                    General Inquiries Email
                  </label>
                  <input
                    type="email"
                    required
                    value={eventForm.data.contact_email}
                    onChange={(e) => eventForm.setData('contact_email', e.target.value)}
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2.5 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">
                    Awards Inquiries Email
                  </label>
                  <input
                    type="email"
                    required
                    value={eventForm.data.awards_email}
                    onChange={(e) => eventForm.setData('awards_email', e.target.value)}
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2.5 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">
                    Contact Phone Number
                  </label>
                  <input
                    type="text"
                    required
                    value={eventForm.data.contact_phone}
                    onChange={(e) => eventForm.setData('contact_phone', e.target.value)}
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2.5 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">
                    Official Registration URL
                  </label>
                  <input
                    type="url"
                    value={eventForm.data.registration_url}
                    onChange={(e) => eventForm.setData('registration_url', e.target.value)}
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2.5 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={eventForm.processing}
                  className="px-5 py-2.5 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-[#0A1E3F] font-bold flex items-center gap-2 transition-all shadow-sm cursor-pointer disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  <span>{eventForm.processing ? 'Saving...' : 'Update Summit Metadata'}</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* MODAL 1: Create New Staff User */}
      {isAddStaffOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-[#0A1529] border border-[#1E3A68] rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-[#152747] flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Create New Staff Account
              </h3>
              <button
                onClick={() => setIsAddStaffOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleStaffSubmit} className="p-6 space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-400 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={staffForm.data.name}
                  onChange={(e) => staffForm.setData('name', e.target.value)}
                  placeholder="e.g. John Doe"
                  className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2 text-white outline-none focus:border-[#22C55E]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-400 mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={staffForm.data.email}
                  onChange={(e) => staffForm.setData('email', e.target.value)}
                  placeholder="staff@marportsglobal.com"
                  className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2 text-white outline-none focus:border-[#22C55E]"
                />
                {staffForm.errors.email && (
                  <p className="text-rose-400 text-[11px] mt-1">{staffForm.errors.email}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">Role *</label>
                  <select
                    value={staffForm.data.role}
                    onChange={(e) => staffForm.setData('role', e.target.value)}
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2 text-white outline-none focus:border-[#22C55E]"
                  >
                    <option value="EDITOR">EDITOR</option>
                    <option value="SYSTEM ADMIN">SYSTEM ADMIN</option>
                    {isSuperAdmin && <option value="SUPER ADMIN">SUPER ADMIN</option>}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">Phone</label>
                  <input
                    type="text"
                    value={staffForm.data.phone}
                    onChange={(e) => staffForm.setData('phone', e.target.value)}
                    placeholder="+91 99999 99999"
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-400 mb-1">Password *</label>
                <input
                  type="password"
                  required
                  value={staffForm.data.password}
                  onChange={(e) => staffForm.setData('password', e.target.value)}
                  placeholder="At least 8 characters"
                  className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2 text-white outline-none focus:border-[#22C55E]"
                />
                {staffForm.errors.password && (
                  <p className="text-rose-400 text-[11px] mt-1">{staffForm.errors.password}</p>
                )}
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddStaffOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[#112344] text-slate-300 hover:text-white font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={staffForm.processing}
                  className="px-4 py-2 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-[#0A1E3F] font-bold disabled:opacity-50"
                >
                  {staffForm.processing ? 'Creating...' : 'Create Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Super Admin Permissions & Role Manager */}
      {permModalUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xs overflow-y-auto">
          <div className="w-full max-w-2xl bg-[#0A1529] border border-[#1E3A68] rounded-2xl shadow-2xl overflow-hidden my-8">
            <div className="p-6 border-b border-[#152747] flex items-center justify-between bg-[#081120]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#112344] border border-[#1E3A68] flex items-center justify-center text-[#22C55E]">
                  <Key className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <span>Configure Access & Permissions</span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    {permModalUser.name} &bull;{' '}
                    <span className="font-mono text-slate-300">{permModalUser.email}</span>
                  </p>
                </div>
              </div>
              <button
                onClick={() => setPermModalUser(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePermSubmit} className="p-6 space-y-5 text-xs">
              {/* Role Selection */}
              <div>
                <label className="block font-semibold text-slate-300 mb-1.5 uppercase tracking-wider text-[11px]">
                  Assigned Administrative Role
                </label>
                <select
                  value={permForm.data.role}
                  onChange={(e) => permForm.setData('role', e.target.value)}
                  className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2.5 text-white font-medium outline-none focus:border-[#22C55E]"
                >
                  <option value="SUPER ADMIN">SUPER ADMIN (Full Unrestricted Access)</option>
                  <option value="SYSTEM ADMIN">SYSTEM ADMIN (Full Content & Event Access)</option>
                  <option value="EDITOR">EDITOR (Custom Module Permissions)</option>
                </select>
              </div>

              {/* Super Admin Notice */}
              {permForm.data.role === 'SUPER ADMIN' ? (
                <div className="p-4 rounded-xl bg-gradient-to-r from-[#D9A441]/15 via-[#0E4B75]/20 to-[#D9A441]/15 border border-[#D9A441]/40 text-[#F0D9A0] space-y-1">
                  <div className="flex items-center gap-2 font-bold text-sm text-[#F0D9A0]">
                    <Crown className="w-4 h-4 text-[#D9A441]" />
                    <span>Unrestricted Super Admin Privileges</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Super Admins automatically bypass all permission checks. They have complete access
                    to all modules, pages, delegate records, event metadata, and can configure permissions for any user.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Quick Select Actions */}
                  <div className="flex items-center justify-between pb-2 border-b border-[#152747]">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Module Access Permissions
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={selectAllPerms}
                        className="px-2 py-1 rounded bg-[#112344] hover:bg-[#1A3668] text-[11px] font-semibold text-[#22C55E] transition-colors"
                      >
                        Select All
                      </button>
                      <button
                        type="button"
                        onClick={selectEditorDefaultPerms}
                        className="px-2 py-1 rounded bg-[#112344] hover:bg-[#1A3668] text-[11px] font-semibold text-sky-400 transition-colors"
                      >
                        Editor Defaults
                      </button>
                      <button
                        type="button"
                        onClick={clearAllPerms}
                        className="px-2 py-1 rounded bg-[#112344] hover:bg-[#1A3668] text-[11px] font-semibold text-rose-400 transition-colors"
                      >
                        Clear All
                      </button>
                    </div>
                  </div>

                  {/* Grouped Permission Checkboxes */}
                  <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2">
                    {Object.entries(permissionGroups).map(([groupName, items]) => (
                      <div
                        key={groupName}
                        className="bg-[#070E1B] border border-[#152747] rounded-xl p-3.5 space-y-2.5"
                      >
                        <div className="text-[10px] font-bold uppercase tracking-widest text-[#22C55E]">
                          {groupName}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {items.map((perm) => {
                            const isChecked = permForm.data.permissions?.includes(perm.key);
                            return (
                              <label
                                key={perm.key}
                                onClick={() => togglePermKey(perm.key)}
                                className={`flex items-start gap-2.5 p-2.5 rounded-lg border cursor-pointer select-none transition-all ${
                                  isChecked
                                    ? 'bg-[#112344] border-[#22C55E]/50 text-white'
                                    : 'bg-[#0A1529]/60 border-[#152747] text-slate-400 hover:border-slate-600'
                                }`}
                              >
                                <div className="mt-0.5 shrink-0 text-[#22C55E]">
                                  {isChecked ? (
                                    <CheckSquare className="w-4 h-4 fill-[#22C55E]/20" />
                                  ) : (
                                    <Square className="w-4 h-4 text-slate-600" />
                                  )}
                                </div>
                                <div className="min-w-0">
                                  <div className="font-semibold text-white leading-tight">
                                    {perm.name}
                                  </div>
                                  <div className="text-[10px] text-slate-400 leading-snug mt-0.5">
                                    {perm.description}
                                  </div>
                                </div>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Modal Footer */}
              <div className="pt-4 border-t border-[#152747] flex items-center justify-between">
                <span className="text-[11px] text-slate-400 flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 text-[#22C55E]" />
                  Changes apply immediately upon save
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPermModalUser(null)}
                    className="px-4 py-2 rounded-xl bg-[#112344] text-slate-300 hover:text-white font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={permForm.processing}
                    className="px-5 py-2 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-[#0A1E3F] font-bold disabled:opacity-50 shadow-sm flex items-center gap-1.5"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{permForm.processing ? 'Saving Permissions...' : 'Save Permissions'}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
