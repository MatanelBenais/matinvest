import { motion } from "framer-motion";
import { Sprout } from "lucide-react";

const ClosingSection = () => {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Sprout className="w-8 h-8 text-accent mx-auto mb-4" aria-hidden="true" />
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            אין פה משהו מורכב.
            <br />
            ברגע שמבינים את הבסיס —
            <br />
            <span className="text-foreground font-medium">הכל נהיה הרבה יותר פשוט.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ClosingSection;
