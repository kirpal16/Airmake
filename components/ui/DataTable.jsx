import { cn } from "@/lib/utils";

/**
 * @param {{ key: string, header: string, cell?: (row) => any, className?: string }[]} columns
 * @param {object[]} rows
 */
export default function DataTable({
  columns = [],
  rows = [],
  rowKey = "id",
  toolbar,
  empty = "No records found",
  className,
}) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm", className)}>
      {toolbar ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/80 px-4 py-3">
          {toolbar}
        </div>
      ) : null}
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="sticky top-0 z-10 bg-slate-50 text-[11px] uppercase tracking-[0.14em] text-muted">
            <tr>
              {columns.map((col) => (
                <th key={col.key} className={cn("px-4 py-3.5 font-semibold", col.className)}>
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row[rowKey] ?? index}
                className="border-t border-slate-100 transition odd:bg-white even:bg-slate-50/60 hover:bg-crimson/[0.04]"
              >
                {columns.map((col) => (
                  <td key={col.key} className={cn("px-4 py-3.5 align-middle text-ink", col.className)}>
                    {col.cell ? col.cell(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
            {!rows.length ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12 text-center text-muted">
                  {empty}
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
