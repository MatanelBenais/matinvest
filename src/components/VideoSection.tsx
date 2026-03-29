import { motion } from "framer-motion";

const VideoSection = () => {
  return (
    <section id="video-section" className="py-16 md:py-20 bg-card">
      <div className="container max-w-3xl">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            ההדרכה המלאה
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-4">
            בהדרכה אדבר על:
          </p>
          <ul className="space-y-2 text-muted-foreground text-base" role="list">
            <li>✓ מה זה מניה, מדד וקרנות</li>
            <li>✓ הבדלים בין אפיקי השקעה</li>
            <li>✓ מה היא אסטרטגיה מנצחת</li>
          </ul>
        </motion.div>

        <motion.div
          className="relative w-full rounded-xl overflow-hidden shadow-lg"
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
