import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

let modalDepth = 0;

const Modal = ({ open, onClose, title, subtitle, children, footer, size = "md" }) => {
  const closeRef = useRef(null);
  const titleId = title ? `modal-title-${useId()}` : undefined;
  const wasOpen = useRef(false);

  useEffect(() => {
    if (!open) {
      wasOpen.current = false;
      return;
    }

    const justOpened = !wasOpen.current;
    wasOpen.current = true;

    if (justOpened) {
      modalDepth += 1;
      document.body.style.overflow = "hidden";

      const onKey = (e) => e.key === "Escape" && onClose();
      document.addEventListener("keydown", onKey);

      const previouslyFocused = document.activeElement;
      closeRef.current?.focus();

      return () => {
        modalDepth -= 1;
        if (modalDepth <= 0) {
          modalDepth = 0;
          document.body.style.overflow = "";
        }
        document.removeEventListener("keydown", onKey);
        if (previouslyFocused && typeof previouslyFocused.focus === "function") {
          previouslyFocused.focus();
        }
      };
    }
  }, [open]);

  const sizes = { sm: "max-w-md", md: "max-w-lg", lg: "max-w-2xl", xl: "max-w-4xl" };

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="absolute inset-0 bg-sidebar/60 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`relative z-10 w-full ${sizes[size]} max-h-[90vh] overflow-y-auto rounded-2xl border border-edge bg-surface shadow-pop-lg`}
          >
            <div className="flex items-start justify-between gap-4 border-b border-edge-faint bg-canvas/60 px-6 py-4">
              <div>
                {title && (
                  <h3 id={titleId} className="text-base font-bold tracking-tight text-heading">
                    {title}
                  </h3>
                )}
                {subtitle && <p className="mt-0.5 text-xs text-body">{subtitle}</p>}
              </div>
              <button
                ref={closeRef}
                onClick={onClose}
                className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-alt hover:text-body-mid"
                aria-label="Close"
              >
                <X size={17} />
              </button>
            </div>
            <div className="px-4 py-5 sm:px-6">{children}</div>
            {footer && (
              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-edge-faint bg-canvas/60 px-4 py-4 sm:px-6">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default Modal;