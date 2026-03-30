import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const learningPoints = [
  "מהו שוק ההון ואיך הוא עובד",
  "מהן מניות, מדדים וקרנות סל",
  "איך מתחילים להשקיע ואיפה נכון לעשות את זה",
  "ואיך הכסף שלנו יכול לעבוד בשבילנו לאורך זמן",
];

const VideoSection = () => {
  return (
    <section id="video-section" className="py-16 md:py-24 bg-card">
      <div className="container max-w-3xl">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
            בהדרכה אדבר על:
          </h2>
          <ul className="space-y-3 text-right max-w-md mx-auto" role="list">
            {learningPoints.map((point, i) => (
              <motion.li
                key={i}
                className="flex items-center gap-3 text-foreground text-lg"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" aria-hidden="true" />
                <span>{point}</span>
              </motion.li>
            ))}
          </ul>
          <p className="text-muted-foreground mt-6 text-base">
            כל מה שצריך לדעת בדקות ספורות
          </p>
        </motion.div>

        <motion.div
          className="relative w-full rounded-2xl overflow-hidden shadow-xl border border-border"
          style={{ paddingBottom: "56.25%" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/BnLvXj7gbgA"
            title="הדרכה להשקעות למתחילים"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;
