import { ChevronDown } from 'lucide-react';
import { ChargeCode } from '../types/timesheet';

interface ChargeCodeSelectorProps {
  chargeCodes: ChargeCode[];
  selectedId: string;
  onChange: (id: string) => void;
  disabled?: boolean;
}

export function ChargeCodeSelector({
  chargeCodes,
  selectedId,
  onChange,
  disabled = false,
}: ChargeCodeSelectorProps) {
  return (
    <div className="relative">
      <select
        value={selectedId}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="appearance-none bg-white border border-[#d0d0d0] rounded px-3 py-2 pr-8 text-sm w-full cursor-pointer hover:border-[#b0b0b0] focus:outline-none focus:ring-2 focus:ring-[#c8bfd4] focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <option value="">Select charge code</option>
        {chargeCodes.map((code) => (
          <option key={code.id} value={code.id}>
            {code.code} - {code.description}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6a6d70] pointer-events-none" />
    </div>
  );
}