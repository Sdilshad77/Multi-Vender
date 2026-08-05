import { AlertTriangle } from "lucide-react";

const ErrorState = ({ message = "Something went wrong while loading this data.", onRetry }) => (
  <div className="card flex flex-col items-center justify-center px-6 py-12 text-center">
    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-danger-faint">
      <AlertTriangle size={26} className="text-danger" />
    </div>
    <h3 className="text-base font-bold tracking-tight text-heading">Failed to load</h3>
    <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-body">{message}</p>
    {onRetry && (
      <button
        onClick={onRetry}
        className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl border border-edge-strong bg-surface px-4 text-sm font-semibold text-body-strong transition-colors hover:border-body-mid hover:bg-canvas"
      >
        Try Again
      </button>
    )}
  </div>
);

export default ErrorState;