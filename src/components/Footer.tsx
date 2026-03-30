import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const Footer = () => {
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);

  return (
    <>
      <footer className="py-6 bg-background border-t border-border">
        <div className="container flex items-center justify-center">
          <button
            onClick={() => setDisclaimerOpen(true)}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
            aria-label="פתח דיסקליימר משפטי"
          >
            דיסקליימר
          </button>
        </div>
      </footer>

      <Dialog open={disclaimerOpen} onOpenChange={setDisclaimerOpen}>
        <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-center">דיסקליימר משפטי</DialogTitle>
            <DialogDescription className="sr-only">מידע משפטי חשוב בנוגע לתוכן הדף</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 text-sm text-foreground leading-relaxed pt-2">
            <p>
              <strong>כללי:</strong> המידע המוצג בעמוד זה ובהדרכה הנלווית אליו הינו למטרות לימוד, העשרה ומידע כללי בלבד. אין בתוכן זה משום ייעוץ השקעות, שיווק השקעות, ייעוץ מס, ייעוץ פנסיוני, ייעוץ פיננסי, או תחליף לייעוץ אישי ומקצועי המותאם לנתוניו, צרכיו ומטרותיו של כל אדם.
            </p>
            <p>
              <strong>סיכונים:</strong> פעילות בשוק ההון, לרבות רכישה ומכירה של ניירות ערך, מכשירים פיננסיים, מטבעות דיגיטליים ונגזרים, כרוכה בסיכונים משמעותיים, לרבות סיכון לאובדן מלא של הסכום המושקע. תשואות עבר אינן מהוות אינדיקציה לתשואות עתידיות.
            </p>
            <p>
              <strong>אחריות:</strong> כל החלטה בדבר ביצוע פעולה כלשהי בשוק ההון היא על אחריותו הבלעדית של המשתמש. בעל האתר ו/או מפעיליו אינם אחראים לכל נזק, הפסד, אובדן רווח או כל תוצאה אחרת הנובעים משימוש במידע המוצג.
            </p>
            <p>
              <strong>גילוי אינטרס:</strong> אתר זה, ההדרכה והתוכן המוצגים בו נוצרו באופן פרטי ועצמאי על ידי בעל האתר, ואינם משווקים על ידי בית השקעות כלשהו או גוף מוסדי כזה או אחר. עם זאת, ייתכן ולבעל האתר קיים אינטרס אישי ו/או כלכלי בתוכן המוצג, לרבות קבלת עמלות, תגמולים או הטבות מגורמים שלישיים, כגון בתי השקעות, ברוקרים, ספקי שירותים פיננסיים ושותפים עסקיים.
            </p>
            <p>
              <strong>קישורים חיצוניים:</strong> האתר עשוי לכלול קישורים לאתרים חיצוניים ושירותים של צדדים שלישיים. בעל האתר אינו אחראי לתוכן, למדיניות הפרטיות או לפעולות של אתרים אלו.
            </p>
            <p>
              <strong>המלצה:</strong> לפני קבלת כל החלטת השקעה, מומלץ להתייעץ עם יועץ השקעות מוסמך ובעל רישיון בהתאם לחוק הסדרת העיסוק בייעוץ השקעות, בשיווק השקעות ובניהול תיקי השקעות, התשנ״ה-1995.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Footer;
