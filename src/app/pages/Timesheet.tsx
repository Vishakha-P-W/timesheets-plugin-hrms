import { useState, useMemo, useEffect } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, addDays } from 'date-fns';
import { Send, AlertCircle, CheckCircle, Coffee } from 'lucide-react';
import { PeriodSelector } from '../components/PeriodSelector';
import { TimesheetGrid } from '../components/TimesheetGrid';
import { StatusBadge } from '../components/StatusBadge';
import {
  Timesheet,
  TimesheetRow,
  ChargeCode,
  TimesheetStatus,
  DayEntry,
} from '../types/timesheet';

// Mock charge codes
const CHARGE_CODES: ChargeCode[] = [
  { id: 'cc1', code: 'PROJ-001', description: 'Website Redesign' },
  { id: 'cc2', code: 'PROJ-002', description: 'Mobile App Development' },
  { id: 'cc3', code: 'PROJ-003', description: 'Database Migration' },
  { id: 'cc4', code: 'ADMIN-001', description: 'Admin & Meetings' },
  { id: 'cc5', code: 'TRAIN-001', description: 'Training & Development' },
  { id: 'cc6', code: 'SUPPORT-001', description: 'Client Support' },
];

export function TimesheetPage() {
  const currentDate = new Date();
  const [selectedPeriod, setSelectedPeriod] = useState<string>('1st-half');
  const [timesheetStatus, setTimesheetStatus] = useState<TimesheetStatus>('draft');
  const [rows, setRows] = useState<TimesheetRow[]>([
    {
      id: 'row1',
      chargeCodeId: 'cc1',
      entries: [],
    },
  ]);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  // Calculate dates based on selected period
  const dates = useMemo(() => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);

    if (selectedPeriod === '1st-half') {
      // Days 1-14
      return eachDayOfInterval({
        start: monthStart,
        end: addDays(monthStart, 13),
      }).map((date) => format(date, 'yyyy-MM-dd'));
    } else if (selectedPeriod === '2nd-half') {
      // Days 15-end
      return eachDayOfInterval({
        start: addDays(monthStart, 14),
        end: monthEnd,
      }).map((date) => format(date, 'yyyy-MM-dd'));
    } else {
      // Past timesheets - show previous fortnight as example
      const prevStart = addDays(monthStart, -14);
      const prevEnd = addDays(monthStart, -1);
      return eachDayOfInterval({
        start: prevStart,
        end: prevEnd,
      }).map((date) => format(date, 'yyyy-MM-dd'));
    }
  }, [selectedPeriod]);

  // Initialize entries for each row when dates change
  useMemo(() => {
    setRows((prevRows) =>
      prevRows.map((row) => {
        const existingEntries = row.entries.reduce((acc, entry) => {
          acc[entry.date] = entry;
          return acc;
        }, {} as Record<string, DayEntry>);

        const newEntries = dates.map((date) => {
          return (
            existingEntries[date] || {
              date,
              hours: 0,
              isLeave: false,
            }
          );
        });

        return { ...row, entries: newEntries };
      })
    );
  }, [dates]);

  // Validation function
  const validateTimesheet = (): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];

    // Check for empty charge codes
    const emptyChargeCodes = rows.filter((row) => !row.chargeCodeId);
    if (emptyChargeCodes.length > 0) {
      errors.push(`${emptyChargeCodes.length} row(s) missing charge code`);
    }

    // Check if at least one row has hours
    const hasNoHours = rows.every((row) =>
      row.entries.every((entry) => entry.hours === 0 && !entry.isLeave)
    );
    if (hasNoHours) {
      errors.push('Enter hours or mark leave days for at least one row');
    }

    // Check if there are any rows
    if (rows.length === 0) {
      errors.push('Add at least one charge code row');
    }

    // Check for duplicate charge codes
    const chargeCodeIds = rows.map(row => row.chargeCodeId).filter(Boolean);
    const duplicates = chargeCodeIds.filter((id, index) => 
      chargeCodeIds.indexOf(id) !== index
    );
    if (duplicates.length > 0) {
      errors.push('Remove duplicate charge codes');
    }

    // NEW: Check for half-empty timesheets - each row must have hours for all days or be completely empty
    rows.forEach((row, rowIndex) => {
      if (!row.chargeCodeId) return; // Skip rows without charge code (already validated above)
      
      const daysWithHours = row.entries.filter(entry => entry.hours > 0 || entry.isLeave).length;
      const totalDays = row.entries.length;
      
      // If some days have hours but not all, it's half-empty
      if (daysWithHours > 0 && daysWithHours < totalDays) {
        const chargeCode = CHARGE_CODES.find(cc => cc.id === row.chargeCodeId);
        const chargeName = chargeCode ? chargeCode.code : 'Row ' + (rowIndex + 1);
        errors.push(`${chargeName}: Fill in all ${totalDays} days (currently ${daysWithHours}/${totalDays} filled)`);
      }
    });

    // NEW: Check that each day across all rows has at least some entry
    const dayTotals = dates.map((date, dayIndex) => {
      const totalForDay = rows.reduce((sum, row) => {
        const entry = row.entries[dayIndex];
        return sum + (entry?.isLeave ? 8 : (entry?.hours || 0));
      }, 0);
      return { date, total: totalForDay };
    });

    const daysWithoutEntries = dayTotals.filter(day => day.total === 0);
    if (daysWithoutEntries.length > 0 && daysWithoutEntries.length < dates.length) {
      const emptyDates = daysWithoutEntries.map(d => format(new Date(d.date), 'MMM d')).join(', ');
      errors.push(`Missing entries for ${daysWithoutEntries.length} day(s): ${emptyDates}`);
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  };

  // Run validation whenever rows change
  useEffect(() => {
    const { errors } = validateTimesheet();
    setValidationErrors(errors);
  }, [rows]);

  const handleRowUpdate = (rowId: string, updates: Partial<TimesheetRow>) => {
    setRows((prevRows) =>
      prevRows.map((row) => (row.id === rowId ? { ...row, ...updates } : row))
    );
  };

  const handleRowAdd = () => {
    const newRow: TimesheetRow = {
      id: `row${Date.now()}`,
      chargeCodeId: '',
      entries: dates.map((date) => ({
        date,
        hours: 0,
        isLeave: false,
      })),
    };
    setRows([...rows, newRow]);
  };

  const handleRowDelete = (rowId: string) => {
    setRows((prevRows) => prevRows.filter((row) => row.id !== rowId));
  };

  const handleSubmit = () => {
    const { isValid, errors } = validateTimesheet();
    
    if (!isValid) {
      alert('Please fix the following errors:\n\n' + errors.join('\n'));
      return;
    }

    // Submit logic
    setTimesheetStatus('submitted');
    alert('Timesheet submitted successfully!');
  };

  const handleReopen = () => {
    setTimesheetStatus('draft');
  };

  const getTotalHours = () => {
    return rows.reduce((total, row) => {
      return (
        total +
        row.entries.reduce((sum, entry) => {
          return sum + (entry.isLeave ? 8 : entry.hours);
        }, 0)
      );
    }, 0);
  };

  const currentMonth = format(currentDate, 'MMMM yyyy');
  // Lock timesheet when approved OR when submitted (pending). User must click "Edit" to unlock.
  const isReadOnly = timesheetStatus === 'approved' || timesheetStatus === 'submitted';

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <div className="p-6">
        <div className="max-w-[1600px] mx-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl text-[#32363a] mb-2">My Timesheet</h1>
            <p className="text-[#6a6d70]">Track your hours by fortnight period</p>
          </div>

          {/* Controls Bar */}
          <div className="bg-white rounded shadow-sm p-4 mb-6 flex items-center justify-between flex-wrap gap-4 border border-[#e0e0e0]">
            <div className="flex items-center gap-4">
              <PeriodSelector
                currentMonth={currentMonth}
                selectedPeriod={selectedPeriod}
                onPeriodChange={(period) => {
                  setSelectedPeriod(period);
                  // Reset status when changing periods for demo
                  if (period === 'past') {
                    setTimesheetStatus('approved');
                  } else {
                    setTimesheetStatus('draft');
                  }
                }}
              />
              <StatusBadge status={timesheetStatus} />
            </div>

            <div className="flex items-center gap-4">
              <div className="text-sm text-[#6a6d70]">
                Total Hours: <span className="font-semibold text-[#32363a]">{getTotalHours()}h</span>
              </div>

              {/* Show submit button for draft and rejected states */}
              {(timesheetStatus === 'draft' || timesheetStatus === 'rejected') && (
                <button
                  onClick={handleSubmit}
                  disabled={validationErrors.length > 0}
                  className={`flex items-center gap-2 px-4 py-2 rounded transition-colors font-medium shadow-sm ${
                    validationErrors.length > 0
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-[#6b5b7a] text-white hover:bg-[#5a4a69]'
                  }`}
                  title={validationErrors.length > 0 ? validationErrors.join(', ') : 'Submit timesheet'}
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Timesheet</span>
                </button>
              )}

              {/* NEW: Edit button for submitted (pending) status */}
              {timesheetStatus === 'submitted' && (
                <button
                  onClick={handleReopen}
                  className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700 transition-colors font-medium shadow-sm"
                >
                  Edit Timesheet
                </button>
              )}


            </div>
          </div>

          {/* Validation Errors Display */}
          {/* Show validation errors only for draft and rejected states (editable states) */}
          {(timesheetStatus === 'draft' || timesheetStatus === 'rejected') && validationErrors.length > 0 && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-red-800 mb-2">
                    Please fix the following issues before submitting:
                  </h4>
                  <ul className="text-sm text-red-700 space-y-1">
                    {validationErrors.map((error, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-red-500 mt-0.5">•</span>
                        <span>{error}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Status Message */}
          {timesheetStatus !== 'draft' && (
            <div
              className={`mb-6 p-4 rounded border ${
                timesheetStatus === 'submitted'
                  ? 'bg-[#f9f8fb] border-[#c8bfd4] text-[#6b5b7a]'
                  : timesheetStatus === 'approved'
                  ? 'bg-[#f0f7f0] border-[#b8d4bc] text-[#4a7c59]'
                  : 'bg-[#fef3f3] border-[#e8c4c6] text-[#c1666b]'
              }`}
            >
              {timesheetStatus === 'submitted' && (
                <p>
                  <strong>Pending Approval:</strong> Your timesheet has been submitted and is waiting for manager approval. Click "Edit Timesheet" button if you need to make changes.
                </p>
              )}
              {timesheetStatus === 'approved' && (
                <p>
                  <strong>Approved:</strong> This timesheet has been approved and is permanently locked. Please contact your manager if you need to make any corrections.
                </p>
              )}
              {timesheetStatus === 'rejected' && (
                <p>
                  <strong>Rejected:</strong> This timesheet was rejected. Please review the feedback, make necessary changes, and resubmit.
                </p>
              )}
            </div>
          )}

          {/* Timesheet Grid */}
          <TimesheetGrid
            dates={dates}
            rows={rows}
            chargeCodes={CHARGE_CODES}
            onRowUpdate={handleRowUpdate}
            onRowAdd={handleRowAdd}
            onRowDelete={handleRowDelete}
            readOnly={isReadOnly}
          />

          {/* Instructions */}
          <div className="mt-6 p-4 bg-[#f9f8fb] border border-[#e0dae6] rounded">
            <h3 className="text-sm font-semibold text-[#6b5b7a] mb-2">Instructions:</h3>
            <ul className="text-sm text-[#6a6d70] space-y-1">
              <li>• Select a charge code for each row</li>
              <li>• Enter hours worked for each day (0.5 hour increments)</li>
              <li>
                • Click the coffee icon <Coffee className="w-3 h-3 inline" /> to mark a day
                as leave (automatically counts as 8 hours)
              </li>
              <li>• <strong>All days must be filled</strong> - no partial entries allowed</li>
              <li>• Total hours are automatically calculated</li>
              <li>• After submitting, click "Edit Timesheet" to make changes while pending approval</li>
              <li>• Submit your timesheet when complete</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}