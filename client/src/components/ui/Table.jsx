const Table = ({ columns = [], data = [], empty, className = "" }) => (
  <div className={`card overflow-hidden ${className}`}>
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left">
        <thead>
          <tr className="border-b border-edge bg-canvas/80">
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-5 py-3.5 text-[11px] font-bold uppercase tracking-wider text-muted ${
                  col.align === "right" ? "text-right" : ""
                }`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-edge-faint bg-surface">
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-5 py-12">
                {empty || (
                  <p className="text-center text-sm text-muted">No records found.</p>
                )}
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <tr
                key={row._id || row.id || rowIndex}
                className="transition-colors hover:bg-canvas/60"
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`px-5 py-4 text-sm ${col.align === "right" ? "text-right" : ""}`}
                  >
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>
);

export default Table;