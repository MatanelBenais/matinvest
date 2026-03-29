import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="min-h-[80vh] flex items-center bg-background overflow-hidden">
      <div className="container max-w-3xl text-center py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-foreground mb-6">
            לא צריך להבין בשוק ההון
            <br />
            כדי להתחיל להשקיע
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto mb-4">
            צפו עכשיו בהדרכה שלי שמסבירה הכל מאפס בצורה ברורה ופשוטה
            כדי שתתחילו להשקיע עוד היום!
          </p>
          <span className="text-sm text-muted-foreground">
            ההדרכה חינמית ולוקחת כמה דקות בלבד
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
