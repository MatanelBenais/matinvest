import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

interface AccessibilityContextType {
  isA11yMode: boolean;
  toggleA11yMode: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextType>({
  isA11yMode: false,
  toggleA11yMode: () => {},
});

export const useAccessibility = () => useContext(AccessibilityContext);

export const AccessibilityProvider = ({ children }: { children: ReactNode }) => {
  const [isA11yMode, setIsA11yMode] = useState(false);

  const toggleA11yMode = useCallback(() => {
    setIsA11yMode((prev) => {
      const next = !prev;
      document.body.classList.toggle("a11y-mode", next);
      return next;
    });
  }, []);

  return (
    <AccessibilityContext.Provider value={{ isA11yMode, toggleA11yMode }}>
      {children}
    </AccessibilityContext.Provider>
  );
};
