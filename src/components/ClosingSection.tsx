import { motion } from "framer-motion";

const ClosingSection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container max-w-2xl text-center">
        <motion.p
          className="text-lg md:text-xl text-muted-foreground leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          אין פה משהו מורכב.
          <br />
          ברגע שמבינים את הבסיס — הכל נהיה הרבה יותר פשוט.
        </motion.p>
      </div>
    </section>
  );
};

export default ClosingSection;
