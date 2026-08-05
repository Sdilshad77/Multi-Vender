import { AlertTriangle, CheckCircle2 } from "lucide-react";
import Modal from "./Modal";
import Button from "./Button";

const ConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmLabel = "Confirm",
  variant = "danger",
  loading = false,
}) => (
  <Modal open={open} onClose={onClose} size="sm">
    <div className="flex flex-col items-center text-center">
      <div
        className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full ${
          variant === "danger" ? "bg-danger-faint" : "bg-success-faint"
        }`}
      >
        {variant === "danger" ? (
          <AlertTriangle size={22} className="text-danger" />
        ) : (
          <CheckCircle2 size={22} className="text-success" />
        )}
      </div>
      <h3 className="text-base font-bold tracking-tight text-heading">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-body">{message}</p>
    </div>
    <div className="mt-6 flex flex-wrap justify-end gap-3">
      <Button variant="secondary" onClick={onClose} disabled={loading}>
        Cancel
      </Button>
      <Button variant={variant} loading={loading} onClick={() => onConfirm()}>
        {confirmLabel}
      </Button>
    </div>
  </Modal>
);

export default ConfirmDialog;