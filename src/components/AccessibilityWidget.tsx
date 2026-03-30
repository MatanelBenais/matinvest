import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Accessibility,
  X,
  ZoomIn,
  ZoomOut,
  Type,
  Contrast,
  MousePointer2,
  Underline,
  RotateCcw,
  PauseCircle,
} from "lucide-react";

interface A11yState {
  fontSize: number;
  highContrast: boolean;
  largePointer: boolean;
  underlineLinks: boolean;
  pauseAnimations: boolean;
  letterSpacing: boolean;
  lineHeight: boolean;
}

const defaultState: A11yState = {
  fontSize: 100,
  highContrast: false,
  largePointer: false,
  underlineLinks: false,
  pauseAnimations: false,
  letterSpacing: false,
  lineHeight: false,
};

const AccessibilityWidget = () => {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<A11yState>(defaultState);

  const applyStyles = useCallback((s: A11yState) => {
    const root = document.documentElement;
    root.style.fontSize = `${s.fontSize}%`;

    document.body.classList.toggle("a11y-high-contrast", s.highContrast);
    document.body.classList.toggle("a11y-large-pointer", s.largePointer);
    document.body.classList.toggle("a11y-underline-links", s.underlineLinks);
    document.body.classList.toggle("a11y-pause-animations", s.pauseAnimations);
    document.body.classList.toggle("a11y-letter-spacing", s.letterSpacing);
    document.body.classList.toggle("a11y-line-height", s.lineHeight);
  }, []);

  useEffect(() => {
    applyStyles(state);
  }, [state, applyStyles]);

  const update = (partial: Partial<A11yState>) => {
    setState((prev) => ({ ...prev, ...partial }));
  };

  const reset = () => {
    setState(defaultState);
  };

  const increaseFontSize = () => update({ fontSize: Math.min(state.fontSize + 10, 150) });
  const decreaseFontSize = () => update({ fontSize: Math.max(state.fontSize - 10, 80) });

  return (
    <>
      {/* Floating toggle button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 start-6 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-xl flex items-center justify-center hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
        aria-label={open ? "סגור תפריט נגישות" : "פתח תפריט נגישות"}
        aria-expanded={open}
      >
        {open ? <X className="w-6 h-6" /> : <Accessibility className="w-6 h-6" />}
      </button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 start-6 z-50 w-72 bg-background border border-border rounded-2xl shadow-2xl p-5 overflow-y-auto max-h-[70vh]"
            role="dialog"
            aria-label="הגדרות נגישות"
            dir="rtl"
          >
            <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <Accessibility className="w-5 h-5 text-primary" />
              הגדרות נגישות
            </h2>

            <div className="space-y-3">
              {/* Font Size */}
              <div className="flex items-center justify-between bg-card rounded-xl border border-border p-3">
                <span className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Type className="w-4 h-4" />
                  גודל טקסט
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={decreaseFontSize}
                    className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
                    aria-label="הקטן טקסט"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-mono w-8 text-center">{state.fontSize}%</span>
                  <button
                    onClick={increaseFontSize}
                    className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
                    aria-label="הגדל טקסט"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Toggle buttons */}
              <ToggleOption
                icon={<Contrast className="w-4 h-4" />}
                label="ניגודיות גבוהה"
                active={state.highContrast}
                onClick={() => update({ highContrast: !state.highContrast })}
              />
              <ToggleOption
                icon={<MousePointer2 className="w-4 h-4" />}
                label="סמן מוגדל"
                active={state.largePointer}
                onClick={() => update({ largePointer: !state.largePointer })}
              />
              <ToggleOption
                icon={<Underline className="w-4 h-4" />}
                label="הדגשת קישורים"
                active={state.underlineLinks}
                onClick={() => update({ underlineLinks: !state.underlineLinks })}
              />
              <ToggleOption
                icon={<PauseCircle className="w-4 h-4" />}
                label="עצירת אנימציות"
                active={state.pauseAnimations}
                onClick={() => update({ pauseAnimations: !state.pauseAnimations })}
              />
              <ToggleOption
                icon={<Type className="w-4 h-4" />}
                label="ריווח אותיות"
                active={state.letterSpacing}
                onClick={() => update({ letterSpacing: !state.letterSpacing })}
              />
              <ToggleOption
                icon={<Type className="w-4 h-4" />}
                label="ריווח שורות"
                active={state.lineHeight}
                onClick={() => update({ lineHeight: !state.lineHeight })}
              />

              {/* Reset */}
              <button
                onClick={reset}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors mt-2"
                aria-label="איפוס הגדרות נגישות"
              >
                <RotateCcw className="w-4 h-4" />
                איפוס הגדרות
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const ToggleOption = ({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-colors text-sm font-medium text-right ${
      active
        ? "bg-primary/10 border-primary/30 text-primary"
        : "bg-card border-border text-foreground hover:bg-secondary"
    }`}
    aria-pressed={active}
    role="switch"
  >
    {icon}
    <span className="flex-1">{label}</span>
    <span
      className={`w-4 h-4 rounded-full border-2 transition-colors ${
        active ? "bg-primary border-primary" : "border-muted-foreground"
      }`}
      aria-hidden="true"
    />
  </button>
);

export default AccessibilityWidget;
