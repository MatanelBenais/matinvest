import { motion } from "framer-motion";

const ActionSection = () => {
  return (
    <section className="py-20 bg-card">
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
            אפשר לפתוח חשבון מסחר עצמאי דרך בית ההשקעות IBI בצורה פשוטה,
            <br />
            עם אפליקציה נוחה שמתאימה גם למי שמתחיל מאפס.
          </p>

          <ul className="space-y-3 text-foreground text-base mb-10 inline-block text-right">
            <li className="flex items-center gap-3">
              <span className="text-accent font-bold text-xl">✓</span>
              <span>300₪ מתנה למצטרפים</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-accent font-bold text-xl">✓</span>
              <span>פטור מדמי ניהול לתקופה</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-accent font-bold text-xl">✓</span>
              <span>קורס מסחר מקצועי ללא עלות</span>
            </li>
          </ul>

          <div>
            <a
              href="https://cloud.mc.ibi.co.il/rc?c=C00177775"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-accent text-accent-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:opacity-90 transition-opacity shadow-md"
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
