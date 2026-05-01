"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { DEFAULT_LANG, Lang, getSavedLanguage, saveLanguage } from "@/lib/language";
import Footer from "@/components/Footer";

type Property = {
  id: number;
  title: string;
  city: string;
  price: string;
  image: string | null;
  details: string | null;
  description: string | null;
  university: string | null;
  gender_preference: string | null;
  room_type: string | null;
  bills_included: boolean | null;
  furnished: boolean | null;
  owner_phone: string | null;
  owner_email: string | null;
  created_at?: string;
};

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80";

const translations = {
  darija: {
    brand: "Maskan Student",
    home: "الرئيسية",
    contact: "تواصل معنا",
    title: "السكنات المتوفرة",
    subtitle: "قلّب على السكن اللي ناسبك",
    loading: "كيتحمّلو الإعلانات...",
    noResults: "ما لقينا حتى سكن بهاد الفيلترات.",
    city: "المدينة",
    university: "الجامعة",
    search: "قلّب",
    reset: "مسح الفيلترات",
    sort: "ترتيب",
    newest: "الأحدث",
    priceLowHigh: "الثمن من الرخيص للغالي",
    priceHighLow: "الثمن من الغالي للرخيص",
    near: "قريب من",
    view: "شوف التفاصيل",
    cityPlaceholder: "تطوان، مرتيل، طنجة...",
    universityPlaceholder: "الكلية، OFPPT، ENSA...",
  },
  ar: {
    brand: "Maskan Student",
    home: "الرئيسية",
    contact: "تواصل معنا",
    title: "السكنات المتاحة",
    subtitle: "ابحث عن السكن المناسب لك",
    loading: "جارٍ تحميل الإعلانات...",
    noResults: "لم نجد أي سكن بهذه الفلاتر.",
    city: "المدينة",
    university: "الجامعة",
    search: "بحث",
    reset: "مسح الفلاتر",
    sort: "الترتيب",
    newest: "الأحدث",
    priceLowHigh: "السعر من الأقل إلى الأعلى",
    priceHighLow: "السعر من الأعلى إلى الأقل",
    near: "قريب من",
    view: "عرض التفاصيل",
    cityPlaceholder: "تطوان، مرتيل، طنجة...",
    universityPlaceholder: "الكلية، OFPPT، ENSA...",
  },
  en: {
    brand: "Maskan Student",
    home: "Home",
    contact: "Contact",
    title: "Available Listings",
    subtitle: "Find the student stay that fits you",
    loading: "Loading listings...",
    noResults: "No listings found with these filters.",
    city: "City",
    university: "University",
    search: "Search",
    reset: "Reset filters",
    sort: "Sort",
    newest: "Newest",
    priceLowHigh: "Price: Low to High",
    priceHighLow: "Price: High to Low",
    near: "Near",
    view: "View details",
    cityPlaceholder: "Tetouan, Martil, Tangier...",
    universityPlaceholder: "Faculty, OFPPT, ENSA...",
  },
  fr: {
    brand: "Maskan Student",
    home: "Accueil",
    contact: "Contact",
    title: "Logements disponibles",
    subtitle: "Trouvez le logement étudiant qui vous convient",
    loading: "Chargement des annonces...",
    noResults: "Aucune annonce trouvée avec ces filtres.",
    city: "Ville",
    university: "Université",
    search: "Rechercher",
    reset: "Réinitialiser",
    sort: "Trier",
    newest: "Plus récentes",
    priceLowHigh: "Prix croissant",
    priceHighLow: "Prix décroissant",
    near: "Près de",
    view: "Voir détails",
    cityPlaceholder: "Tétouan, Martil, Tanger...",
    universityPlaceholder: "Faculté, OFPPT, ENSA...",
  },
  es: {
    brand: "Maskan Student",
    home: "Inicio",
    contact: "Contacto",
    title: "Alojamientos disponibles",
    subtitle: "Encuentra el alojamiento estudiantil ideal",
    loading: "Cargando anuncios...",
    noResults: "No se encontraron anuncios con estos filtros.",
    city: "Ciudad",
    university: "Universidad",
    search: "Buscar",
    reset: "Limpiar filtros",
    sort: "Ordenar",
    newest: "Más nuevos",
    priceLowHigh: "Precio: menor a mayor",
    priceHighLow: "Precio: mayor a menor",
    near: "Cerca de",
    view: "Ver detalles",
    cityPlaceholder: "Tetuán, Martil, Tánger...",
    universityPlaceholder: "Facultad, OFPPT, ENSA...",
  },
};

