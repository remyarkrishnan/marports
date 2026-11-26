import React, { useState } from 'react';
import { useForm, router, usePage, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import {
  ClipboardList,
  Search,
  Filter,
  Download,
  Printer,
  Plus,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  Trash2,
  X,
  Building,
  Mail,
  Phone,
  Tag,
  UserCheck,
  UserX,
  FileSpreadsheet,
  Layers,
  ArrowUpDown,
  Handshake,
  Trophy,
} from 'lucide-react';

export default function Registrations({ registrations, metrics = {}, filters = {}, currentType = 'all' }) {
  const { props } = usePage();
  const adminUrls = props?.adminUrls || {};
  const authUser = props?.auth?.user;
  const canDelete = authUser?.is_super_admin || authUser?.permissions?.includes('registrations.delete');

  const categoryUrls = {
    delegate: adminUrls.registrationsDelegates || '/cms/registrations/delegates',
    partner: adminUrls.registrationsPartners || '/cms/registrations/partners',
    awards: adminUrls.registrationsAwards || '/cms/registrations/awards',
    all: adminUrls.registrations || '/cms/registrations',
  };

  const currentBaseUrl = categoryUrls[currentType] || categoryUrls.all;

  const isDelegate = (reg) => {
    if (!reg) return false;
    const type = reg.type;
    return !type || type === 'delegate' || type === 'speaker';
  };

  const isDelegateView = currentType === 'delegate';
  const isPartnerView = currentType === 'partner';
  const isAwardsView = currentType === 'awards';
  const isAllView = currentType === 'all';
  const hasApprovalWorkflow = isDelegateView || isAllView;

  const categoryMeta = {
    delegate: {
      title: 'Delegate Registrations',
      subtitle: 'Manage summit delegates, attendees, and confirmed conference participants',
      defaultPass: 'Standard Delegate Pass',
      defaultType: 'delegate',
      icon: UserCheck,
    },
    partner: {
      title: 'Partner Registrations',
      subtitle: 'Manage summit partners, exhibition inquiries, and corporate packages',
      defaultPass: 'Partner Tier',
      defaultType: 'sponsor',
      icon: Handshake,
    },
    awards: {
      title: 'Awards Registrations',
      subtitle: 'Manage Global Maritime Excellence awards nominations and entries',
      defaultPass: 'Awards Entry Pass',
      defaultType: 'awards',
      icon: Trophy,
    },
    all: {
      title: 'All Registrations Hub',
      subtitle: 'Master roster of all summit delegates, partners, and award nominees',
      defaultPass: 'Standard Delegate Pass',
      defaultType: 'delegate',
      icon: ClipboardList,
    },
  };

  const currentMeta = categoryMeta[currentType] || categoryMeta.all;

  const [search, setSearch] = useState(filters.search || '');
  const [statusFilter, setStatusFilter] = useState(filters.status || 'all');
  const [selectedReg, setSelectedReg] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form for Manual Registration
  const addForm = useForm({
    full_name: '',
    email: '',
    phone: '',
    organization: '',
    designation: '',
    industry: '',
    pass_tier: currentMeta.defaultPass,
    type: currentMeta.defaultType,
    status: 'approved',
    message: '',
  });

  const openAddModal = () => {
    addForm.setData({
      full_name: '',
      email: '',
      phone: '',
      organization: '',
      designation: '',
      industry: '',
      pass_tier: currentMeta.defaultPass,
      type: currentMeta.defaultType,
      status: 'approved',
      message: '',
    });
    setIsAddModalOpen(true);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    router.get(
      currentBaseUrl,
      { status: statusFilter, search, sort: filters.sort },
      { preserveState: true }
    );
  };

  const handleFilterChange = (status) => {
    setStatusFilter(status);
    router.get(
      currentBaseUrl,
      { status, search, sort: filters.sort },
      { preserveState: true }
    );
  };

  const handleSortChange = (sort) => {
    router.get(
      currentBaseUrl,
      { status: statusFilter, search, sort },
      { preserveState: true }
    );
  };

  const handleUpdateStatus = (id, newStatus) => {
    router.put(
      `${adminUrls.registrations || '/cms/registrations'}/${id}/status`,
      { status: newStatus },
      {
        preserveScroll: true,
        onSuccess: () => {
          if (selectedReg && selectedReg.id === id) {
            setSelectedReg((prev) => ({ ...prev, status: newStatus }));
          }
        },
      }
    );
  };

  const handleDelete = (id, name) => {
    if (confirm(`Are you sure you want to delete registration for ${name}?`)) {
      router.delete(`${adminUrls.registrations || '/cms/registrations'}/${id}`, {
        preserveScroll: true,
        onSuccess: () => {
          if (selectedReg && selectedReg.id === id) {
            setSelectedReg(null);
          }
        },
      });
    }
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    addForm.post(adminUrls.registrationsStore || '/cms/registrations', {
      onSuccess: () => {
        addForm.reset();
        setIsAddModalOpen(false);
      },
    });
  };

  const handlePrint = () => {
    window.print();
  };

  // Category-specific statistics cards
  let statCards = [];
  if (isPartnerView) {
    statCards = [
      {
        label: 'TOTAL PARTNER INQUIRIES',
        value: metrics.total ?? 0,
        support: 'All submitted partner & sponsor packages',
        icon: Handshake,
        bgIcon: 'bg-amber-500/10 text-amber-400',
      },
      {
        label: 'ORGANIZATIONS',
        value: metrics.unique_orgs ?? 0,
        support: 'Distinct corporate entities registered',
        icon: Building,
        bgIcon: 'bg-sky-500/10 text-sky-400',
      },
      {
        label: 'WITH PHONE NUMBERS',
        value: metrics.with_phone ?? 0,
        support: 'Inquiries with direct call back numbers',
        icon: Phone,
        bgIcon: 'bg-emerald-500/10 text-emerald-400',
      },
      {
        label: 'CUSTOM INQUIRIES / NOTES',
        value: metrics.with_notes ?? 0,
        support: 'Submissions with booth & package requirements',
        icon: Mail,
        bgIcon: 'bg-purple-500/10 text-purple-400',
      },
    ];
  } else if (isAwardsView) {
    statCards = [
      {
        label: 'TOTAL AWARD NOMINATIONS',
        value: metrics.total ?? 0,
        support: 'All maritime excellence nominations',
        icon: Trophy,
        bgIcon: 'bg-purple-500/10 text-purple-400',
      },
      {
        label: 'PARTICIPATING ORGS',
        value: metrics.unique_orgs ?? 0,
        support: 'Nominees & nominating organizations',
        icon: Building,
        bgIcon: 'bg-sky-500/10 text-sky-400',
      },
      {
        label: 'VERIFIED CONTACTS',
        value: metrics.with_phone ?? 0,
        support: 'Nominations with direct phone lines',
        icon: Phone,
        bgIcon: 'bg-emerald-500/10 text-emerald-400',
      },
      {
        label: 'SUBMISSION CITATIONS',
        value: metrics.with_notes ?? 0,
        support: 'Nominations with entry justifications',
        icon: Mail,
        bgIcon: 'bg-amber-500/10 text-amber-400',
      },
    ];
  } else {
    statCards = [
      {
        label: isDelegateView ? 'TOTAL DELEGATES' : 'TOTAL REGISTRATIONS',
        value: metrics.total ?? 0,
        support: isDelegateView ? 'All summit attendee records' : 'All attendee and partner entries',
        icon: isDelegateView ? UserCheck : ClipboardList,
        bgIcon: 'bg-sky-500/10 text-sky-400',
      },
      {
        label: 'PENDING REVIEW',
        value: metrics.pending ?? 0,
        support: 'Awaiting administrative verification',
        icon: Clock,
        bgIcon: 'bg-amber-500/10 text-amber-400',
      },
      {
        label: 'APPROVED ATTENDEES',
        value: metrics.approved ?? 0,
        support: 'Confirmed summit passes',
        icon: CheckCircle2,
        bgIcon: 'bg-emerald-500/10 text-emerald-400',
      },
      {
        label: 'DECLINED / REJECTED',
        value: metrics.rejected ?? 0,
        support: 'Cancellations or rejected passes',
        icon: XCircle,
        bgIcon: 'bg-rose-500/10 text-rose-400',
      },
    ];
  }

  const exportUrl = `${adminUrls.registrationsExport || '/cms/registrations-export'}?status=${statusFilter}&search=${encodeURIComponent(search)}&type=${currentType}`;
  const totalColumns = (hasApprovalWorkflow ? 6 : 5) + (isAllView ? 1 : 0);

  return (
    <AdminLayout
      title={currentMeta.title}
      subtitle={currentMeta.subtitle}
      headerActions={
        <div className="flex items-center gap-2">
          <a
            href={exportUrl}
            className="px-3 py-1.5 rounded-xl bg-[#112344] hover:bg-[#182F58] border border-[#1E3A68] text-xs font-semibold text-slate-200 flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-[#22C55E]" />
            <span className="hidden sm:inline">Export CSV</span>
          </a>
          <button
            onClick={openAddModal}
            className="px-3 py-1.5 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-[#0A1E3F] text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New {currentType !== 'all' ? currentType.charAt(0).toUpperCase() + currentType.slice(1) : 'Registration'}</span>
          </button>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Category Navigation Bar */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#0A1529] border border-[#152747] rounded-2xl">
          {[
            {
              key: 'delegate',
              label: 'Delegates',
              href: categoryUrls.delegate,
              icon: UserCheck,
              count: metrics.count_delegates ?? 0,
            },
            {
              key: 'partner',
              label: 'Partners',
              href: categoryUrls.partner,
              icon: Handshake,
              count: metrics.count_partners ?? 0,
            },
            {
              key: 'awards',
              label: 'Awards',
              href: categoryUrls.awards,
              icon: Trophy,
              count: metrics.count_awards ?? 0,
            },
            {
              key: 'all',
              label: 'All Records',
              href: categoryUrls.all,
              icon: Layers,
              count: metrics.count_all ?? 0,
            },
          ].map((cat) => {
            const CatIcon = cat.icon;
            const isCurrent = currentType === cat.key;
            return (
              <Link
                key={cat.key}
                href={cat.href}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  isCurrent
                    ? 'bg-[#22C55E] text-[#0A1E3F] shadow-xs'
                    : 'text-slate-300 hover:bg-[#112344] hover:text-white'
                }`}
              >
                <CatIcon className={`w-4 h-4 ${isCurrent ? 'text-[#0A1E3F]' : 'text-slate-400'}`} />
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    isCurrent
                      ? 'bg-[#0A1E3F]/20 text-[#0A1E3F]'
                      : 'bg-[#152747] text-slate-400'
                  }`}
                >
                  {cat.count}
                </span>
              </Link>
            );
          })}
        </div>

        {/* 1. Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="bg-[#0A1529] border border-[#152747] rounded-[18px] p-5 flex flex-col justify-between"
              >
                <div className="flex items-start justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {card.label}
                  </span>
                  <div className={`w-9 h-9 rounded-full ${card.bgIcon} flex items-center justify-center shrink-0`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <div className="text-3xl font-extrabold text-white tracking-tight">
                    {card.value}
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    {card.support}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 2. Filter & Controls Card */}
        <div className="bg-[#0A1529] border border-[#152747] rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Status Filter Tabs (Only shown for Delegates and All Records) */}
            {hasApprovalWorkflow ? (
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { key: 'all', label: 'All Statuses', count: metrics.total ?? 0 },
                  { key: 'pending', label: 'Pending', count: metrics.pending ?? 0 },
                  { key: 'approved', label: 'Approved', count: metrics.approved ?? 0 },
                  { key: 'rejected', label: 'Rejected', count: metrics.rejected ?? 0 },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => handleFilterChange(tab.key)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                      statusFilter === tab.key
                        ? 'bg-[#22C55E] text-[#0A1E3F]'
                        : 'bg-[#070E1B] text-slate-300 hover:bg-[#112344] hover:text-white border border-[#152747]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        statusFilter === tab.key
                          ? 'bg-[#0A1E3F]/20 text-[#0A1E3F]'
                          : 'bg-[#152747] text-slate-400'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="font-semibold text-white">
                  {metrics.total ?? 0} {isPartnerView ? 'Partner Packages / Inquiries' : 'Award Nominations'}
                </span>
                <span className="text-slate-500">•</span>
                <span>Active submissions roster</span>
              </div>
            )}

            {/* Quick Action Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="px-3 py-1.5 rounded-xl bg-[#070E1B] hover:bg-[#112344] border border-[#152747] text-xs font-medium text-slate-300 flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Print registration roster"
              >
                <Printer className="w-3.5 h-3.5 text-slate-400" />
                <span>Print</span>
              </button>
              <button
                onClick={() => router.reload({ preserveScroll: true })}
                className="px-3 py-1.5 rounded-xl bg-[#070E1B] hover:bg-[#112344] border border-[#152747] text-xs font-medium text-slate-300 flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Refresh from database"
              >
                <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
                <span>Refresh</span>
              </button>
            </div>
          </div>

          {/* Search & Sort Bar */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-3 border-t border-[#152747]">
            <form onSubmit={handleSearchSubmit} className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by attendee name, email, organization, pass tier, phone..."
                className="w-full bg-[#070E1B] border border-[#1E3A68] focus:border-[#22C55E] focus:ring-1 focus:ring-[#22C55E] rounded-xl pl-10 pr-20 py-2 text-xs text-white placeholder:text-slate-400 outline-none transition-colors"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-[#112344] hover:bg-[#182F58] text-[11px] font-semibold text-slate-200 cursor-pointer"
              >
                Search
              </button>
            </form>

            <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <ArrowUpDown className="w-3.5 h-3.5" />
                <span>Sort:</span>
              </div>
              <select
                value={filters.sort || 'newest'}
                onChange={(e) => handleSortChange(e.target.value)}
                className="bg-[#070E1B] border border-[#1E3A68] rounded-xl px-2.5 py-1.5 text-xs text-slate-200 outline-none cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>
        </div>

        {/* 3. Registrations Table */}
        <div className="bg-[#0A1529] border border-[#152747] rounded-2xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#152747] bg-[#081120] text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">
                    {isPartnerView ? 'Partner Contact' : isAwardsView ? 'Nominee / Contact' : 'Attendee / Contact'}
                  </th>
                  <th className="py-3 px-4">Organization / Role</th>
                  {isAllView && <th className="py-3 px-4">Category</th>}
                  <th className="py-3 px-4">
                    {isPartnerView ? 'Partner Tier' : isAwardsView ? 'Award Category' : 'Pass Tier'}
                  </th>
                  {hasApprovalWorkflow && <th className="py-3 px-4">Status</th>}
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#152747]/60 text-xs">
                {registrations.data.length === 0 ? (
                  <tr>
                    <td colSpan={totalColumns} className="py-12 text-center text-slate-400">
                      <Layers className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                      <div className="font-semibold text-slate-300">No {currentType !== 'all' ? currentType : ''} registrations found</div>
                      <div className="text-xs text-slate-400 mt-0.5">Try adjusting your filters or search terms</div>
                    </td>
                  </tr>
                ) : (
                  registrations.data.map((reg) => (
                    <tr
                      key={reg.id}
                      className="hover:bg-[#0E1E38] transition-colors"
                    >
                      {/* Date */}
                      <td className="py-3 px-4 text-slate-400 font-mono text-[11px] whitespace-nowrap">
                        {reg.created_at ? new Date(reg.created_at).toLocaleDateString() : 'N/A'}
                      </td>

                      {/* Attendee Name & Contact */}
                      <td className="py-3 px-4">
                        <div className="font-semibold text-white">{reg.full_name}</div>
                        <div className="text-[11px] text-slate-400 font-mono flex items-center gap-1.5 mt-0.5">
                          <span>{reg.email}</span>
                          {reg.phone && <span>• {reg.phone}</span>}
                        </div>
                      </td>

                      {/* Organization & Designation */}
                      <td className="py-3 px-4">
                        <div className="text-slate-200 font-medium">{reg.organization || '—'}</div>
                        {reg.designation && (
                          <div className="text-[11px] text-slate-400">{reg.designation}</div>
                        )}
                      </td>

                      {/* Category Badge (Shown in All Records view) */}
                      {isAllView && (
                        <td className="py-3 px-4 whitespace-nowrap">
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg text-[10px] font-semibold uppercase tracking-wider bg-[#070E1B] border border-[#1E3A68]">
                            {reg.type === 'sponsor' || reg.type === 'partner' ? (
                              <>
                                <Handshake className="w-3 h-3 text-amber-400" />
                                <span className="text-amber-300">Partner</span>
                              </>
                            ) : reg.type === 'awards' || reg.type === 'award' ? (
                              <>
                                <Trophy className="w-3 h-3 text-purple-400" />
                                <span className="text-purple-300">Awards</span>
                              </>
                            ) : (
                              <>
                                <UserCheck className="w-3 h-3 text-sky-400" />
                                <span className="text-sky-300">{reg.type === 'speaker' ? 'Speaker' : 'Delegate'}</span>
                              </>
                            )}
                          </span>
                        </td>
                      )}

                      {/* Pass / Tier */}
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className="px-2 py-0.5 rounded-lg bg-[#112344] text-slate-300 text-[11px] font-medium border border-[#1E3A68]">
                          {reg.pass_tier}
                        </span>
                      </td>

                      {/* Status Badge (Only for approval-workflow categories, i.e. Delegates) */}
                      {hasApprovalWorkflow && (
                        <td className="py-3 px-4 whitespace-nowrap">
                          {isDelegate(reg) ? (
                            <span
                              className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                                reg.status === 'approved'
                                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                  : reg.status === 'pending'
                                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                  : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  reg.status === 'approved'
                                    ? 'bg-emerald-400'
                                    : reg.status === 'pending'
                                    ? 'bg-amber-400'
                                    : 'bg-rose-400'
                                }`}
                              />
                              {reg.status}
                            </span>
                          ) : (
                            <span className="text-slate-500 text-[11px]">—</span>
                          )}
                        </td>
                      )}

                      {/* Actions: ONLY delegates require accept/reject, view, delete. Others only view and delete */}
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* View Modal (All categories) */}
                          <button
                            onClick={() => setSelectedReg(reg)}
                            className="p-1.5 rounded-lg bg-[#112344] hover:bg-[#182F58] text-slate-300 hover:text-white transition-colors cursor-pointer"
                            title="View full registration details"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>

                          {/* Quick Approve (ONLY delegates require accept/reject) */}
                          {isDelegate(reg) && reg.status !== 'approved' && (
                            <button
                              onClick={() => handleUpdateStatus(reg.id, 'approved')}
                              className="p-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition-colors cursor-pointer"
                              title="Approve pass"
                            >
                              <UserCheck className="w-3.5 h-3.5" />
                            </button>
                          )}

                          {/* Quick Reject (ONLY delegates require accept/reject) */}
                          {isDelegate(reg) && reg.status !== 'rejected' && (
                            <button
                              onClick={() => handleUpdateStatus(reg.id, 'rejected')}
                              className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors cursor-pointer"
                              title="Reject registration"
                            >
                              <UserX className="w-3.5 h-3.5" />
                            </button>
                          )}

                          {/* Delete (All categories) */}
                          {canDelete && (
                            <button
                              onClick={() => handleDelete(reg.id, reg.full_name)}
                              className="p-1.5 rounded-lg bg-[#070E1B] hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 transition-colors cursor-pointer"
                              title="Delete entry"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          {registrations.links && registrations.links.length > 3 && (
            <div className="p-4 border-t border-[#152747] flex items-center justify-between text-xs text-slate-400">
              <div>
                Showing {registrations.from || 0} to {registrations.to || 0} of {registrations.total} entries
              </div>
              <div className="flex items-center gap-1">
                {registrations.links.map((link, idx) => (
                  <button
                    key={idx}
                    onClick={() => link.url && router.visit(link.url)}
                    disabled={!link.url}
                    dangerouslySetInnerHTML={{ __html: link.label }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                      link.active
                        ? 'bg-[#22C55E] text-[#0A1E3F]'
                        : link.url
                        ? 'bg-[#070E1B] text-slate-300 hover:bg-[#112344]'
                        : 'opacity-30 cursor-not-allowed'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 4. Detail View Modal */}
      {selectedReg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="bg-[#0A1529] border border-[#152747] rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="p-5 border-b border-[#152747] flex items-center justify-between bg-[#081120]">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#22C55E]">
                  Registration Ref #{String(selectedReg.id).padStart(5, '0')}
                </span>
                <h3 className="text-lg font-bold text-white mt-0.5">{selectedReg.full_name}</h3>
              </div>
              <button
                onClick={() => setSelectedReg(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#112344] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="bg-[#070E1B] p-3 rounded-xl border border-[#152747]">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Category</div>
                  <div className="text-xs font-bold text-white mt-1 capitalize">
                    {selectedReg.type === 'sponsor' || selectedReg.type === 'partner'
                      ? 'Partner'
                      : selectedReg.type === 'awards' || selectedReg.type === 'award'
                      ? 'Awards'
                      : selectedReg.type === 'speaker'
                      ? 'Speaker'
                      : 'Delegate'}
                  </div>
                </div>

                <div className="bg-[#070E1B] p-3 rounded-xl border border-[#152747]">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {selectedReg.type === 'sponsor' || selectedReg.type === 'partner'
                      ? 'Partner Tier'
                      : selectedReg.type === 'awards' || selectedReg.type === 'award'
                      ? 'Award Category'
                      : 'Pass Tier'}
                  </div>
                  <div className="text-xs font-bold text-white mt-1 truncate">{selectedReg.pass_tier}</div>
                </div>

                {isDelegate(selectedReg) ? (
                  <div className="bg-[#070E1B] p-3 rounded-xl border border-[#152747] col-span-2 sm:col-span-1">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Status</div>
                    <div className="mt-1">
                      <span
                        className={`text-xs font-bold uppercase px-2 py-0.5 rounded-full ${
                          selectedReg.status === 'approved'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : selectedReg.status === 'pending'
                            ? 'bg-amber-500/20 text-amber-300'
                            : 'bg-rose-500/20 text-rose-300'
                        }`}
                      >
                        {selectedReg.status}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="bg-[#070E1B] p-3 rounded-xl border border-[#152747] col-span-2 sm:col-span-1">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Submitted On</div>
                    <div className="text-xs font-medium text-slate-300 mt-1">
                      {selectedReg.created_at ? new Date(selectedReg.created_at).toLocaleDateString() : 'N/A'}
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-3 bg-[#070E1B] p-4 rounded-xl border border-[#152747]">
                <div className="flex items-center gap-2 text-slate-300">
                  <Mail className="w-4 h-4 text-[#22C55E]" />
                  <span className="font-semibold text-white select-all">{selectedReg.email}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Phone className="w-4 h-4 text-[#22C55E]" />
                  <span>{selectedReg.phone || 'No phone number provided'}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Building className="w-4 h-4 text-[#22C55E]" />
                  <span>
                    {selectedReg.organization} {selectedReg.designation ? `(${selectedReg.designation})` : ''}
                  </span>
                </div>
                {selectedReg.industry && (
                  <div className="flex items-center gap-2 text-slate-300">
                    <Tag className="w-4 h-4 text-[#22C55E]" />
                    <span>Industry Sector: {selectedReg.industry}</span>
                  </div>
                )}
              </div>

              {selectedReg.message && (
                <div className="bg-[#070E1B] p-4 rounded-xl border border-[#152747]">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    {isDelegate(selectedReg) ? 'Attendee Inquiry / Requirements' : 'Inquiry / Submission Notes'}
                  </div>
                  <p className="text-slate-200 leading-relaxed italic whitespace-pre-wrap">
                    "{selectedReg.message}"
                  </p>
                </div>
              )}

              <div className="text-[11px] text-slate-400 pt-1">
                Submitted on {new Date(selectedReg.created_at).toLocaleString()}
              </div>
            </div>

            {/* Modal Actions: Delegates have Accept/Reject/Set Pending + Close. Others have Delete + Close */}
            <div className="p-4 bg-[#081120] border-t border-[#152747] flex items-center justify-between gap-3">
              {isDelegate(selectedReg) ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleUpdateStatus(selectedReg.id, 'approved')}
                    disabled={selectedReg.status === 'approved'}
                    className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Approve</span>
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(selectedReg.id, 'pending')}
                    disabled={selectedReg.status === 'pending'}
                    className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-40 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>Set Pending</span>
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(selectedReg.id, 'rejected')}
                    disabled={selectedReg.status === 'rejected'}
                    className="px-3 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-600 disabled:opacity-40 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Decline</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  {canDelete && (
                    <button
                      onClick={() => {
                        const id = selectedReg.id;
                        const name = selectedReg.full_name;
                        handleDelete(id, name);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete Entry</span>
                    </button>
                  )}
                </div>
              )}

              <button
                onClick={() => setSelectedReg(null)}
                className="px-3 py-1.5 rounded-xl bg-[#112344] hover:bg-[#182F58] text-xs font-semibold text-slate-300 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. Add Manual Registration Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="bg-[#0A1529] border border-[#152747] rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            <div className="p-5 border-b border-[#152747] flex items-center justify-between bg-[#081120]">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Create On-Site / Manual Registration
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="p-6 space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={addForm.data.full_name}
                    onChange={(e) => addForm.setData('full_name', e.target.value)}
                    placeholder="e.g. Admiral K. Sharma"
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={addForm.data.email}
                    onChange={(e) => addForm.setData('email', e.target.value)}
                    placeholder="sharma@maritime.org"
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={addForm.data.phone}
                    onChange={(e) => addForm.setData('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">Organization *</label>
                  <input
                    type="text"
                    required
                    value={addForm.data.organization}
                    onChange={(e) => addForm.setData('organization', e.target.value)}
                    placeholder="Shipping Corporation of India"
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">Designation</label>
                  <input
                    type="text"
                    value={addForm.data.designation}
                    onChange={(e) => addForm.setData('designation', e.target.value)}
                    placeholder="Executive Director"
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2 text-white outline-none focus:border-[#22C55E]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">Pass Tier</label>
                  <select
                    value={addForm.data.pass_tier}
                    onChange={(e) => addForm.setData('pass_tier', e.target.value)}
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2 text-white outline-none focus:border-[#22C55E] cursor-pointer"
                  >
                    <option value="Standard Delegate Pass">Standard Delegate Pass</option>
                    <option value="VIP Executive Pass">VIP Executive Pass</option>
                    <option value="Speaker Pass">Speaker Pass</option>
                    <option value="Partner Tier">Partner Tier</option>
                    <option value="Startup Pitch">Startup Pitch</option>
                    <option value="Awards Entry Pass">Awards Entry Pass</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">Category Type</label>
                  <select
                    value={addForm.data.type}
                    onChange={(e) => addForm.setData('type', e.target.value)}
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2 text-white outline-none focus:border-[#22C55E] cursor-pointer"
                  >
                    <option value="delegate">Delegate</option>
                    <option value="speaker">Speaker</option>
                    <option value="sponsor">Partner</option>
                    <option value="awards">Awards</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">Initial Status</label>
                  <select
                    value={addForm.data.status}
                    onChange={(e) => addForm.setData('status', e.target.value)}
                    className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl px-3 py-2 text-white outline-none focus:border-[#22C55E] cursor-pointer"
                  >
                    <option value="approved">Approved</option>
                    <option value="pending">Pending</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-400 mb-1">Notes / Message</label>
                <textarea
                  rows={2}
                  value={addForm.data.message}
                  onChange={(e) => addForm.setData('message', e.target.value)}
                  placeholder="Special accommodations, VIP escort, partner requirements, awards category..."
                  className="w-full bg-[#070E1B] border border-[#1E3A68] rounded-xl p-3 text-white outline-none focus:border-[#22C55E]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[#112344] text-slate-300 hover:text-white font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={addForm.processing}
                  className="px-4 py-2 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-[#0A1E3F] font-bold disabled:opacity-50 cursor-pointer"
                >
                  {addForm.processing ? 'Saving...' : 'Save Registration'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
