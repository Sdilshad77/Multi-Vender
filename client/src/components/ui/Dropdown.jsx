import { createContext, useContext, useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const MenuContext = createContext({ close: () => {} });

const Dropdown = ({ button, children, align = "right", width = "w-56" }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const close = () => setOpen(false);

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <MenuContext.Provider value={{ close }}>
      <div className="relative" ref={ref}>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-haspopup="menu"
          aria-expanded={open}
          className="flex h-11 items-center gap-2 rounded-xl border border-edge-strong bg-surface px-4 text-sm font-semibold text-body-strong shadow-card-sm transition-colors hover:border-body-mid hover:bg-canvas"
        >
          {button}
          <ChevronDown
            size={14}
            className={`text-muted transition-transform duration-150 ${open ? "rotate-180" : ""}`}
          />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              role="menu"
              initial={{ opacity: 0, y: 6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.98 }}
              transition={{ duration: 0.15 }}
              className={`absolute z-30 mt-2 ${align === "right" ? "right-0" : "left-0"} ${width} overflow-hidden rounded-xl border border-edge bg-surface py-1.5 shadow-pop`}
            >
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MenuContext.Provider>
  );
};

export const DropdownItem = ({ onClick, icon: Icon, label, danger = false, className = "" }) => {
  const { close } = useContext(MenuContext);

  return (
    <button
      role="menuitem"
      onClick={() => {
        close();
        onClick?.();
      }}
      className={`flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm font-medium transition-colors ${
        danger ? "text-danger hover:bg-danger-faint" : "text-body-strong hover:bg-canvas"
      } ${className}`}
    >
      {Icon && <Icon size={15} />}
      {label}
    </button>
  );
};

export default Dropdown;