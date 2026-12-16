import { motion } from "framer-motion";
import { Gift, Shield, GraduationCap, ArrowLeft, HelpCircle } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const benefits = [
  {
    icon: Gift,
    title: "300₪ מתנה",
    description: "למצטרפים חדשים",
  },
  {
    icon: Shield,
    title: "פטור דמי ניהול",
    description: "לשנתיים מלאות",
  },
  {
    icon: GraduationCap,
    title: "קורס מסחר",
    description: "מקצועי וחינמי",
  },
];

const ActionSection = () => {
  return (
    <section className="brand-action py-16 md:py-24 bg-primary">
      <div className="container max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold text-accent mb-3 tracking-wide">
            IBI בית השקעות
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary-foreground mb-4">
            רוצים להתחיל?
          </h2>
          <p className="text-primary-foreground/80 text-lg leading-relaxed mb-10 inline-flex items-center justify-center gap-2">
            פתחו חשבון עצמאי וקבלו הטבות בלעדיות
            <Popover>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  className="inline-flex shrink-0 items-center justify-center w-7 h-7 rounded-full border border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
                  aria-label="מידע נוסף על ההטבות"
                >
                  <HelpCircle className="w-4 h-4" />
                </button>
              </PopoverTrigger>
              <PopoverContent side="top" className="max-w-xs text-center text-sm leading-relaxed">
                הטבות ההצטרפות משתנות מעת לעת. מומלץ להתעדכן באתר בית ההשקעות לפני פתיחת החשבון.
              </PopoverContent>
            </Popover>
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-5 mb-10">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              className="benefit-note bg-card border border-border p-7 transition-transform"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className="w-14 h-14 sketch-icon flex items-center justify-center mx-auto mb-4">
                <benefit.icon className="w-8 h-8 text-primary" aria-hidden="true" />
              </div>
              <h3 className="benefit-title text-xl font-extrabold text-primary mb-2">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <a
            href="https://cloud.mc.ibi.co.il/rc?c=C00177775"
            target="_blank"
            rel="noopener noreferrer"
            className="brand-button brand-button-gold"
            aria-label="פתיחת חשבון מסחר באתר IBI"
          >
            פתיחת חשבון מסחר
            <ArrowLeft className="w-5 h-5" />
          </a>
          <p className="text-primary-foreground/75 text-sm mt-4">
            תהליך דיגיטלי מהיר ופשוט
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ActionSection;
