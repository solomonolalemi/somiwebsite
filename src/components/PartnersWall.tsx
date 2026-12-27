import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const partners = [
  { name: "Pocari", logo: "/partners/pocari.png" },
  { name: "Synlab", logo: "/partners/synlab.png" },
  { name: "Evercare Hospital Lekki", logo: "/partners/evercare.png" },
  { name: "Lakeshore Cancer Center", logo: "/partners/lakeshore.png" },
  { name: "Everlasting Fountain Welfare Initiative", logo: "/partners/everlasting-fountain.png" },
  { name: "KINNECT", logo: "/partners/kinnect.png" },
  { name: "Axa Mansard", logo: "/partners/axa-mansard.png" },
  { name: "YALI", logo: "/partners/yali.png" },
];

interface PartnersWallProps {
  theme?: "light" | "dark";
  className?: string;
}

const PartnersWall = ({ theme = "light", className = "" }: PartnersWallProps) => {
  const isDark = theme === "dark";

  return (
    <section className={`${isDark ? "bg-[#062d3a] text-white" : "text-foreground"} ${className}`}>
      <div className="mx-auto w-full max-w-7xl px-5 py-16 lg:px-10 lg:py-20">
        <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
          <h2 className={`text-2xl font-bold sm:text-3xl ${isDark ? "text-white" : "text-foreground"}`}>Our Wall of Trust</h2>
          <p className={`mt-3 text-base leading-relaxed ${isDark ? "text-white/65" : "text-muted-foreground"}`}>
            The organisations standing with SOMI in the fight against prostate cancer.
          </p>
        </motion.div>

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-4 sm:mt-12 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {partners.map((partner, i) => (
            <motion.div
              key={partner.name}
              {...fadeUp}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className="flex flex-col items-center gap-3"
            >
              <div
                className={`flex h-24 w-full items-center justify-center rounded-xl border bg-white p-4 sm:h-28 sm:p-5 ${
                  isDark ? "border-white/10" : "border-border"
                }`}
              >
                <img
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  loading="lazy"
                  className="max-h-full w-auto max-w-full object-contain"
                />
              </div>
              <p className={`text-balance text-center text-sm font-semibold leading-snug ${isDark ? "text-white/85" : "text-foreground/80"}`}>
                {partner.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersWall;
