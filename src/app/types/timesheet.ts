export type TimesheetStatus = 'draft' | 'submitted' | 'approved' | 'rejected';

export interface ChargeCode {
  id: string;
  code: string;
  description: string;
}

export interface DayEntry {
  date: string; // ISO date string
  hours: number;
  isLeave: boolean;
}

export interface TimesheetRow {
  id: string;
  chargeCodeId: string;
  entries: DayEntry[];
}

export interface Timesheet {
  id: string;
  period: string;
  status: TimesheetStatus;
  rows: TimesheetRow[];
  submittedAt?: Date;
  approvedAt?: Date;
}

export interface TimesheetSubmission {
  id: string;
  period: string;
  dateRange: string;
  projects: string[];
  totalHours: number;
  submittedDate: string;
  status: 'approved' | 'rejected';
}

export type PeriodOption = '1st-half' | '2nd-half' | 'past';