function parsePrice(price: string | null | undefined) {
  if (!price) return 0;
  const match = String(price).match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function ListingsPageContent() {
  const searchParams = useSearchParams();

  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);
  const [loading, setLoading] = useState(true);
  const [properties, setProperties] = useState<Property[]>([]);

  const [city, setCity] = useState(searchParams.get("city") || "");
  const [university, setUniversity] = useState(searchParams.get("university") || "");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    setLang(getSavedLanguage());
  }, []);

  useEffect(() => {
    saveLanguage(lang);
  }, [lang]);

  useEffect(() => {
    setCity(searchParams.get("city") || "");
    setUniversity(searchParams.get("university") || "");
  }, [searchParams]);

  useEffect(() => {
    const fetchListings = async () => {
      setLoading(true);

      let query = supabase.from("properties").select("*");

      if (city.trim()) {
        query = query.ilike("city", `%${city.trim()}%`);
      }

      if (university.trim()) {
        query = query.ilike("university", `%${university.trim()}%`);
      }

      const { data, error } = await query.order("created_at", { ascending: false });

      if (error) {
        setProperties([]);
      } else {
        setProperties(data || []);
      }

      setLoading(false);
    };

    fetchListings();
  }, [city, university]);

  const t = translations[lang];
  const isRTL = lang === "darija" || lang === "ar";

  const filteredProperties = useMemo(() => {
    const items = [...properties];

    if (sortBy === "price-low-high") {
      items.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    } else if (sortBy === "price-high-low") {
      items.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    } else {
      items.sort(
        (a, b) =>
          new Date(b.created_at || 0).getTime() -
          new Date(a.created_at || 0).getTime()
      );
    }

    return items;
  }, [properties, sortBy]);

  const handleReset = () => {
    setCity("");
    setUniversity("");
    setSortBy("newest");
    window.location.href = "/listings";
  };

  return (
    <main dir={isRTL ? "rtl" : "ltr"} className="min-h-screen bg-[#f8f6f2]">
      <section className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Maskan Student Logo"
              className="h-14 w-auto"
            />
          </div>

          <div className="flex gap-3 items-center flex-wrap">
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
              href="/contact"
              className="border border-white px-5 py-2 rounded-xl hover:bg-white hover:text-black transition"
            >
              {t.contact}
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-start">{t.title}</h1>
          <p className="text-gray-600 mt-2 text-start">{t.subtitle}</p>
        </div>

        <div className="bg-white rounded-2xl shadow p-5 mb-8">
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2 text-start">
                {t.city}
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder={t.cityPlaceholder}
                className="w-full border rounded-xl p-3 outline-none text-start"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-start">
                {t.university}
              </label>
              <input
                type="text"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                placeholder={t.universityPlaceholder}
                className="w-full border rounded-xl p-3 outline-none text-start"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-start">
                {t.sort}
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none bg-white"
              >
                <option value="newest">{t.newest}</option>
                <option value="price-low-high">{t.priceLowHigh}</option>
                <option value="price-high-low">{t.priceHighLow}</option>
              </select>
            </div>

            <div className="flex items-end gap-3">
              <button
                onClick={() => window.location.reload()}
                className="flex-1 bg-slate-900 text-white px-5 py-3 rounded-xl font-semibold"
              >
                {t.search}
              </button>
              <button
                onClick={handleReset}
                className="flex-1 border border-gray-300 bg-white px-5 py-3 rounded-xl font-semibold"
              >
                {t.reset}
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl shadow p-8">
            <p className="text-lg text-start">{t.loading}</p>
          </div>
        ) : filteredProperties.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-8">
            <p className="text-lg text-start">{t.noResults}</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProperties.map((property) => (
              <a
                key={property.id}
                href={`/property/${property.id}`}
                className="bg-white rounded-2xl shadow overflow-hidden block transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <img
                  src={
                    property.image && property.image.trim() !== ""
                      ? property.image
                      : FALLBACK_IMAGE
                  }
                  alt={property.title}
                  className="w-full h-64 object-cover"
                />

                <div className="p-5">
                  <p className="text-sm text-slate-500 mb-1 text-start">
                    {property.city}
                  </p>

                  <h2 className="text-2xl font-semibold mb-2 text-start">
                    {property.title}
                  </h2>

                  {property.university && (
                    <p className="text-sm text-gray-600 mb-2 text-start">
                      {t.near}: {property.university}
                    </p>
                  )}

                  <p className="text-gray-500 mb-2 text-start">
                    {property.details}
                  </p>

                  <p className="text-2xl font-bold mb-4 text-start">
                    {property.price}
                  </p>

                  <span className="inline-block bg-slate-900 text-white px-4 py-2 rounded-xl font-semibold">
                    {t.view}
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}

export default function ListingsPage() {
  return (
    <Suspense fallback={<div className="p-6">Loading...</div>}>
      <ListingsPageContent />
    </Suspense>
  );
}
