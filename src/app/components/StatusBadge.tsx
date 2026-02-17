import { TimesheetStatus } from '../types/timesheet';

interface StatusBadgeProps {
  status: TimesheetStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const styles = {
    draft: 'bg-gray-50 text-[#6a6d70] border-[#d0d0d0]',
    submitted: 'bg-[#f3f0f7] text-[#6b5b7a] border-[#c8bfd4]',
    approved: 'bg-[#f0f7f0] text-[#4a7c59] border-[#b8d4bc]',
    rejected: 'bg-[#fef3f3] text-[#c1666b] border-[#e8c4c6]',
  };

  const labels = {
    draft: 'Draft',
    submitted: 'Pending',
    approved: 'Approved',
    rejected: 'Rejected',
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full border text-sm font-medium ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}