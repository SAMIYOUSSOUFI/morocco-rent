"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_LANG,
  Lang,
  getSavedLanguage,
  saveLanguage,
} from "@/lib/language";
import Footer from "@/components/Footer";

const translations = {
  darija: {
    home: "الرئيسية",
    listings: "الغرف",
    title: "تواصل معنا و الدعم",
    subtitle:
      "محتاج مساعدة فالسكن؟ ولا بغيتي تزيد إعلان كهوست؟ تواصل معنا بسرعة عبر واتساب أو الإيميل.",
    studentsTitle: "للطلبة",
    studentsText: "سولنا على الغرف، المدن، الجامعات، الثمن، أو المساعدة فالحجز.",
    hostsTitle: "للهوست",
    hostsText: "وثّق الحساب ديالك وزيد إعلانات سكن الطلبة بطريقة موثوقة.",
    quickContact: "تواصل سريع",
    whatsapp: "تواصل بواتساب",
    email: "صيفط Email",
    formTitle: "صيفط لينا رسالة",
    formText: "كتب الرسالة ديالك وكملها فواتساب.",
    name: "الاسم ديالك",
    message: "الرسالة ديالك",
    namePlaceholder: "Sami",
    messagePlaceholder: "سلام، محتاج مساعدة فـ...",
    sendWhatsapp: "صيفط فواتساب",
    reply: "كنجاوبو فـ أقرب وقت ممكن.",
    defaultText: "سلام، محتاج مساعدة من Maskan Student.",
  },
  ar: {
    home: "الرئيسية",
    listings: "الغرف",
    title: "تواصل معنا والدعم",
    subtitle:
      "هل تحتاج مساعدة في إيجاد السكن؟ أو تريد إضافة إعلان كمضيف؟ تواصل معنا عبر واتساب أو البريد الإلكتروني.",
    studentsTitle: "للطلاب",
    studentsText: "اسألنا عن الغرف، المدن، الجامعات، الأسعار، أو المساعدة في الحجز.",
    hostsTitle: "للمضيفين",
    hostsText: "وثّق حسابك وانشر إعلانات سكن طلابي موثوقة.",
    quickContact: "تواصل سريع",
    whatsapp: "تواصل عبر واتساب",
    email: "إرسال بريد",
    formTitle: "أرسل لنا رسالة",
    formText: "اكتب رسالتك وأكملها عبر واتساب.",
    name: "اسمك",
    message: "رسالتك",
    namePlaceholder: "Sami",
    messagePlaceholder: "السلام عليكم، أحتاج مساعدة في...",
    sendWhatsapp: "إرسال عبر واتساب",
    reply: "نحاول الرد في أقرب وقت ممكن.",
    defaultText: "السلام عليكم، أحتاج مساعدة من Maskan Student.",
  },
  en: {
    home: "Home",
    listings: "Listings",
    title: "Contact & Support",
    subtitle:
      "Need help finding student housing? Are you a host and want to add your listing? Contact us directly by WhatsApp or email.",
    studentsTitle: "For Students",
    studentsText: "Ask about rooms, cities, universities, prices, or booking help.",
    hostsTitle: "For Hosts",
    hostsText: "Verify your account and publish trusted student housing listings.",
    quickContact: "Quick Contact",
    whatsapp: "Contact on WhatsApp",
    email: "Send Email",
    formTitle: "Send us a message",
    formText: "Write your message and continue on WhatsApp.",
    name: "Your name",
    message: "Your message",
    namePlaceholder: "Sami",
    messagePlaceholder: "Salam, I need help with...",
    sendWhatsapp: "Send on WhatsApp",
    reply: "We usually reply as soon as possible.",
    defaultText: "Hello, I need help from Maskan Student.",
  },
  fr: {
    home: "Accueil",
    listings: "Annonces",
    title: "Contact & Support",
    subtitle:
      "Besoin d’aide pour trouver un logement étudiant ? Vous êtes hôte et vous voulez ajouter une annonce ? Contactez-nous par WhatsApp ou email.",
    studentsTitle: "Pour les étudiants",
    studentsText:
      "Posez vos questions sur les chambres, les villes, les universités, les prix ou la réservation.",
    hostsTitle: "Pour les hôtes",
    hostsText:
      "Vérifiez votre compte et publiez des annonces de logement étudiant fiables.",
    quickContact: "Contact rapide",
    whatsapp: "Contacter sur WhatsApp",
    email: "Envoyer un email",
    formTitle: "Envoyez-nous un message",
    formText: "Écrivez votre message et continuez sur WhatsApp.",
    name: "Votre nom",
    message: "Votre message",
    namePlaceholder: "Sami",
    messagePlaceholder: "Bonjour, j’ai besoin d’aide pour...",
    sendWhatsapp: "Envoyer sur WhatsApp",
    reply: "Nous répondons dès que possible.",
    defaultText: "Bonjour, j’ai besoin d’aide de Maskan Student.",
  },
  es: {
    home: "Inicio",
    listings: "Anuncios",
    title: "Contacto y soporte",
    subtitle:
      "¿Necesitas ayuda para encontrar alojamiento estudiantil? ¿Eres anfitrión y quieres añadir un anuncio? Contáctanos por WhatsApp o email.",
    studentsTitle: "Para estudiantes",
    studentsText:
      "Pregunta sobre habitaciones, ciudades, universidades, precios o ayuda con reservas.",
    hostsTitle: "Para anfitriones",
    hostsText:
      "Verifica tu cuenta y publica anuncios confiables de alojamiento estudiantil.",
    quickContact: "Contacto rápido",
    whatsapp: "Contactar por WhatsApp",
    email: "Enviar email",
    formTitle: "Envíanos un mensaje",
    formText: "Escribe tu mensaje y continúa por WhatsApp.",
    name: "Tu nombre",
    message: "Tu mensaje",
    namePlaceholder: "Sami",
    messagePlaceholder: "Hola, necesito ayuda con...",
    sendWhatsapp: "Enviar por WhatsApp",
    reply: "Normalmente respondemos lo antes posible.",
    defaultText: "Hola, necesito ayuda de Maskan Student.",
  },
};

