import { motion } from "framer-motion";

const TransitionSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-4">
            אם זה היה נראה לכם מורכב עד היום
          </h3>
          <p className="text-muted-foreground text-lg leading-relaxed">
            ברוב המקרים זה רק בגלל הדרך שבה מציגים את זה.
            <br />
            כשמבינים את הבסיס — הדברים נהיים הרבה יותר ברורים ופשוטים.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default TransitionSection;
