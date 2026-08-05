import { ChevronLeft, ChevronRight } from "lucide-react";

const Pagination = ({ page, totalPages, onChange, siblingCount = 1 }) => {
  if (!totalPages || totalPages <= 1) return null;

  const range = (start, end) =>
    Array.from({ length: end - start + 1 }, (_, i) => start + i);

  const pages = [];
  const start = Math.max(2, page - siblingCount);
  const end = Math.min(totalPages - 1, page + siblingCount);

  pages.push(1);
  if (start > 2) pages.push("...");
  pages.push(...range(start, end));
  if (end < totalPages - 1) pages.push("...");
  pages.push(totalPages);

  const btnCls = (active) =>
    `flex h-9 min-w-9 items-center justify-center rounded-lg px-2 text-sm font-semibold transition-all ${
      active
        ? "bg-primary text-surface shadow-card-sm"
        : "border border-edge-strong bg-surface text-body-mid hover:border-primary hover:text-primary"
    }`;

  return (
    <nav className="mt-8 flex items-center justify-center gap-1.5" aria-label="Pagination">
      <button
        className={btnCls(false)}
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        aria-label="Previous page"
      >
        <ChevronLeft size={15} />
      </button>

      {pages.map((p, i) =>
        p === "..." ? (
          <span key={`e-${i}`} className="px-1 text-sm text-muted">
            ...
          </span>
        ) : (
          <button
            key={p}
            className={btnCls(p === page)}
            onClick={() => onChange(p)}
            aria-current={p === page ? "page" : undefined}
          >
            {p}
          </button>
        ),
      )}

      <button
        className={btnCls(false)}
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
        aria-label="Next page"
      >
        <ChevronRight size={15} />
      </button>
    </nav>
  );
};

export default Pagination;