import { useState } from 'react';
import { 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Search, 
  Filter, 
  Eye, 
  Download,
  ChevronDown 
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';
import type { TimesheetSubmission } from '../types/timesheet';

// Mock data - replace with actual API data
const mockSubmissions: TimesheetSubmission[] = [
  {
    id: '1',
    period: 'February 2026 - 1st Half',
    dateRange: 'Feb 1 - Feb 14, 2026',
    projects: ['PROJ-001', 'PROJ-002'],
    totalHours: 112,
    submittedDate: 'Feb 14, 2026',
    status: 'approved'
  },
  {
    id: '2',
    period: 'January 2026 - 2nd Half',
    dateRange: 'Jan 16 - Jan 31, 2026',
    projects: ['PROJ-001', 'PROJ-003'],
    totalHours: 120,
    submittedDate: 'Jan 31, 2026',
    status: 'approved'
  },
  {
    id: '3',
    period: 'January 2026 - 1st Half',
    dateRange: 'Jan 1 - Jan 15, 2026',
    projects: ['PROJ-001', 'PROJ-002'],
    totalHours: 96,
    submittedDate: 'Jan 15, 2026',
    status: 'approved'
  },
  {
    id: '4',
    period: 'December 2025 - 2nd Half',
    dateRange: 'Dec 16 - Dec 31, 2025',
    projects: ['PROJ-001', 'PROJ-004'],
    totalHours: 104,
    submittedDate: 'Dec 31, 2025',
    status: 'approved'
  },
  {
    id: '5',
    period: 'December 2025 - 1st Half',
    dateRange: 'Dec 1 - Dec 15, 2025',
    projects: ['PROJ-002', 'PROJ-003'],
    totalHours: 88,
    submittedDate: 'Dec 15, 2025',
    status: 'rejected'
  }
];

export function History() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [submissions] = useState<TimesheetSubmission[]>(mockSubmissions);

  // Calculate summary statistics
  const totalSubmissions = submissions.length;
  const approvedSubmissions = submissions.filter(s => s.status === 'approved');
  const rejectedSubmissions = submissions.filter(s => s.status === 'rejected');
  const totalApprovedHours = approvedSubmissions.reduce((sum, s) => sum + s.totalHours, 0);
  const approvalRate = Math.round((approvedSubmissions.length / totalSubmissions) * 100);

  // Filter submissions
  const filteredSubmissions = submissions.filter(submission => {
    const matchesSearch = submission.period.toLowerCase().includes(searchQuery.toLowerCase()) ||
      submission.projects.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || submission.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <div className="p-6">
        <div className="max-w-[1600px] mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-[32px] font-semibold text-[#1a1a1a] mb-2">Timesheet History</h1>
            <p className="text-[#6a6d70] text-[15px]">View and download your past timesheet submissions</p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="p-6 bg-white border border-[#e0e0e0] rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div className="text-[#6a6d70] text-[14px] font-medium">Total Submissions</div>
                <Calendar className="w-5 h-5 text-[#6a6d70]" />
              </div>
              <div className="text-[32px] font-semibold text-[#1a1a1a] mb-1">{totalSubmissions}</div>
              <div className="text-[#6a6d70] text-[13px]">All time</div>
            </Card>

            <Card className="p-6 bg-white border border-[#e0e0e0] rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div className="text-[#6a6d70] text-[14px] font-medium">Approved</div>
                <CheckCircle2 className="w-5 h-5 text-[#16a34a]" />
              </div>
              <div className="text-[32px] font-semibold text-[#16a34a] mb-1">{approvedSubmissions.length}</div>
              <div className="text-[#6a6d70] text-[13px]">{approvalRate}% approval rate</div>
            </Card>

            <Card className="p-6 bg-white border border-[#e0e0e0] rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div className="text-[#6a6d70] text-[14px] font-medium">Rejected</div>
                <XCircle className="w-5 h-5 text-[#dc2626]" />
              </div>
              <div className="text-[32px] font-semibold text-[#dc2626] mb-1">{rejectedSubmissions.length}</div>
              <div className="text-[#6a6d70] text-[13px]">Needs resubmission</div>
            </Card>

            <Card className="p-6 bg-white border border-[#e0e0e0] rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div className="text-[#6a6d70] text-[14px] font-medium">Total Hours</div>
                <Clock className="w-5 h-5 text-[#6a6d70]" />
              </div>
              <div className="text-[32px] font-semibold text-[#1a1a1a] mb-1">{totalApprovedHours}h</div>
              <div className="text-[#6a6d70] text-[13px]">Approved hours</div>
            </Card>
          </div>

          {/* Filters and Search */}
          <Card className="p-6 bg-white border border-[#e0e0e0] rounded-lg">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#6a6d70]" />
                <Input
                  placeholder="Search by period or project..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-10 border-[#e0e0e0] text-[14px]"
                />
              </div>
              <div className="flex gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[180px] h-10 border-[#e0e0e0] text-[14px]">
                    <SelectValue placeholder="All Statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
                <Button 
                  variant="outline" 
                  className="h-10 border-[#e0e0e0] text-[14px] px-4"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#e0e0e0]">
                    <th className="text-left py-3 px-4 text-[13px] font-semibold text-[#6a6d70] uppercase tracking-wide">
                      Period
                    </th>
                    <th className="text-left py-3 px-4 text-[13px] font-semibold text-[#6a6d70] uppercase tracking-wide">
                      Date Range
                    </th>
                    <th className="text-left py-3 px-4 text-[13px] font-semibold text-[#6a6d70] uppercase tracking-wide">
                      Projects
                    </th>
                    <th className="text-left py-3 px-4 text-[13px] font-semibold text-[#6a6d70] uppercase tracking-wide">
                      Total Hours
                    </th>
                    <th className="text-left py-3 px-4 text-[13px] font-semibold text-[#6a6d70] uppercase tracking-wide">
                      Submitted
                    </th>
                    <th className="text-left py-3 px-4 text-[13px] font-semibold text-[#6a6d70] uppercase tracking-wide">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 text-[13px] font-semibold text-[#6a6d70] uppercase tracking-wide">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSubmissions.map((submission) => (
                    <tr 
                      key={submission.id}
                      className="border-b border-[#e0e0e0] hover:bg-[#f8f8f8] transition-colors"
                    >
                      <td className="py-4 px-4">
                        <div className="text-[14px] font-medium text-[#1a1a1a]">
                          {submission.period}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-[14px] text-[#6a6d70]">
                          {submission.dateRange}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex gap-1.5 flex-wrap">
                          {submission.projects.map((project) => (
                            <Badge 
                              key={project}
                              variant="secondary"
                              className="bg-[#f3f4f6] text-[#4b5563] text-[12px] font-medium px-2 py-0.5 rounded"
                            >
                              {project}
                            </Badge>
                          ))}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-[14px] font-medium text-[#1a1a1a]">
                          {submission.totalHours}h
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-[14px] text-[#6a6d70]">
                          {submission.submittedDate}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        {submission.status === 'approved' ? (
                          <Badge 
                            variant="secondary"
                            className="bg-[#dcfce7] text-[#16a34a] hover:bg-[#dcfce7] text-[13px] font-medium px-2.5 py-1 rounded-md flex items-center gap-1.5 w-fit"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Approved
                          </Badge>
                        ) : (
                          <Badge 
                            variant="secondary"
                            className="bg-[#fee2e2] text-[#dc2626] hover:bg-[#fee2e2] text-[13px] font-medium px-2.5 py-1 rounded-md flex items-center gap-1.5 w-fit"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            Rejected
                          </Badge>
                        )}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 px-3 text-[#6a6d70] hover:text-[#1a1a1a] hover:bg-[#f3f4f6]"
                          >
                            <Eye className="w-4 h-4 mr-1.5" />
                            <span className="text-[13px]">View</span>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-[#6a6d70] hover:text-[#1a1a1a] hover:bg-[#f3f4f6]"
                          >
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredSubmissions.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-[#6a6d70] text-[15px]">No submissions found matching your criteria</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