export default function ContactPage() {
  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const whatsappNumber = "212682022035";
  const email = "samiyoussoufi0@gmail.com";

  useEffect(() => {
    setLang(getSavedLanguage());
  }, []);

  useEffect(() => {
    saveLanguage(lang);
  }, [lang]);

  const t = translations[lang];
  const isRTL = lang === "darija" || lang === "ar";

  const whatsappText = `${t.title}\nName: ${name || "..."}\nMessage: ${
    message || t.defaultText
  }`;

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappText
  )}`;

  const emailLink = `mailto:${email}?subject=Maskan Student Contact&body=${encodeURIComponent(
    whatsappText
  )}`;

  return (
    <main
      dir={isRTL ? "rtl" : "ltr"}
      className="min-h-screen bg-[#f8f6f2] text-slate-900"
    >
      <section className="bg-slate-900 text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8">
          <a href="/" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Maskan Student Logo"
              className="h-14 w-auto"
            />
          </a>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
              className="rounded-xl bg-white px-4 py-2 text-black outline-none"
            >
              <option value="darija">DAR</option>
              <option value="ar">AR</option>
              <option value="en">EN</option>
              <option value="fr">FR</option>
              <option value="es">ES</option>
            </select>

            <a
              href="/"
              className="rounded-xl border border-white px-5 py-2 text-white transition hover:bg-white hover:text-black"
            >
              {t.home}
            </a>

            <a
              href="/listings"
              className="rounded-xl bg-white px-5 py-2 text-black transition hover:opacity-90"
            >
              {t.listings}
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div>
            <h1 className="mb-4 text-start text-4xl font-bold text-slate-900 md:text-5xl">
              {t.title}
            </h1>

            <p className="mb-8 text-start text-lg leading-8 text-gray-600">
              {t.subtitle}
            </p>

            <div className="mb-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-6 text-slate-900 shadow">
                <h2 className="mb-2 text-start text-xl font-bold text-slate-900">
                  {t.studentsTitle}
                </h2>
                <p className="text-start text-gray-600">{t.studentsText}</p>
              </div>

              <div className="rounded-2xl bg-white p-6 text-slate-900 shadow">
                <h2 className="mb-2 text-start text-xl font-bold text-slate-900">
                  {t.hostsTitle}
                </h2>
                <p className="text-start text-gray-600">{t.hostsText}</p>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 text-slate-900 shadow">
              <h2 className="mb-3 text-start text-2xl font-bold text-slate-900">
                {t.quickContact}
              </h2>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl bg-green-600 px-6 py-4 text-center font-semibold text-white transition hover:opacity-90"
                >
                  {t.whatsapp}
                </a>

                <a
                  href={emailLink}
                  className="rounded-xl bg-slate-900 px-6 py-4 text-center font-semibold text-white transition hover:opacity-90"
                >
                  {t.email}
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 text-slate-900 shadow md:p-8">
            <h2 className="mb-2 text-start text-3xl font-bold text-slate-900">
              {t.formTitle}
            </h2>

            <p className="mb-6 text-start text-gray-600">{t.formText}</p>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-start text-sm font-semibold text-slate-900">
                  {t.name}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="w-full rounded-xl border border-gray-300 bg-white p-3 text-start text-slate-900 outline-none placeholder:text-gray-400 focus:border-slate-900"
                />
              </div>

              <div>
                <label className="mb-2 block text-start text-sm font-semibold text-slate-900">
                  {t.message}
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.messagePlaceholder}
                  className="h-36 w-full resize-none rounded-xl border border-gray-300 bg-white p-3 text-start text-slate-900 outline-none placeholder:text-gray-400 focus:border-slate-900"
                />
              </div>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="block w-full rounded-xl bg-green-600 px-6 py-4 text-center font-semibold text-white transition hover:opacity-90"
              >
                {t.sendWhatsapp}
              </a>

              <p className="text-center text-sm text-gray-500">{t.reply}</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
