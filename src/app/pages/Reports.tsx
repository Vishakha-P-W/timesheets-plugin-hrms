import { useState } from 'react';
import { format, startOfMonth, endOfMonth, subMonths } from 'date-fns';
import {
  Calendar,
  Download,
  Filter,
  Clock,
  TrendingUp,
  FileText,
  BarChart3,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// Mock data for reports
const mockChargeCodeData = [
  { code: 'PROJ-001', name: 'Website Redesign', hours: 84 },
  { code: 'PROJ-002', name: 'Mobile App Development', hours: 62 },
  { code: 'PROJ-003', name: 'Database Migration', hours: 48 },
  { code: 'ADMIN-001', name: 'Admin & Meetings', hours: 24 },
  { code: 'TRAIN-001', name: 'Training & Development', hours: 16 },
];

const mockMonthlyData = [
  { month: 'Sep', hours: 168, leave: 16 },
  { month: 'Oct', hours: 176, leave: 8 },
  { month: 'Nov', hours: 160, leave: 24 },
  { month: 'Dec', hours: 144, leave: 32 },
  { month: 'Jan', hours: 168, leave: 16 },
  { month: 'Feb', hours: 156, leave: 20 },
];

const mockProjectSummary = [
  { project: 'Website Redesign', hours: 84, percentage: 35.7 },
  { project: 'Mobile App', hours: 62, percentage: 26.4 },
  { project: 'Database Migration', hours: 48, percentage: 20.4 },
  { project: 'Admin', hours: 24, percentage: 10.2 },
  { project: 'Training', hours: 16, percentage: 6.8 },
];

const COLORS = ['#6b5b7a', '#8b7a99', '#a89db5', '#c5bfd1', '#e0dae6'];

export function Reports() {
  const [dateRange, setDateRange] = useState({
    start: format(startOfMonth(subMonths(new Date(), 2)), 'yyyy-MM-dd'),
    end: format(endOfMonth(new Date()), 'yyyy-MM-dd'),
  });

  const totalHours = mockChargeCodeData.reduce((sum, item) => sum + item.hours, 0);
  const avgHoursPerWeek = (totalHours / 12).toFixed(1);
  const totalProjects = mockChargeCodeData.length;

  const handleExport = () => {
    alert('Exporting report data to CSV...');
  };

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <div className="p-6">
        <div className="max-w-[1600px] mx-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl text-[#32363a] mb-2">Reports & Analytics</h1>
            <p className="text-[#6a6d70]">
              View your time allocation and project summaries
            </p>
          </div>

          {/* Filters Bar */}
          <div className="bg-white rounded shadow-sm p-4 mb-6 border border-[#e0e0e0]">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#6a6d70]" />
                  <span className="text-sm text-[#6a6d70]">Date Range:</span>
                </div>
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) =>
                    setDateRange({ ...dateRange, start: e.target.value })
                  }
                  className="px-3 py-2 border border-[#d0d0d0] rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#c8bfd4]"
                />
                <span className="text-[#6a6d70]">to</span>
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                  className="px-3 py-2 border border-[#d0d0d0] rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#c8bfd4]"
                />
              </div>

              <button
                onClick={handleExport}
                className="flex items-center gap-2 px-4 py-2 bg-[#6b5b7a] text-white rounded hover:bg-[#5a4a69] transition-colors font-medium shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Export Report</span>
              </button>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded shadow-sm p-5 border border-[#e0e0e0]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#6a6d70]">Total Hours</span>
                <Clock className="w-5 h-5 text-[#8b7a99]" />
              </div>
              <div className="text-3xl font-semibold text-[#32363a]">{totalHours}h</div>
              <div className="text-xs text-[#6a6d70] mt-1">Last 3 months</div>
            </div>

            <div className="bg-white rounded shadow-sm p-5 border border-[#e0e0e0]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#6a6d70]">Avg/Week</span>
                <TrendingUp className="w-5 h-5 text-[#8b7a99]" />
              </div>
              <div className="text-3xl font-semibold text-[#32363a]">
                {avgHoursPerWeek}h
              </div>
              <div className="text-xs text-[#6a6d70] mt-1">Weekly average</div>
            </div>

            <div className="bg-white rounded shadow-sm p-5 border border-[#e0e0e0]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#6a6d70]">Active Projects</span>
                <FileText className="w-5 h-5 text-[#8b7a99]" />
              </div>
              <div className="text-3xl font-semibold text-[#32363a]">
                {totalProjects}
              </div>
              <div className="text-xs text-[#6a6d70] mt-1">Charge codes used</div>
            </div>

            <div className="bg-white rounded shadow-sm p-5 border border-[#e0e0e0]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#6a6d70]">Utilization</span>
                <BarChart3 className="w-5 h-5 text-[#8b7a99]" />
              </div>
              <div className="text-3xl font-semibold text-[#32363a]">87%</div>
              <div className="text-xs text-[#6a6d70] mt-1">Billable hours</div>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Bar Chart - Monthly Hours */}
            <div className="bg-white rounded shadow-sm p-6 border border-[#e0e0e0]">
              <h3 className="text-lg font-semibold text-[#32363a] mb-4">
                Monthly Hours Trend
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={mockMonthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" stroke="#6a6d70" />
                  <YAxis stroke="#6a6d70" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e0e0e0',
                      borderRadius: '4px',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="hours" fill="#6b5b7a" name="Work Hours" />
                  <Bar dataKey="leave" fill="#c5bfd1" name="Leave Hours" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Pie Chart - Project Distribution */}
            <div className="bg-white rounded shadow-sm p-6 border border-[#e0e0e0]">
              <h3 className="text-lg font-semibold text-[#32363a] mb-4">
                Time by Project
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={mockProjectSummary}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percentage }) => `${name} (${percentage}%)`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="hours"
                  >
                    {mockProjectSummary.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e0e0e0',
                      borderRadius: '4px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Detailed Table */}
          <div className="bg-white rounded shadow-sm border border-[#e0e0e0] overflow-hidden">
            <div className="p-6 border-b border-[#e0e0e0]">
              <h3 className="text-lg font-semibold text-[#32363a]">
                Hours by Charge Code
              </h3>
              <p className="text-sm text-[#6a6d70] mt-1">
                Detailed breakdown of time allocation
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#fafafa] border-b border-[#e0e0e0]">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-[#32363a]">
                      Charge Code
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-[#32363a]">
                      Description
                    </th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-[#32363a]">
                      Total Hours
                    </th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-[#32363a]">
                      Percentage
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-semibold text-[#32363a]">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {mockChargeCodeData.map((item, index) => (
                    <tr
                      key={item.code}
                      className={`border-b border-[#f0f0f0] ${
                        index % 2 === 0 ? 'bg-white' : 'bg-[#fcfcfc]'
                      }`}
                    >
                      <td className="px-6 py-4 text-sm font-medium text-[#32363a]">
                        {item.code}
                      </td>
                      <td className="px-6 py-4 text-sm text-[#6a6d70]">
                        {item.name}
                      </td>
                      <td className="px-6 py-4 text-sm text-right text-[#32363a] font-medium">
                        {item.hours}h
                      </td>
                      <td className="px-6 py-4 text-sm text-right text-[#6a6d70]">
                        {((item.hours / totalHours) * 100).toFixed(1)}%
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#f0f7f0] text-[#4a7c59] border border-[#b8d4bc]">
                          Approved
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-[#f9f8fb] border-t-2 border-[#e0dae6]">
                  <tr>
                    <td
                      colSpan={2}
                      className="px-6 py-4 text-sm font-semibold text-[#6b5b7a]"
                    >
                      Total
                    </td>
                    <td className="px-6 py-4 text-sm text-right font-semibold text-[#6b5b7a]">
                      {totalHours}h
                    </td>
                    <td className="px-6 py-4 text-sm text-right font-semibold text-[#6b5b7a]">
                      100%
                    </td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
