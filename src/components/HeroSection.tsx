import { motion } from "framer-motion";
import { Play, ArrowLeft } from "lucide-react";

const HeroSection = () => {
  const scrollToVideo = () => {
    document.getElementById("video-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-[85vh] flex items-center bg-background overflow-hidden relative">
      <div className="container max-w-6xl py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            className="text-center md:text-right order-2 md:order-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-foreground mb-6">
              לא צריך להבין
              <br />
              בשוק ההון
              <br />
              <span className="text-accent">כדי להתחיל להשקיע</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg mx-auto md:mx-0 mb-8">
              צפו עכשיו בהדרכה שלי שמסבירה הכל מאפס בצורה ברורה ופשוטה
              כדי שתתחילו להשקיע עוד היום.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button
                onClick={scrollToVideo}
                className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-xl text-lg font-semibold hover:opacity-90 transition-opacity shadow-lg"
                aria-label="צפה בהדרכה"
              >
                <Play className="w-5 h-5" />
                צפה בהדרכה
              </button>
              <a
                href="https://cloud.mc.ibi.co.il/rc?c=C00177775"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border-2 border-border text-foreground px-8 py-4 rounded-xl text-lg font-semibold hover:bg-secondary transition-colors"
                aria-label="פתח חשבון מסחר"
              >
                פתח חשבון
                <ArrowLeft className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Stock Chart Illustration */}
          <motion.div
            className="order-1 md:order-2 flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="w-full max-w-md">
              <svg viewBox="0 0 400 200" className="w-full h-auto" aria-hidden="true">
                <defs>
                  <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="hsl(160, 59%, 40%)" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="hsl(160, 59%, 40%)" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                {/* Grid lines */}
                {[50, 100, 150].map((y) => (
                  <line key={y} x1="20" y1={y} x2="380" y2={y} stroke="hsl(214, 32%, 91%)" strokeWidth="0.5" />
                ))}
                {/* Chart area fill */}
                <path
                  d="M20,160 L60,145 L100,150 L140,130 L180,120 L220,100 L260,90 L300,70 L340,60 L360,55 L380,50 L380,200 L20,200 Z"
                  fill="url(#chartGradient)"
                />
                {/* Chart line */}
                <motion.path
                  d="M20,160 L60,145 L100,150 L140,130 L180,120 L220,100 L260,90 L300,70 L340,60 L360,55 L380,50"
                  fill="none"
                  stroke="hsl(160, 59%, 40%)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
                {/* Data points */}
                {[
                  [20, 160], [60, 145], [100, 150], [140, 130], [180, 120],
                  [220, 100], [260, 90], [300, 70], [340, 60], [360, 55], [380, 50]
                ].map(([cx, cy], i) => (
                  <motion.circle
                    key={i}
                    cx={cx}
                    cy={cy}
                    r="4"
                    fill="hsl(160, 59%, 40%)"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 * i + 0.5, duration: 0.3 }}
                  />
                ))}
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
