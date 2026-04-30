"use client";

import { useEffect, useState } from "react";
import { DEFAULT_LANG, Lang, getSavedLanguage, saveLanguage } from "@/lib/language";

const translations = {
  darija: {
    aboutTitle: "على Maskan Student",
    aboutText:
      "Maskan Student منصة كتعاون الطلبة فالمغرب يلقاو سكن قريب للجامعة بطريقة أسهل وأكثر ثقة.",
    quickLinks: "روابط مهمة",
    contact: "تواصل معنا",
    home: "الرئيسية",
    listings: "الغرف",
    becomeHost: "ولي هوست",
    support: "الدعم",
    follow: "تابعنا",
    whatsapp: "واتساب",
    instagram: "إنستغرام",
    email: "الإيميل",
    privacy: "سياسة الخصوصية",
    rights: "جميع الحقوق محفوظة.",
  },
  ar: {
    aboutTitle: "عن Maskan Student",
    aboutText:
      "Maskan Student منصة تساعد الطلاب في المغرب على إيجاد سكن قريب من الجامعة بطريقة أسهل وأكثر ثقة.",
    quickLinks: "روابط مهمة",
    contact: "تواصل معنا",
    home: "الرئيسية",
    listings: "الغرف",
    becomeHost: "كن مضيفًا",
    support: "الدعم",
    follow: "تابعنا",
    whatsapp: "واتساب",
    instagram: "إنستغرام",
    email: "البريد الإلكتروني",
    privacy: "سياسة الخصوصية",
    rights: "جميع الحقوق محفوظة.",
  },
  en: {
    aboutTitle: "About Maskan Student",
    aboutText:
      "Maskan Student helps students in Morocco find housing near universities in an easier and more trusted way.",
    quickLinks: "Quick Links",
    contact: "Contact",
    home: "Home",
    listings: "Listings",
    becomeHost: "Become a Host",
    support: "Support",
    follow: "Follow Us",
    whatsapp: "WhatsApp",
    instagram: "Instagram",
    email: "Email",
    privacy: "Privacy Policy",
    rights: "All rights reserved.",
  },
  fr: {
    aboutTitle: "À propos de Maskan Student",
    aboutText:
      "Maskan Student aide les étudiants au Maroc à trouver un logement proche des universités d’une manière plus simple et fiable.",
    quickLinks: "Liens utiles",
    contact: "Contact",
    home: "Accueil",
    listings: "Annonces",
    becomeHost: "Devenir hôte",
    support: "Support",
    follow: "Suivez-nous",
    whatsapp: "WhatsApp",
    instagram: "Instagram",
    email: "Email",
    privacy: "Politique de confidentialité",
    rights: "Tous droits réservés.",
  },
  es: {
    aboutTitle: "Sobre Maskan Student",
    aboutText:
      "Maskan Student ayuda a estudiantes en Marruecos a encontrar alojamiento cerca de universidades de forma más fácil y confiable.",
    quickLinks: "Enlaces útiles",
    contact: "Contacto",
    home: "Inicio",
    listings: "Anuncios",
    becomeHost: "Ser anfitrión",
    support: "Soporte",
    follow: "Síguenos",
    whatsapp: "WhatsApp",
    instagram: "Instagram",
    email: "Email",
    privacy: "Política de privacidad",
    rights: "Todos los derechos reservados.",
  },
};

export default function Footer() {
  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);

  const whatsappNumber = "212682022035"; // بدلو برقمك بلا +
  const email = "samiyoussoufi0@gmail.com"; // بدلو بإيميلك
  const instagramUrl = "https://instagram.com/"; // بدلو برابط إنستغرام ديالك

  useEffect(() => {
    setLang(getSavedLanguage());
  }, []);

  useEffect(() => {
    saveLanguage(lang);
  }, [lang]);

  const t = translations[lang];
  const isRTL = lang === "darija" || lang === "ar";

  return (
    <footer dir={isRTL ? "rtl" : "ltr"} className="bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <a href="/" className="inline-flex items-center mb-4">
            <img
              src="/logo.png"
              alt="Maskan Student Logo"
              className="h-16 w-auto"
            />
          </a>

          <h2 className="text-2xl font-bold mb-3 text-start">{t.aboutTitle}</h2>
          <p className="text-white/70 leading-7 max-w-xl text-start">
            {t.aboutText}
          </p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4 text-start">{t.quickLinks}</h3>
          <div className="flex flex-col gap-3 text-white/80 text-start">
            <a href="/" className="hover:text-white transition">
              {t.home}
            </a>
            <a href="/listings" className="hover:text-white transition">
              {t.listings}
            </a>
            <a href="/become-host" className="hover:text-white transition">
              {t.becomeHost}
            </a>
            <a href="/contact" className="hover:text-white transition">
              {t.contact}
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4 text-start">{t.follow}</h3>
          <div className="flex flex-col gap-3 text-white/80 text-start">
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              {t.whatsapp}
            </a>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              {t.instagram}
            </a>

            <a
              href={`mailto:${email}`}
              className="hover:text-white transition"
            >
              {t.email}
            </a>

            <a href="/contact" className="hover:text-white transition">
              {t.support}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row gap-3 md:items-center md:justify-between text-white/60 text-sm">
          <p>© {new Date().getFullYear()} Maskan Student. {t.rights}</p>

          <div className="flex gap-4">
            <a href="/contact" className="hover:text-white transition">
              {t.contact}
            </a>
            <a href="/privacy" className="hover:text-white transition">
              {t.privacy}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}