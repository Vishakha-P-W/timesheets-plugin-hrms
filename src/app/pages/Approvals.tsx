import { useState } from 'react';
import { format } from 'date-fns';
import {
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  Search,
  Filter,
  Users,
  Calendar,
  AlertCircle,
  FileText,
} from 'lucide-react';

interface TimesheetApproval {
  id: string;
  employeeName: string;
  employeeId: string;
  period: string;
  periodStart: string;
  periodEnd: string;
  totalHours: number;
  status: 'pending' | 'approved' | 'rejected';
  submittedDate: string;
  projects: string[];
}

// Mock data for approvals
const mockApprovals: TimesheetApproval[] = [
  {
    id: 'ts001',
    employeeName: 'Sarah Johnson',
    employeeId: 'EMP-1234',
    period: 'February 2026 - 1st Half',
    periodStart: '2026-02-01',
    periodEnd: '2026-02-14',
    totalHours: 112,
    status: 'pending',
    submittedDate: '2026-02-14',
    projects: ['PROJ-001', 'PROJ-002', 'ADMIN-001'],
  },
  {
    id: 'ts002',
    employeeName: 'Michael Chen',
    employeeId: 'EMP-1235',
    period: 'February 2026 - 1st Half',
    periodStart: '2026-02-01',
    periodEnd: '2026-02-14',
    totalHours: 96,
    status: 'pending',
    submittedDate: '2026-02-14',
    projects: ['PROJ-002', 'PROJ-003'],
  },
  {
    id: 'ts003',
    employeeName: 'Emily Rodriguez',
    employeeId: 'EMP-1236',
    period: 'February 2026 - 1st Half',
    periodStart: '2026-02-01',
    periodEnd: '2026-02-14',
    totalHours: 104,
    status: 'pending',
    submittedDate: '2026-02-13',
    projects: ['PROJ-001', 'TRAIN-001'],
  },
  {
    id: 'ts004',
    employeeName: 'David Kim',
    employeeId: 'EMP-1237',
    period: 'February 2026 - 1st Half',
    periodStart: '2026-02-01',
    periodEnd: '2026-02-14',
    totalHours: 88,
    status: 'pending',
    submittedDate: '2026-02-14',
    projects: ['PROJ-003', 'SUPPORT-001', 'ADMIN-001'],
  },
  {
    id: 'ts005',
    employeeName: 'Jessica Martinez',
    employeeId: 'EMP-1238',
    period: 'January 2026 - 2nd Half',
    periodStart: '2026-01-15',
    periodEnd: '2026-01-31',
    totalHours: 136,
    status: 'approved',
    submittedDate: '2026-01-31',
    projects: ['PROJ-001', 'PROJ-002'],
  },
  {
    id: 'ts006',
    employeeName: 'Robert Taylor',
    employeeId: 'EMP-1239',
    period: 'January 2026 - 2nd Half',
    periodStart: '2026-01-15',
    periodEnd: '2026-01-31',
    totalHours: 120,
    status: 'approved',
    submittedDate: '2026-01-31',
    projects: ['PROJ-003', 'ADMIN-001'],
  },
];

