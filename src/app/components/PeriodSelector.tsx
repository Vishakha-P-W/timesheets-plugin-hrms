import { ChevronDown } from 'lucide-react';

interface PeriodSelectorProps {
  currentMonth: string;
  selectedPeriod: string;
  onPeriodChange: (period: string) => void;
}

export function PeriodSelector({
  currentMonth,
  selectedPeriod,
  onPeriodChange,
}: PeriodSelectorProps) {
  const periods = [
    { value: '1st-half', label: `${currentMonth} - 1st Half` },
    { value: '2nd-half', label: `${currentMonth} - 2nd Half` },
    { value: 'past', label: 'Past Timesheets' },
  ];

  return (
    <div className="relative inline-block">
      <select
        value={selectedPeriod}
        onChange={(e) => onPeriodChange(e.target.value)}
        className="appearance-none bg-white border border-[#d0d0d0] rounded px-4 py-2 pr-10 cursor-pointer hover:border-[#b0b0b0] focus:outline-none focus:ring-2 focus:ring-[#c8bfd4] focus:border-transparent"
      >
        {periods.map((period) => (
          <option key={period.value} value={period.value}>
            {period.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6a6d70] pointer-events-none" />
    </div>
  );
}