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
    <section id="video-section" className="brand-video py-16 md:py-24 bg-background">
      <div className="container max-w-5xl">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-9">
            בהדרכה אדבר על:
          </h2>
          <ul className="learning-grid text-right" role="list">
            {learningPoints.map((point, i) => (
              <motion.li
                key={i}
                className="learning-note flex items-start gap-3 text-foreground text-base md:text-lg"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" aria-hidden="true" />
                <span>{point}</span>
              </motion.li>
            ))}
          </ul>
          <p className="text-muted-foreground mt-6 text-base">
            ​
          </p>
        </motion.div>

        <motion.div
          className="video-paper relative w-full overflow-hidden border border-primary/30"
          style={{ paddingBottom: "56.25%" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://player.vimeo.com/video/1178580898"
            title="הדרכה להשקעות למתחילים"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;
