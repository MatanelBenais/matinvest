import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { toast } from "sonner";
import { MessageCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const leadSchema = z.object({
  name: z.string().trim().min(2, "נא להזין שם מלא").max(100),
  phone: z.string().trim().min(9, "נא להזין מספר טלפון תקין").max(15),
});

const LeadFormSection = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = leadSchema.safeParse({ name, phone });
    if (!result.success) {
      toast.error(result.error.errors[0].message);
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.from("leads").insert({
        name: result.data.name,
        phone: result.data.phone,
      });
      if (error) throw error;
      toast.success("הפרטים נשלחו בהצלחה! נחזור אליך בהקדם.");
      setName("");
      setPhone("");
    } catch {
      toast.error("שגיאה בשליחה, נסו שוב.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container max-w-md">
        <motion.div
          className="bg-background rounded-2xl shadow-lg border border-border p-8 md:p-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-primary" aria-hidden="true" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-3 text-center">
            צריכים עזרה בהתחלה?
          </h2>
          <p className="text-muted-foreground text-center mb-8 leading-relaxed">
            השאירו פרטים ואחזור אליכם בשמחה!
          </p>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="lead-name" className="sr-only">שם מלא</label>
              <input
                id="lead-name"
                type="text"
                placeholder="שם מלא"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition text-right"
                autoComplete="name"
              />
            </div>
            <div>
              <label htmlFor="lead-phone" className="sr-only">טלפון</label>
              <input
                id="lead-phone"
                type="tel"
                placeholder="טלפון"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition text-right"
                autoComplete="tel"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-primary-foreground py-3.5 rounded-xl text-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 shadow-md"
              aria-label="שלח פרטים ליצירת קשר"
            >
              {loading ? "שולח..." : "שלח פרטים"}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default LeadFormSection;
