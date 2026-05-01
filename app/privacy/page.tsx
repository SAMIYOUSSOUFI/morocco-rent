"use client";

import { useEffect, useState } from "react";
import { DEFAULT_LANG, Lang, getSavedLanguage, saveLanguage } from "@/lib/language";
import Footer from "@/components/Footer";

const translations = {
  darija: {
    home: "الرئيسية",
    listings: "الغرف",
    contact: "تواصل معنا",
    title: "سياسة الخصوصية",
    updated: "آخر تحديث: 2026",
    intro:
      "فـ Maskan Student كنحترمو الخصوصية ديالك. هاد الصفحة كتشرح شنو المعلومات اللي كنستعملو وعلاش.",
    section1Title: "1. المعلومات اللي كنطلبو",
    section1Text:
      "ممكن نطلبو منك الاسم، الإيميل، رقم الهاتف، المدينة، العنوان، ومعلومات السكن. إلا كنتي هوست، ممكن نطلبو وثيقة باش نتحققو من الحساب ديالك.",
    section2Title: "2. علاش كنستعملو المعلومات",
    section2Text:
      "كنستعملو المعلومات باش نخدمو الحساب ديالك، نعرضو الإعلانات، نسهلو التواصل بين الطلبة والهوست، ونحسنو الأمان والثقة فالموقع.",
    section3Title: "3. الوثائق ديال الهوست",
    section3Text:
      "الوثائق كتستعمل غير للتحقق من الهوست. ما خاصهاش تبان للناس العامة، وكنحاولو نحافظو عليها بطريقة آمنة.",
    section4Title: "4. مشاركة المعلومات",
    section4Text:
      "ما كنبيعوش المعلومات ديالك. ممكن نشاركو معلومات ضرورية فقط باش تتم الخدمة، بحال التواصل بين الطالب وصاحب السكن.",
    section5Title: "5. التواصل",
    section5Text:
      "إلى عندك شي سؤال على الخصوصية، تواصل معنا من صفحة Contact.",
  },
  ar: {
    home: "الرئيسية",
    listings: "الغرف",
    contact: "تواصل معنا",
    title: "سياسة الخصوصية",
    updated: "آخر تحديث: 2026",
    intro:
      "في Maskan Student نحترم خصوصيتك. تشرح هذه الصفحة المعلومات التي نجمعها وكيف نستخدمها.",
    section1Title: "1. المعلومات التي نطلبها",
    section1Text:
      "قد نطلب الاسم، البريد الإلكتروني، رقم الهاتف، المدينة، العنوان، ومعلومات السكن. إذا كنت مضيفًا، قد نطلب وثيقة للتحقق من حسابك.",
    section2Title: "2. لماذا نستخدم المعلومات",
    section2Text:
      "نستخدم المعلومات لتشغيل حسابك، عرض الإعلانات، تسهيل التواصل بين الطلاب والمضيفين، وتحسين الأمان والثقة في الموقع.",
    section3Title: "3. وثائق المضيفين",
    section3Text:
      "تُستخدم الوثائق فقط للتحقق من المضيف. لا يجب أن تظهر للعامة، ونحاول الحفاظ عليها بطريقة آمنة.",
    section4Title: "4. مشاركة المعلومات",
    section4Text:
      "لا نبيع معلوماتك. قد نشارك فقط المعلومات الضرورية لإتمام الخدمة، مثل التواصل بين الطالب وصاحب السكن.",
    section5Title: "5. التواصل",
    section5Text:
      "إذا كان لديك أي سؤال حول الخصوصية، تواصل معنا عبر صفحة Contact.",
  },
  en: {
    home: "Home",
    listings: "Listings",
    contact: "Contact",
    title: "Privacy Policy",
    updated: "Last updated: 2026",
    intro:
      "At Maskan Student, we respect your privacy. This page explains what information we collect and how we use it.",
    section1Title: "1. Information we collect",
    section1Text:
      "We may collect your name, email, phone number, city, address, and housing information. If you are a host, we may request one document to verify your account.",
    section2Title: "2. How we use information",
    section2Text:
      "We use information to manage accounts, show listings, help students and hosts communicate, and improve safety and trust on the platform.",
    section3Title: "3. Host documents",
    section3Text:
      "Host documents are used only for verification. They should not be publicly visible, and we try to keep them protected.",
    section4Title: "4. Sharing information",
    section4Text:
      "We do not sell your information. We may share necessary information only to provide the service, such as communication between students and hosts.",
    section5Title: "5. Contact",
    section5Text:
      "If you have any privacy questions, please contact us through the Contact page.",
  },
  fr: {
    home: "Accueil",
    listings: "Annonces",
    contact: "Contact",
    title: "Politique de confidentialité",
    updated: "Dernière mise à jour : 2026",
    intro:
      "Chez Maskan Student, nous respectons votre vie privée. Cette page explique les informations que nous collectons et comment nous les utilisons.",
    section1Title: "1. Informations collectées",
    section1Text:
      "Nous pouvons collecter votre nom, email, numéro de téléphone, ville, adresse et informations de logement. Si vous êtes hôte, nous pouvons demander un document pour vérifier votre compte.",
    section2Title: "2. Utilisation des informations",
    section2Text:
      "Nous utilisons les informations pour gérer les comptes, afficher les annonces, faciliter le contact entre étudiants et hôtes, et améliorer la sécurité.",
    section3Title: "3. Documents des hôtes",
    section3Text:
      "Les documents des hôtes sont utilisés uniquement pour la vérification. Ils ne doivent pas être visibles publiquement, et nous essayons de les protéger.",
    section4Title: "4. Partage des informations",
    section4Text:
      "Nous ne vendons pas vos informations. Nous pouvons partager uniquement les informations nécessaires au service.",
    section5Title: "5. Contact",
    section5Text:
      "Pour toute question sur la confidentialité, contactez-nous via la page Contact.",
  },
  es: {
    home: "Inicio",
    listings: "Anuncios",
    contact: "Contacto",
    title: "Política de privacidad",
    updated: "Última actualización: 2026",
    intro:
      "En Maskan Student respetamos tu privacidad. Esta página explica qué información recopilamos y cómo la usamos.",
    section1Title: "1. Información que recopilamos",
    section1Text:
      "Podemos recopilar tu nombre, email, teléfono, ciudad, dirección e información de alojamiento. Si eres anfitrión, podemos solicitar un documento para verificar tu cuenta.",
    section2Title: "2. Cómo usamos la información",
    section2Text:
      "Usamos la información para gestionar cuentas, mostrar anuncios, facilitar la comunicación entre estudiantes y anfitriones, y mejorar la seguridad.",
    section3Title: "3. Documentos de anfitriones",
    section3Text:
      "Los documentos de anfitriones se usan solo para verificación. No deben ser visibles públicamente, e intentamos mantenerlos protegidos.",
    section4Title: "4. Compartir información",
    section4Text:
      "No vendemos tu información. Podemos compartir solo la información necesaria para ofrecer el servicio.",
    section5Title: "5. Contacto",
    section5Text:
      "Si tienes preguntas sobre privacidad, contáctanos desde la página Contact.",
  },
};

export default function PrivacyPage() {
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

      <section className="max-w-4xl mx-auto px-6 py-14">
        <div className="bg-white rounded-2xl shadow p-6 md:p-10">
          <h1 className="text-4xl font-bold mb-2 text-start">{t.title}</h1>
          <p className="text-gray-500 mb-8 text-start">{t.updated}</p>

          <p className="text-gray-700 leading-8 text-lg mb-8 text-start">
            {t.intro}
          </p>

          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-3 text-start">
                {t.section1Title}
              </h2>
              <p className="text-gray-700 leading-8 text-start">
                {t.section1Text}
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3 text-start">
                {t.section2Title}
              </h2>
              <p className="text-gray-700 leading-8 text-start">
                {t.section2Text}
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3 text-start">
                {t.section3Title}
              </h2>
              <p className="text-gray-700 leading-8 text-start">
                {t.section3Text}
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3 text-start">
                {t.section4Title}
              </h2>
              <p className="text-gray-700 leading-8 text-start">
                {t.section4Text}
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3 text-start">
                {t.section5Title}
              </h2>
              <p className="text-gray-700 leading-8 text-start">
                {t.section5Text}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}