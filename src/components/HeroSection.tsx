import { motion } from "framer-motion";
import heroPerson from "@/assets/hero-person.png";

const HeroSection = () => {
  const scrollToVideo = () => {
    document.getElementById("video-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-[90vh] flex items-center bg-background overflow-hidden">
      <div className="container">
        <div className="flex flex-col-reverse md:flex-row items-center gap-8 md:gap-12">
          {/* Text */}
          <motion.div
            className="flex-1 text-center md:text-right"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-foreground mb-6">
              לא צריך להבין בשוק ההון
              <br />
              כדי להתחיל להשקיע
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg mx-auto md:mx-0 md:me-0">
              יצרתי הדרכה קצרה שמסבירה בצורה פשוטה וברורה איך שוק ההון עובד,
              ואיך אפשר להתחיל להשקיע גם בלי ניסיון קודם.
            </p>
            <div className="flex flex-col items-center md:items-start gap-3">
              <button
                onClick={scrollToVideo}
                className="bg-accent text-accent-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:opacity-90 transition-opacity shadow-md"
              >
                לצפייה בהדרכה
              </button>
              <span className="text-sm text-muted-foreground">
                ההדרכה חינמית ולוקחת כמה דקות בלבד
              </span>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            className="flex-1 flex justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="/lovable-uploads/1642ce01-8467-435e-b36a-9b908b34f50c/lovable_image-1.png"
              alt="מדריך השקעות"
              className="w-72 md:w-96 max-w-full object-contain"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
