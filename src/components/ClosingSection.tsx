import { motion } from "framer-motion";
import { Sprout } from "lucide-react";

const ClosingSection = () => {
  return (
    <section className="brand-closing py-12 md:py-16 bg-background">
      <div className="container max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Sprout className="w-9 h-9 text-primary mx-auto mb-5" aria-hidden="true" />
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            אין פה משהו מורכב.
            <br />
            ברגע שמבינים את הבסיס —
            <br />
            <span className="gold-marker text-primary font-semibold">הכל נהיה הרבה יותר פשוט.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ClosingSection;
