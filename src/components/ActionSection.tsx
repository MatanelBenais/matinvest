import { motion } from "framer-motion";

const ActionSection = () => {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            רוצים להתחיל להשקיע?
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-8">
            פתחו חשבון מסחר עצמאי בקלות דרך בית ההשקעות IBI ותקבלו הטבות שוות במיוחד
          </p>

          <ul className="space-y-3 text-foreground text-base mb-10 inline-block text-right" role="list">
            <li className="flex items-center gap-3">
              <span className="text-accent font-bold text-xl" aria-hidden="true">✓</span>
              <span>300₪ מתנה למצטרפים</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-accent font-bold text-xl" aria-hidden="true">✓</span>
              <span>פטור מדמי ניהול לשנתיים</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-accent font-bold text-xl" aria-hidden="true">✓</span>
              <span>קורס מסחר מקצועי</span>
            </li>
          </ul>

          <div>
            <a
              href="https://cloud.mc.ibi.co.il/rc?c=C00177775"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-accent text-accent-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:opacity-90 transition-opacity shadow-md"
              aria-label="פתיחת חשבון מסחר באתר IBI"
            >
              פתיחת חשבון מסחר
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ActionSection;
