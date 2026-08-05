import { useState } from "react";
import { Search, X } from "lucide-react";

const SearchInput = ({ value, onChange, onSubmit, placeholder = "Search...", className = "" }) => {
  const [inner, setInner] = useState(value || "");

  const handleChange = (e) => {
    setInner(e.target.value);
    onChange?.(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(inner);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex h-11 w-full min-w-0 items-center gap-2 rounded-xl border border-edge-strong bg-surface px-3.5 shadow-card-sm transition-all focus-within:border-primary focus-within:ring-4 focus-within:ring-primary-soft ${className}`}
    >
      <Search size={16} className="flex-shrink-0 text-muted" />
      <input
        value={inner}
        onChange={handleChange}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-sm text-heading outline-none placeholder:text-muted"
      />
      {inner && (
        <button
          type="button"
          onClick={() => {
            setInner("");
            onChange?.("");
            onSubmit?.("");
          }}
          className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-alt hover:text-body-mid"
          aria-label="Clear search"
        >
          <X size={13} />
        </button>
      )}
    </form>
  );
};

export default SearchInput;