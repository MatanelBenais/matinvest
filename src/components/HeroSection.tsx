import { motion } from "framer-motion";
import { Play, ArrowLeft } from "lucide-react";
import BrandSketch from "./BrandSketch";
import logo from "@/assets/yeda-zahav-logo.png.asset.json";

const HeroSection = () => {
  const scrollToVideo = () => {
    document.getElementById("video-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="brand-hero bg-background overflow-hidden relative">
      <div className="container max-w-6xl pt-6 pb-16 md:pb-24">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Text Content */}
          <motion.div
            className="min-w-0 text-center md:text-right order-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="brand-masthead"><img src={logo.url} alt="ידע זהב" width="88" height="88" /></div>
            <h1 className="brand-headline font-extrabold text-primary mb-7">
              לא צריך להבין
              <br />
              בשוק ההון
              <br />
              <span className="gold-marker">כדי להתחיל להשקיע</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg mx-auto md:mx-0 mb-8">
              צפו עכשיו בהדרכה שלי שמסבירה הכל מאפס בצורה ברורה ופשוטה
              כדי שתתחילו להשקיע עוד היום.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button
                onClick={scrollToVideo}
                className="brand-button"
                aria-label="צפה בהדרכה"
              >
                <Play className="w-5 h-5" />
                צפה בהדרכה
              </button>
              <a
                href="https://cloud.mc.ibi.co.il/rc?c=C00177775"
                target="_blank"
                rel="noopener noreferrer"
                className="brand-button brand-button-outline"
                aria-label="פתח חשבון מסחר"
              >
                פתח חשבון
                <ArrowLeft className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Stock Chart Illustration */}
          <motion.div
            className="min-w-0 order-2 flex justify-center sketch-stage"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <BrandSketch />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
