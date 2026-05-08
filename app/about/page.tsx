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
  en: {
    home: "Home",
    listings: "Listings",
    contact: "Contact",
    title: "About Maskan Student",
    subtitle:
      "Maskan Student helps students in Morocco find housing near universities in an easier and safer way.",
    missionTitle: "Our Mission",
    missionText:
      "We aim to simplify student housing by connecting students with trusted hosts and verified listings.",
    studentsTitle: "For Students",
    studentsText:
      "Students can search by city, university, and price, then contact hosts easily.",
    hostsTitle: "For Hosts",
    hostsText:
      "Hosts can publish listings and reach students searching for accommodation.",
    trustTitle: "Trust & Safety",
    trustText:
      "We use login, host verification, and admin approval to reduce spam and fake listings.",
    ctaTitle: "Ready to start?",
    ctaText:
      "Browse student housing or become a host and publish your listing.",
    browse: "Browse Listings",
    becomeHost: "Become a Host",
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

  const t = translations.en;

  return (
    <main className="min-h-screen bg-[#f8f6f2] text-slate-900">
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
            <a
              href="/"
              className="rounded-xl border border-white px-5 py-2 text-white transition hover:bg-white hover:text-black"
            >
              {t.home}
            </a>

            <a
              href="/listings"
              className="rounded-xl border border-white px-5 py-2 text-white transition hover:bg-white hover:text-black"
            >
              {t.listings}
            </a>

            <a
              href="/contact"
              className="rounded-xl bg-white px-5 py-2 text-black transition hover:opacity-90"
            >
              {t.contact}
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="mb-8 rounded-2xl bg-white p-6 text-slate-900 shadow md:p-10">
          <h1 className="mb-4 text-start text-5xl font-bold text-slate-900">
            {t.title}
          </h1>

          <p className="text-start text-lg leading-8 text-gray-700">
            {t.subtitle}
          </p>
        </div>

        <div className="mb-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 text-slate-900 shadow">
            <h2 className="mb-3 text-start text-2xl font-bold text-slate-900">
              {t.missionTitle}
            </h2>

            <p className="text-start leading-8 text-gray-700">
              {t.missionText}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 text-slate-900 shadow">
            <h2 className="mb-3 text-start text-2xl font-bold text-slate-900">
              {t.trustTitle}
            </h2>

            <p className="text-start leading-8 text-gray-700">
              {t.trustText}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 text-slate-900 shadow">
            <h2 className="mb-3 text-start text-2xl font-bold text-slate-900">
              {t.studentsTitle}
            </h2>

            <p className="text-start leading-8 text-gray-700">
              {t.studentsText}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 text-slate-900 shadow">
            <h2 className="mb-3 text-start text-2xl font-bold text-slate-900">
              {t.hostsTitle}
            </h2>

            <p className="text-start leading-8 text-gray-700">
              {t.hostsText}
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900 p-6 text-white shadow md:p-10">
          <h2 className="mb-3 text-start text-3xl font-bold">
            {t.ctaTitle}
          </h2>

          <p className="mb-6 text-start text-white/80">
            {t.ctaText}
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="/listings"
              className="rounded-xl bg-white px-6 py-3 font-semibold text-black transition hover:opacity-90"
            >
              {t.browse}
            </a>

            <a
              href="/become-host"
              className="rounded-xl border border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-black"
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
