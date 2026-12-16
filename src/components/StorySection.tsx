import { motion } from "framer-motion";

const StorySection = () => {
  return (
    <section className="brand-story py-16 md:py-24 bg-background">
      <div className="container max-w-4xl">
        <motion.div
          className="story-paper space-y-6 text-foreground text-lg leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="story-quote font-extrabold text-2xl md:text-3xl text-primary">
            "להשקיע בשוק ההון זה מסובך."
          </p>
          <p className="text-muted-foreground">
            גם אני האמנתי בזה במשך שנים.
          </p>
          <p className="text-muted-foreground">
            ובדיוק בגלל המחשבה הזאת לא עשיתי שום דבר עם הכסף שלי.
          </p>
          <p className="text-muted-foreground">
            שכנעתי את עצמי שצריך המון זמן פנוי, סכומים גדולים, ואולי אפילו לקחת כמה קורסים יקרים כדי להתחיל.
          </p>
          <p className="font-bold text-primary story-emphasis">
            אבל אז נפל לי האסימון — כל יום שאני מחכה, הכסף שלי בבנק פשוט נשחק ומאבד מהערך שלו.
          </p>
          <p className="text-muted-foreground">
            ברגע שהבנתי את זה, החלטתי להפסיק לדחות.
          </p>
          <p className="text-muted-foreground">
            קפצתי למים, פתחתי חשבון מסחר עצמאי וגיליתי שזה הרבה יותר פשוט ממה שחשבתי.
          </p>
          <p className="font-bold text-primary story-emphasis">
            מתוך ההבנה הזו יצרתי עבורכם הדרכה חינמית, קצרה וממוקדת, שתעזור גם לכם לעשות את הצעד הראשון הזה בלי בלבול, בלי פחד, ובלי לבזבז זמן מיותר.
          </p>
          <p className="text-muted-foreground">
            כי אין סיבה שתרגישו תקועים מאחור, בזמן שאחרים כבר נותנים לכסף שלהם לעבוד בשבילם דרך שוק ההון.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default StorySection;
