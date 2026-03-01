"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Phone, Wrench, ShieldCheck, Clock, MapPin, Globe } from "lucide-react";

export default function GoldCompanyWebsite() {
  const [lang, setLang] = useState("hu");

  const t = {
    hu: {
      tagline: "Prémium Autószerviz, Amiben Megbízhatsz",
      heroDesc:
        "Pontos időpontok. Minőségi munka. Korrekt kiszolgálás. Több száz elégedett ügyfél választása — mert az autód többet érdemel.",
      book: "Időpont Foglalás",
      call: "Hívás Most",
      why: "Miért választanak minket?",
      whyList: [
        "Pontos időpontok, nincs várakozás",
        "Megbízható és korrekt csapat",
        "Minőségi javítások és diagnosztika",
        "Visszatérő elégedett ügyfelek",
      ],
      services: "Szolgáltatásaink",
      reviewsTitle: "Amit az ügyfelek mondanak",
      reviewsSub: "Valódi visszajelzések alapján épített bizalom.",
      ctaTitle: "Ne várj a problémára — előzd meg.",
      ctaDesc:
        "Foglalj időpontot most, és tapasztald meg a gyors, korrekt és prémium autószerviz élményt.",
      contact: "Kapcsolat",
      hours: "Nyitvatartás",
      premium: "Prémium autószerviz megbízható szakemberekkel.",
    },
    ro: {
      tagline: "Service Auto Premium în Care Poți Avea Încredere",
      heroDesc:
        "Programări exacte. Lucrări de calitate. Servicii corecte. Sute de clienți mulțumiți aleg profesionalismul nostru.",
      book: "Programează",
      call: "Sună Acum",
      why: "De ce ne aleg clienții?",
      whyList: [
        "Programări respectate, fără așteptare",
        "Echipă corectă și de încredere",
        "Reparații și diagnoză de calitate",
        "Clienți fideli și mulțumiți",
      ],
      services: "Serviciile Noastre",
      reviewsTitle: "Ce spun clienții",
      reviewsSub: "Încredere construită din recenzii reale.",
      ctaTitle: "Nu aștepta problema — previno-o.",
      ctaDesc:
        "Programează-te acum și experimentează un service auto rapid și profesionist.",
      contact: "Contact",
      hours: "Program",
      premium: "Service auto premium cu specialiști de încredere.",
    },
  }[lang];

  const handleCall = () => {
    window.location.href = "tel:+40XXXXXXXXX";
  };

  const handleBooking = () => {
    alert(lang === "hu" ? "Időpontfoglalás hamarosan elérhető." : "Programarea va fi disponibilă în curând.");
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* LANGUAGE SWITCH */}
      <div className="fixed top-4 right-4 z-50">
        <Button
          onClick={() => setLang(lang === "hu" ? "ro" : "hu")}
          className="bg-yellow-500 text-black hover:bg-yellow-400 rounded-xl flex gap-2"
        >
          <Globe size={18} /> {lang === "hu" ? "RO" : "HU"}
        </Button>
      </div>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-600/20 to-black" />
        <div className="relative max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              GOLD COMPANY SRL
              <span className="block text-yellow-500 mt-2">{t.tagline}</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-xl">{t.heroDesc}</p>
            <div className="flex gap-4 mt-8">
              <Button
                onClick={handleBooking}
                className="bg-yellow-500 text-black hover:bg-yellow-400 text-lg px-6 py-6 rounded-2xl"
              >
                {t.book}
              </Button>
              <Button
                onClick={handleCall}
                variant="outline"
                className="border-yellow-500 text-yellow-500 text-lg px-6 py-6 rounded-2xl"
              >
                {t.call}
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl bg-gradient-to-br from-gray-900 to-gray-800 p-8 shadow-2xl"
          >
            <h3 className="text-2xl font-semibold mb-6">{t.why}</h3>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-center gap-3"><Clock /> {t.whyList[0]}</li>
              <li className="flex items-center gap-3"><ShieldCheck /> {t.whyList[1]}</li>
              <li className="flex items-center gap-3"><Wrench /> {t.whyList[2]}</li>
              <li className="flex items-center gap-3"><Star /> {t.whyList[3]}</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-center mb-14">{t.services}</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "ITP", desc: "Műszaki vizsgáztatás / Inspecție tehnică." },
            { title: "Futómű", desc: "Futómű beállítás / Reglaj direcție." },
            { title: "Diagnosztika", desc: "Autó diagnosztika / Diagnoză auto." },
            { title: "Szerviz", desc: "Karbantartás / Service general." },
            { title: "Hibafeltárás", desc: "Hiba keresés / Identificare probleme." },
            { title: "Átvizsgálás", desc: "Teljes ellenőrzés / Verificare completă." },
          ].map((service, i) => (
            <Card key={i} className="bg-gray-900 border-gray-800 rounded-2xl">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-yellow-500">{service.title}</h3>
                <p className="text-gray-400">{service.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="bg-gray-950 py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">{t.reviewsTitle}</h2>
          <p className="text-gray-400 mb-14">{t.reviewsSub}</p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              "Pontos időpont, minőségi munka és kedves kiszolgálás.",
              "Többször vittem ide az autót, mindig minden rendben volt.",
              "Gyorsak, korrektek és mindig lehet rájuk számítani.",
              "Ügyes és megértő csapat.",
              "Fast and on point, you can always trust them!",
              "Minőségi szolgáltatások és korrekt hozzáállás.",
            ].map((review, i) => (
              <Card key={i} className="bg-black border-gray-800 rounded-2xl">
                <CardContent className="p-6">
                  <div className="flex gap-1 text-yellow-500 mb-3">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} size={18} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-gray-300">"{review}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold mb-6">{t.ctaTitle}</h2>
          <p className="text-gray-400 mb-10">{t.ctaDesc}</p>
          <Button
            onClick={handleBooking}
            className="bg-yellow-500 text-black hover:bg-yellow-400 text-xl px-10 py-7 rounded-2xl"
          >
            {t.book}
          </Button>
        </div>
      </section>

      {/* CONTACT */}
      <footer className="bg-gray-950 py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-gray-400">
          <div>
            <h3 className="text-white text-xl font-semibold mb-4">GOLD COMPANY SRL</h3>
            <p>{t.premium}</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">{t.contact}</h4>
            <p className="flex gap-2 items-center"><Phone size={16}/> +40 XXX XXX XXX</p>
            <p className="flex gap-2 items-center mt-2"><MapPin size={16}/> Csíkszereda / környéke</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">{t.hours}</h4>
            <p>Hétfő – Péntek: 08:00 – 17:00</p>
            <p>Szombat – Vasárnap: Zárva</p>
          </div>
        </div>
        <p className="text-center text-gray-600 mt-10 text-sm">© {new Date().getFullYear()} GOLD COMPANY SRL</p>
      </footer>
    </div>
  );
}
