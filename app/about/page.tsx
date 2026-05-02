"use client";

import { useEffect, useState } from "react";
import { DEFAULT_LANG, Lang, getSavedLanguage, saveLanguage } from "@/lib/language";
import Footer from "@/components/Footer";

const translations = {
  darija: {
    home: "الرئيسية",
    listings: "الغرف",
    contact: "تواصل معنا",
    title: "على Maskan Student",
    subtitle:
      "Maskan Student منصة بسيطة كتعاون الطلبة فالمغرب يلقاو سكن قريب للجامعة بطريقة أسهل وأكثر ثقة.",
    missionTitle: "شنو هو الهدف ديالنا؟",
    missionText:
      "الهدف ديالنا هو نسهلو على الطلبة يلقاو غرف، ستوديوهات، وشقق مشتركة قريبة من الجامعات بلا صداع وبمعلومات واضحة.",
    studentsTitle: "للطلاب",
    studentsText:
      "الطالب يقدر يقلب على السكن حسب المدينة والجامعة والثمن، ويتواصل بسهولة مع المالك أو الهوست.",
    hostsTitle: "للهوست",
    hostsText:
      "أصحاب السكن يقدرو يزيدو الإعلانات ديالهم، ومن بعد التحقق يقدرو يوصلو لطلبة كيقلبو على سكن.",
    trustTitle: "الثقة والأمان",
    trustText:
      "كنحاولو نخليو المنصة أكثر أمانًا عبر login، host verification، وadmin approval باش نقللو من spam والإعلانات الوهمية.",
    ctaTitle: "بغيتي تبدا؟",
    ctaText:
      "قلب على سكن، ولا ولي هوست وزيد إعلانك.",
    browse: "شوف السكنات",
    becomeHost: "ولي هوست",
  },
  ar: {
    home: "الرئيسية",
    listings: "الغرف",
    contact: "تواصل معنا",
    title: "عن Maskan Student",
    subtitle:
      "Maskan Student منصة تساعد الطلاب في المغرب على إيجاد سكن قريب من الجامعة بطريقة أسهل وأكثر ثقة.",
    missionTitle: "ما هدفنا؟",
    missionText:
      "هدفنا هو تسهيل إيجاد غرف، استوديوهات، وشقق مشتركة قريبة من الجامعات مع معلومات واضحة.",
    studentsTitle: "للطلاب",
    studentsText:
      "يمكن للطالب البحث عن السكن حسب المدينة والجامعة والسعر، والتواصل بسهولة مع المالك أو المضيف.",
    hostsTitle: "للمضيفين",
    hostsText:
      "يمكن لأصحاب السكن إضافة إعلاناتهم، وبعد التحقق يمكنهم الوصول إلى الطلاب الباحثين عن السكن.",
    trustTitle: "الثقة والأمان",
    trustText:
      "نحاول جعل المنصة أكثر أمانًا عبر تسجيل الدخول، التحقق من المضيف، وموافقة المشرف لتقليل الإعلانات الوهمية.",
    ctaTitle: "هل تريد البدء؟",
    ctaText:
      "ابحث عن سكن أو كن مضيفًا وأضف إعلانك.",
    browse: "تصفح السكنات",
    becomeHost: "كن مضيفًا",
  },
  en: {
    home: "Home",
    listings: "Listings",
    contact: "Contact",
    title: "About Maskan Student",
    subtitle:
      "Maskan Student is a simple platform that helps students in Morocco find housing near universities in an easier and more trusted way.",
    missionTitle: "Our Mission",
    missionText:
      "Our mission is to make it easier for students to find rooms, studios, and shared apartments near campuses with clear information.",
    studentsTitle: "For Students",
    studentsText:
      "Students can search housing by city, university, and price, then contact the owner or host easily.",
    hostsTitle: "For Hosts",
    hostsText:
      "Hosts can publish their housing listings, and after verification they can reach students looking for accommodation.",
    trustTitle: "Trust & Safety",
    trustText:
      "We improve safety with login, host verification, and admin approval to reduce spam and fake listings.",
    ctaTitle: "Ready to start?",
    ctaText:
      "Browse student housing or become a host and publish your listing.",
    browse: "Browse Listings",
    becomeHost: "Become a Host",
  },
  fr: {
    home: "Accueil",
    listings: "Annonces",
    contact: "Contact",
    title: "À propos de Maskan Student",
    subtitle:
      "Maskan Student est une plateforme simple qui aide les étudiants au Maroc à trouver un logement proche des universités.",
    missionTitle: "Notre mission",
    missionText:
      "Notre mission est de faciliter la recherche de chambres, studios et appartements partagés proches des campus avec des informations claires.",
    studentsTitle: "Pour les étudiants",
    studentsText:
      "Les étudiants peuvent chercher par ville, université et prix, puis contacter facilement le propriétaire ou l’hôte.",
    hostsTitle: "Pour les hôtes",
    hostsText:
      "Les hôtes peuvent publier leurs annonces, et après vérification, atteindre les étudiants qui cherchent un logement.",
    trustTitle: "Confiance et sécurité",
    trustText:
      "Nous améliorons la sécurité avec la connexion, la vérification des hôtes et l’approbation admin pour réduire les fausses annonces.",
    ctaTitle: "Prêt à commencer ?",
    ctaText:
      "Parcourez les logements ou devenez hôte et publiez votre annonce.",
    browse: "Voir les annonces",
    becomeHost: "Devenir hôte",
  },
  es: {
    home: "Inicio",
    listings: "Anuncios",
    contact: "Contacto",
    title: "Sobre Maskan Student",
    subtitle:
      "Maskan Student es una plataforma simple que ayuda a estudiantes en Marruecos a encontrar alojamiento cerca de universidades.",
    missionTitle: "Nuestra misión",
    missionText:
      "Nuestra misión es facilitar la búsqueda de habitaciones, estudios y pisos compartidos cerca de campus con información clara.",
    studentsTitle: "Para estudiantes",
    studentsText:
      "Los estudiantes pueden buscar por ciudad, universidad y precio, y contactar fácilmente con el propietario o anfitrión.",
    hostsTitle: "Para anfitriones",
    hostsText:
      "Los anfitriones pueden publicar sus anuncios y, después de la verificación, llegar a estudiantes que buscan alojamiento.",
    trustTitle: "Confianza y seguridad",
    trustText:
      "Mejoramos la seguridad con login, verificación de anfitriones y aprobación del admin para reducir anuncios falsos.",
    ctaTitle: "¿Listo para empezar?",
    ctaText:
      "Explora alojamientos o conviértete en anfitrión y publica tu anuncio.",
    browse: "Ver anuncios",
    becomeHost: "Ser anfitrión",
  },
};

