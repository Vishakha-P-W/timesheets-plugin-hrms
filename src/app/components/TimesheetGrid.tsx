import { format, parseISO } from 'date-fns';
import { Plus, Trash2, Coffee } from 'lucide-react';
import { TimesheetRow, ChargeCode, DayEntry } from '../types/timesheet';
import { ChargeCodeSelector } from './ChargeCodeSelector';

interface TimesheetGridProps {
  dates: string[];
  rows: TimesheetRow[];
  chargeCodes: ChargeCode[];
  onRowUpdate: (rowId: string, updates: Partial<TimesheetRow>) => void;
  onRowAdd: () => void;
  onRowDelete: (rowId: string) => void;
  readOnly?: boolean;
}

export function TimesheetGrid({
  dates,
  rows,
  chargeCodes,
  onRowUpdate,
  onRowAdd,
  onRowDelete,
  readOnly = false,
}: TimesheetGridProps) {
  const updateEntry = (
    rowId: string,
    dateStr: string,
    field: 'hours' | 'isLeave',
    value: number | boolean
  ) => {
    const row = rows.find((r) => r.id === rowId);
    if (!row) return;

    const updatedEntries = row.entries.map((entry) =>
      entry.date === dateStr ? { ...entry, [field]: value } : entry
    );

    onRowUpdate(rowId, { entries: updatedEntries });
  };

  const getEntry = (row: TimesheetRow, dateStr: string): DayEntry => {
    return (
      row.entries.find((e) => e.date === dateStr) || {
        date: dateStr,
        hours: 0,
        isLeave: false,
      }
    );
  };

  const getRowTotal = (row: TimesheetRow): number => {
    return row.entries.reduce((sum, entry) => {
      return sum + (entry.isLeave ? 8 : entry.hours);
    }, 0);
  };

  const getColumnTotal = (dateStr: string): number => {
    return rows.reduce((sum, row) => {
      const entry = getEntry(row, dateStr);
      return sum + (entry.isLeave ? 8 : entry.hours);
    }, 0);
  };

  const getDayName = (dateStr: string): string => {
    return format(parseISO(dateStr), 'EEE');
  };

  const getDateDisplay = (dateStr: string): string => {
    return format(parseISO(dateStr), 'MMM d');
  };

  return (
    <div className="border border-[#e0e0e0] rounded overflow-hidden bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-[#fafafa] border-b border-[#e0e0e0]">
              <th className="px-4 py-3 text-left text-sm font-semibold text-[#32363a] sticky left-0 bg-[#fafafa] z-10 min-w-[280px]">
                Charge Code
              </th>
              {dates.map((date) => (
                <th
                  key={date}
                  className="px-3 py-3 text-center text-sm font-semibold text-[#32363a] min-w-[100px] border-l border-[#f0f0f0]"
                >
                  <div className="flex flex-col items-center">
                    <span className="text-xs text-[#6a6d70]">{getDayName(date)}</span>
                    <span>{getDateDisplay(date)}</span>
                  </div>
                </th>
              ))}
              <th className="px-4 py-3 text-center text-sm font-semibold text-[#32363a] bg-[#f9f8fb] min-w-[100px] border-l border-[#e0e0e0]">
                Total
              </th>
              {!readOnly && (
                <th className="px-4 py-3 bg-[#fafafa] sticky right-0 z-10 min-w-[60px] border-l border-[#e0e0e0]"></th>
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => {
              const selectedCode = chargeCodes.find(
                (c) => c.id === row.chargeCodeId
              );

              return (
                <tr
                  key={row.id}
                  className={`border-b border-[#f0f0f0] hover:bg-[#fafafa] ${
                    rowIndex % 2 === 0 ? 'bg-white' : 'bg-[#fcfcfc]'
                  }`}
                >
                  <td className="px-4 py-3 sticky left-0 bg-white z-10 border-r border-[#f0f0f0]">
                    <ChargeCodeSelector
                      chargeCodes={chargeCodes}
                      selectedId={row.chargeCodeId}
                      onChange={(id) => onRowUpdate(row.id, { chargeCodeId: id })}
                      disabled={readOnly}
                    />
                  </td>
                  {dates.map((date) => {
                    const entry = getEntry(row, date);
                    return (
                      <td
                        key={date}
                        className="px-3 py-3 text-center border-l border-[#f0f0f0]"
                      >
                        {entry.isLeave ? (
                          <div className="flex items-center justify-center gap-2">
                            <Coffee className="w-4 h-4 text-[#8b7a99]" />
                            <span className="text-sm text-[#6a6d70]">Leave (8h)</span>
                            {!readOnly && (
                              <button
                                onClick={() =>
                                  updateEntry(row.id, date, 'isLeave', false)
                                }
                                className="text-xs text-[#6a6d70] hover:text-[#32363a]"
                              >
                                ✕
                              </button>
                            )}
                          </div>
                        ) : (
                          <div className="flex items-center justify-center gap-2">
                            <input
                              type="number"
                              min="0"
                              max="24"
                              step="0.5"
                              value={entry.hours || ''}
                              onChange={(e) =>
                                updateEntry(
                                  row.id,
                                  date,
                                  'hours',
                                  parseFloat(e.target.value) || 0
                                )
                              }
                              disabled={readOnly}
                              className="w-16 px-2 py-1 border border-[#d0d0d0] rounded text-center text-sm focus:outline-none focus:ring-2 focus:ring-[#c8bfd4] focus:border-transparent disabled:bg-[#fafafa]"
                            />
                            {!readOnly && (
                              <button
                                onClick={() =>
                                  updateEntry(row.id, date, 'isLeave', true)
                                }
                                title="Mark as leave"
                                className="text-[#b0b0b0] hover:text-[#8b7a99] transition-colors"
                              >
                                <Coffee className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        )}
                      </td>
                    );
                  })}
                  <td className="px-4 py-3 text-center font-semibold bg-[#f9f8fb] border-l border-[#e0e0e0] text-[#6b5b7a]">
                    {getRowTotal(row)}h
                  </td>
                  {!readOnly && (
                    <td className="px-4 py-3 text-center sticky right-0 bg-white border-l border-[#f0f0f0]">
                      <button
                        onClick={() => onRowDelete(row.id)}
                        className="text-[#c1666b] hover:text-[#a54d52] transition-colors"
                        title="Delete row"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  )}
                </tr>
              );
            })}

            {/* Column Totals Row */}
            <tr className="bg-[#f9f8fb] border-t-2 border-[#e0dae6] font-semibold">
              <td className="px-4 py-3 text-left sticky left-0 bg-[#f9f8fb] z-10 text-[#6b5b7a]">
                Daily Total
              </td>
              {dates.map((date) => (
                <td
                  key={date}
                  className="px-3 py-3 text-center border-l border-[#f0f0f0] text-[#6b5b7a]"
                >
                  {getColumnTotal(date)}h
                </td>
              ))}
              <td className="px-4 py-3 text-center bg-[#f3f0f7] border-l border-[#e0dae6] text-[#6b5b7a]">
                {rows.reduce((sum, row) => sum + getRowTotal(row), 0)}h
              </td>
              {!readOnly && <td className="border-l border-[#f0f0f0]"></td>}
            </tr>
          </tbody>
        </table>
      </div>

      {!readOnly && (
        <div className="p-4 border-t border-[#e0e0e0] bg-[#fafafa]">
          <button
            onClick={onRowAdd}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-[#b0b0b0] text-[#32363a] rounded hover:bg-[#f5f5f5] hover:border-[#8b7a99] transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm font-medium">Add Charge Code</span>
          </button>
        </div>
      )}
    </div>
  );
}