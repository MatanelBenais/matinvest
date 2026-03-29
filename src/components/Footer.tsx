import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useAccessibility } from "@/contexts/AccessibilityContext";

const Footer = () => {
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);
  const { isA11yMode, toggleA11yMode } = useAccessibility();

  return (
    <>
      <footer className="py-6 bg-background border-t border-border">
        <div className="container flex items-center justify-center gap-4 flex-wrap">
          <button
            onClick={() => setDisclaimerOpen(true)}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
            aria-label="פתח דיסקליימר משפטי"
          >
            דיסקליימר
          </button>
          <span className="text-border" aria-hidden="true">|</span>
          <button
            onClick={toggleA11yMode}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
            aria-label={isA11yMode ? "כבה מצב נגישות" : "הפעל מצב נגישות"}
          >
            {isA11yMode ? "נגישות ✓" : "נגישות"}
          </button>
        </div>
      </footer>

      <Dialog open={disclaimerOpen} onOpenChange={setDisclaimerOpen}>
        <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-center">דיסקליימר</DialogTitle>
            <DialogDescription className="sr-only">מידע משפטי חשוב</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 text-sm text-foreground leading-relaxed pt-2">
            <p>
              המידע המוצג בעמוד זה ובהדרכה הינו למטרות לימוד והעשרה בלבד ואינו מהווה ייעוץ השקעות, שיווק השקעות או תחליף לייעוץ אישי המותאם לצרכיו של כל אדם.
            </p>
            <p>
              כל פעולה בשוק ההון כרוכה בסיכון, והאחריות על קבלת החלטות השקעה היא על המשתמש בלבד.
            </p>
            <p>
              אין לראות בתוכן זה כהמלצה לביצוע פעולה כלשהי בניירות ערך או במכשירים פיננסיים.
            </p>
            <p>
              ייתכן ולכותב יש אינטרס אישי בתוכן המוצג, לרבות קבלת הטבות מגורמים חיצוניים.
            </p>
            <p>
              לפני קבלת החלטות השקעה, מומלץ להתייעץ עם גורם מוסמך.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Footer;