export default function AboutPage() {
  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    setLang(getSavedLanguage());
  }, []);

  useEffect(() => {
    saveLanguage(lang);
  }, [lang]);

  const t = translations[lang];
  const isRTL = lang === "darija" || lang === "ar";

  return (
    <main dir={isRTL ? "rtl" : "ltr"} className="min-h-screen bg-[#f8f6f2]">
      <section className="bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Maskan Student Logo"
              className="h-14 w-auto"
            />
          </a>

          <div className="flex flex-wrap gap-3 items-center">
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
              className="bg-white text-black px-4 py-2 rounded-xl outline-none"
            >
              <option value="darija">DAR</option>
              <option value="ar">AR</option>
              <option value="en">EN</option>
              <option value="fr">FR</option>
              <option value="es">ES</option>
            </select>

            <a
              href="/"
              className="border border-white px-5 py-2 rounded-xl hover:bg-white hover:text-black transition"
            >
              {t.home}
            </a>

            <a
              href="/listings"
              className="border border-white px-5 py-2 rounded-xl hover:bg-white hover:text-black transition"
            >
              {t.listings}
            </a>

            <a
              href="/contact"
              className="bg-white text-black px-5 py-2 rounded-xl hover:opacity-90 transition"
            >
              {t.contact}
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-14">
        <div className="bg-white rounded-2xl shadow p-6 md:p-10 mb-8">
          <h1 className="text-5xl font-bold mb-4 text-start">{t.title}</h1>
          <p className="text-gray-600 text-lg leading-8 text-start">
            {t.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-2xl font-bold mb-3 text-start">
              {t.missionTitle}
            </h2>
            <p className="text-gray-700 leading-8 text-start">{t.missionText}</p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-2xl font-bold mb-3 text-start">
              {t.trustTitle}
            </h2>
            <p className="text-gray-700 leading-8 text-start">{t.trustText}</p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-2xl font-bold mb-3 text-start">
              {t.studentsTitle}
            </h2>
            <p className="text-gray-700 leading-8 text-start">{t.studentsText}</p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-2xl font-bold mb-3 text-start">
              {t.hostsTitle}
            </h2>
            <p className="text-gray-700 leading-8 text-start">{t.hostsText}</p>
          </div>
        </div>

        <div className="bg-slate-900 text-white rounded-2xl shadow p-6 md:p-10">
          <h2 className="text-3xl font-bold mb-3 text-start">{t.ctaTitle}</h2>
          <p className="text-white/80 mb-6 text-start">{t.ctaText}</p>

          <div className="flex flex-wrap gap-3">
            <a
              href="/listings"
              className="bg-white text-black px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition"
            >
              {t.browse}
            </a>

            <a
              href="/become-host"
              className="border border-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-black transition"
            >
              {t.becomeHost}
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}