export function Approvals() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');
  const [selectedTimesheets, setSelectedTimesheets] = useState<string[]>([]);
  const [approvals, setApprovals] = useState<TimesheetApproval[]>(mockApprovals);

  const filteredApprovals = approvals.filter((approval) => {
    const matchesSearch =
      approval.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      approval.employeeId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || approval.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const pendingCount = approvals.filter((a) => a.status === 'pending').length;
  const approvedCount = approvals.filter((a) => a.status === 'approved').length;
  const totalHoursPending = approvals
    .filter((a) => a.status === 'pending')
    .reduce((sum, a) => sum + a.totalHours, 0);

  const handleApprove = (id: string) => {
    setApprovals((prev) =>
      prev.map((approval) =>
        approval.id === id ? { ...approval, status: 'approved' as const } : approval
      )
    );
    setSelectedTimesheets((prev) => prev.filter((tsId) => tsId !== id));
  };

  const handleReject = (id: string) => {
    setApprovals((prev) =>
      prev.map((approval) =>
        approval.id === id ? { ...approval, status: 'rejected' as const } : approval
      )
    );
    setSelectedTimesheets((prev) => prev.filter((tsId) => tsId !== id));
  };

  const handleBulkApprove = () => {
    if (selectedTimesheets.length === 0) return;
    setApprovals((prev) =>
      prev.map((approval) =>
        selectedTimesheets.includes(approval.id)
          ? { ...approval, status: 'approved' as const }
          : approval
      )
    );
    setSelectedTimesheets([]);
  };

  const toggleSelectTimesheet = (id: string) => {
    setSelectedTimesheets((prev) =>
      prev.includes(id) ? prev.filter((tsId) => tsId !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    const pendingIds = filteredApprovals
      .filter((a) => a.status === 'pending')
      .map((a) => a.id);
    if (selectedTimesheets.length === pendingIds.length) {
      setSelectedTimesheets([]);
    } else {
      setSelectedTimesheets(pendingIds);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <div className="p-6">
        <div className="max-w-[1600px] mx-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl text-[#32363a] mb-2">Timesheet Approvals</h1>
            <p className="text-[#6a6d70]">Review and approve team member timesheets</p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded shadow-sm p-5 border border-[#e0e0e0]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#6a6d70]">Pending Review</span>
                <Clock className="w-5 h-5 text-[#8b7a99]" />
              </div>
              <div className="text-3xl font-semibold text-[#32363a]">{pendingCount}</div>
              <div className="text-xs text-[#6a6d70] mt-1">Timesheets awaiting approval</div>
            </div>

            <div className="bg-white rounded shadow-sm p-5 border border-[#e0e0e0]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#6a6d70]">Approved</span>
                <CheckCircle className="w-5 h-5 text-[#4a7c59]" />
              </div>
              <div className="text-3xl font-semibold text-[#32363a]">{approvedCount}</div>
              <div className="text-xs text-[#6a6d70] mt-1">This period</div>
            </div>

            <div className="bg-white rounded shadow-sm p-5 border border-[#e0e0e0]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#6a6d70]">Total Hours</span>
                <FileText className="w-5 h-5 text-[#8b7a99]" />
              </div>
              <div className="text-3xl font-semibold text-[#32363a]">{totalHoursPending}h</div>
              <div className="text-xs text-[#6a6d70] mt-1">Pending approval</div>
            </div>

            <div className="bg-white rounded shadow-sm p-5 border border-[#e0e0e0]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#6a6d70]">Team Members</span>
                <Users className="w-5 h-5 text-[#8b7a99]" />
              </div>
              <div className="text-3xl font-semibold text-[#32363a]">{approvals.length}</div>
              <div className="text-xs text-[#6a6d70] mt-1">Direct reports</div>
            </div>
          </div>

          {/* Filters and Search Bar */}
          <div className="bg-white rounded shadow-sm p-4 mb-6 border border-[#e0e0e0]">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6a6d70]" />
                  <input
                    type="text"
                    placeholder="Search by name or employee ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-[#d0d0d0] rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#c8bfd4]"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="px-4 py-2 border border-[#d0d0d0] rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#c8bfd4]"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              {selectedTimesheets.length > 0 && (
                <button
                  onClick={handleBulkApprove}
                  className="flex items-center gap-2 px-4 py-2 bg-[#6b5b7a] text-white rounded hover:bg-[#5a4a69] transition-colors font-medium shadow-sm"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Approve Selected ({selectedTimesheets.length})</span>
                </button>
              )}
            </div>
          </div>

          {/* Alert for Pending Items */}
          {pendingCount > 0 && statusFilter === 'pending' && (
            <div className="mb-6 p-4 bg-[#f9f8fb] border border-[#c8bfd4] rounded flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#6b5b7a] flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-[#6b5b7a] font-medium">
                  You have {pendingCount} timesheet{pendingCount !== 1 ? 's' : ''} pending
                  approval
                </p>
                <p className="text-xs text-[#6a6d70] mt-1">
                  Please review and approve timesheets to ensure timely payroll processing
                </p>
              </div>
            </div>
          )}

          {/* Approvals Table */}
          <div className="bg-white rounded shadow-sm border border-[#e0e0e0] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#fafafa] border-b border-[#e0e0e0]">
                  <tr>
                    <th className="px-4 py-3 text-left">
                      {statusFilter === 'pending' && (
                        <input
                          type="checkbox"
                          checked={
                            selectedTimesheets.length > 0 &&
                            selectedTimesheets.length ===
                              filteredApprovals.filter((a) => a.status === 'pending').length
                          }
                          onChange={toggleSelectAll}
                          className="w-4 h-4 rounded border-[#d0d0d0] text-[#6b5b7a] focus:ring-[#c8bfd4]"
                        />
                      )}
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#32363a]">
                      Employee
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#32363a]">
                      Period
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#32363a]">
                      Projects
                    </th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-[#32363a]">
                      Total Hours
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#32363a]">
                      Submitted
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-[#32363a]">
                      Status
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-[#32363a]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApprovals.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-6 py-12 text-center text-[#6a6d70]">
                        No timesheets found matching your criteria
                      </td>
                    </tr>
                  ) : (
                    filteredApprovals.map((approval, index) => (
                      <tr
                        key={approval.id}
                        className={`border-b border-[#f0f0f0] ${
                          index % 2 === 0 ? 'bg-white' : 'bg-[#fcfcfc]'
                        } hover:bg-[#fafafa] transition-colors`}
                      >
                        <td className="px-4 py-4">
                          {approval.status === 'pending' && (
                            <input
                              type="checkbox"
                              checked={selectedTimesheets.includes(approval.id)}
                              onChange={() => toggleSelectTimesheet(approval.id)}
                              className="w-4 h-4 rounded border-[#d0d0d0] text-[#6b5b7a] focus:ring-[#c8bfd4]"
                            />
                          )}
                        </td>
                        <td className="px-4 py-4">
                          <div>
                            <div className="text-sm font-medium text-[#32363a]">
                              {approval.employeeName}
                            </div>
                            <div className="text-xs text-[#6a6d70]">{approval.employeeId}</div>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="text-sm text-[#32363a]">{approval.period}</div>
                          <div className="text-xs text-[#6a6d70]">
                            {format(new Date(approval.periodStart), 'MMM d')} -{' '}
                            {format(new Date(approval.periodEnd), 'MMM d, yyyy')}
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex flex-wrap gap-1">
                            {approval.projects.slice(0, 2).map((project) => (
                              <span
                                key={project}
                                className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-[#f9f8fb] text-[#6b5b7a] border border-[#e0dae6]"
                              >
                                {project}
                              </span>
                            ))}
                            {approval.projects.length > 2 && (
                              <span className="text-xs text-[#6a6d70]">
                                +{approval.projects.length - 2} more
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <span className="text-sm font-medium text-[#32363a]">
                            {approval.totalHours}h
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2 text-sm text-[#6a6d70]">
                            <Calendar className="w-3.5 h-3.5" />
                            {format(new Date(approval.submittedDate), 'MMM d, yyyy')}
                          </div>
                        </td>
                        <td className="px-4 py-4 text-center">
                          {approval.status === 'pending' && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#f9f8fb] text-[#6b5b7a] border border-[#c8bfd4]">
                              Pending
                            </span>
                          )}
                          {approval.status === 'approved' && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#f0f7f0] text-[#4a7c59] border border-[#b8d4bc]">
                              Approved
                            </span>
                          )}
                          {approval.status === 'rejected' && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#fef3f3] text-[#c1666b] border border-[#e8c4c6]">
                              Rejected
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => alert(`View details for ${approval.employeeName}`)}
                              className="p-1.5 text-[#6a6d70] hover:text-[#6b5b7a] hover:bg-[#f5f5f5] rounded transition-colors"
                              title="View details"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            {approval.status === 'pending' && (
                              <>
                                <button
                                  onClick={() => handleApprove(approval.id)}
                                  className="p-1.5 text-[#4a7c59] hover:bg-[#f0f7f0] rounded transition-colors"
                                  title="Approve"
                                >
                                  <CheckCircle className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleReject(approval.id)}
                                  className="p-1.5 text-[#c1666b] hover:bg-[#fef3f3] rounded transition-colors"
                                  title="Reject"
                                >
                                  <XCircle className="w-4 h-4" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Help Text */}
          <div className="mt-6 p-4 bg-[#f9f8fb] border border-[#e0dae6] rounded">
            <h3 className="text-sm font-semibold text-[#6b5b7a] mb-2">Approval Guidelines:</h3>
            <ul className="text-sm text-[#6a6d70] space-y-1">
              <li>• Review each timesheet for accuracy and completeness</li>
              <li>• Click the eye icon to view detailed timesheet entries</li>
              <li>• Use bulk approve for multiple timesheets with the same period</li>
              <li>• Rejected timesheets will be returned to the employee for revision</li>
              <li>• Timesheets should be approved within 2 business days of submission</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
