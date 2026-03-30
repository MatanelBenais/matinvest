import { motion } from "framer-motion";
import { Gift, Shield, GraduationCap, ArrowLeft, HelpCircle } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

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
    <section className="py-16 md:py-24 bg-background">
      <div className="container max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-medium text-accent mb-3 tracking-wide">
            IBI בית השקעות
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            רוצים להתחיל?
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-10 inline-flex items-center justify-center gap-2">
            פתחו חשבון עצמאי וקבלו הטבות בלעדיות
            <TooltipProvider delayDuration={0}>
              <Tooltip open={undefined} defaultOpen={false}>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      const trigger = e.currentTarget;
                      trigger.focus();
                    }}
                    className="inline-flex items-center justify-center w-6 h-6 rounded-full border border-border bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                    aria-label="מידע נוסף על ההטבות"
                  >
                    <HelpCircle className="w-4 h-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top" className="max-w-xs text-center text-sm leading-relaxed">
                  הטבות ההצטרפות משתנות מעת לעת. מומלץ להתעדכן באתר בית ההשקעות לפני פתיחת החשבון.
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6 mb-10">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              className="bg-card rounded-2xl border border-border p-6 shadow-sm hover:shadow-md transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <benefit.icon className="w-6 h-6 text-accent" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-1">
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
            className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-10 py-4 rounded-xl text-lg font-semibold hover:opacity-90 transition-opacity shadow-lg"
            aria-label="פתיחת חשבון מסחר באתר IBI"
          >
            פתיחת חשבון מסחר
            <ArrowLeft className="w-5 h-5" />
          </a>
          <p className="text-muted-foreground text-sm mt-3">
            תהליך דיגיטלי מהיר ופשוט
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ActionSection;
