"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import {
  DEFAULT_LANG,
  Lang,
  getSavedLanguage,
  saveLanguage,
} from "@/lib/language";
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
    emptyTitle: "قريباً غادي تلقى هنا سكنات مخصصة للطلبة",
    emptyText:
      "Maskan Student كيساعد الطلبة يلقاو غرف، ستوديوهات وشقق قريبة من الجامعات فالمغرب. خدامين دابا على إضافة سكنات موثوقة للطلبة والطالبات.",
    emptyStudent: "كتقلب على سكن؟",
    emptyStudentText:
      "تواصل معانا وقل لينا المدينة والجامعة اللي كتقلب حداها.",
    emptyOwner: "عندك سكن للطلبة؟",
    emptyOwnerText:
      "تواصل معانا باش نعاونوك تضيف السكن ديالك للطلبة.",
    contactUs: "تواصل معانا",
    addHousing: "ضيف سكن",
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
    emptyTitle: "قريبًا ستجد هنا سكنات مخصصة للطلاب",
    emptyText:
      "يساعد Maskan Student الطلاب في العثور على غرف واستوديوهات وشقق قريبة من الجامعات في المغرب. نعمل حاليًا على إضافة سكنات موثوقة للطلاب والطالبات.",
    emptyStudent: "هل تبحث عن سكن؟",
    emptyStudentText:
      "تواصل معنا وأخبرنا بالمدينة والجامعة التي تبحث بالقرب منها.",
    emptyOwner: "هل لديك سكن للطلاب؟",
    emptyOwnerText:
      "تواصل معنا لإضافة سكنك للطلاب على Maskan Student.",
    contactUs: "تواصل معنا",
    addHousing: "أضف سكنًا",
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
    emptyTitle: "Student housing listings are coming soon",
    emptyText:
      "Maskan Student helps students find rooms, studios and apartments near universities in Morocco. We are currently adding trusted housing for students.",
    emptyStudent: "Looking for student housing?",
    emptyStudentText:
      "Contact us and tell us the city and university where you are looking for accommodation.",
    emptyOwner: "Have student accommodation?",
    emptyOwnerText:
      "Contact us to add your student accommodation to Maskan Student.",
    contactUs: "Contact us",
    addHousing: "Add a listing",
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
    emptyTitle: "Les logements étudiants arrivent bientôt",
    emptyText:
      "Maskan Student aide les étudiants à trouver des chambres, studios et appartements près des universités au Maroc. Nous ajoutons actuellement des logements fiables pour les étudiants.",
    emptyStudent: "Vous cherchez un logement étudiant ?",
    emptyStudentText:
      "Contactez-nous et indiquez-nous la ville et l'université près desquelles vous recherchez un logement.",
    emptyOwner: "Vous proposez un logement étudiant ?",
    emptyOwnerText:
      "Contactez-nous pour ajouter votre logement étudiant sur Maskan Student.",
    contactUs: "Nous contacter",
    addHousing: "Ajouter un logement",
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
    emptyTitle: "Próximamente encontrarás alojamientos para estudiantes",
    emptyText:
      "Maskan Student ayuda a los estudiantes a encontrar habitaciones, estudios y apartamentos cerca de universidades en Marruecos. Actualmente estamos incorporando alojamientos de confianza.",
    emptyStudent: "¿Buscas alojamiento para estudiantes?",
    emptyStudentText:
      "Contáctanos e indícanos la ciudad y la universidad cerca de la que buscas alojamiento.",
    emptyOwner: "¿Ofreces alojamiento para estudiantes?",
    emptyOwnerText:
      "Contáctanos para añadir tu alojamiento para estudiantes a Maskan Student.",
    contactUs: "Contáctanos",
    addHousing: "Publicar alojamiento",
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
  const [university, setUniversity] = useState(
    searchParams.get("university") || ""
  );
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

      const { data, error } = await query.order("created_at", {
        ascending: false,
      });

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
    <main
      dir={isRTL ? "rtl" : "ltr"}
      className="min-h-screen bg-[#f8f6f2] text-slate-900"
    >
      <section className="bg-slate-900 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Maskan Student Logo"
              className="h-14 w-auto"
            />
          </div>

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
              href="/contact"
              className="rounded-xl border border-white px-5 py-2 text-white transition hover:bg-white hover:text-black"
            >
              {t.contact}
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8">
          <h1 className="text-start text-4xl font-bold text-slate-900">
            {t.title}
          </h1>
          <p className="mt-2 text-start text-gray-600">{t.subtitle}</p>
        </div>

        <div className="mb-8 rounded-2xl bg-white p-5 text-slate-900 shadow">
          <div className="grid gap-4 md:grid-cols-4">
            <div>
              <label className="mb-2 block text-start text-sm font-semibold text-slate-900">
                {t.city}
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder={t.cityPlaceholder}
                className="w-full rounded-xl border border-gray-300 bg-white p-3 text-start text-slate-900 outline-none placeholder:text-gray-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-start text-sm font-semibold text-slate-900">
                {t.university}
              </label>
              <input
                type="text"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                placeholder={t.universityPlaceholder}
                className="w-full rounded-xl border border-gray-300 bg-white p-3 text-start text-slate-900 outline-none placeholder:text-gray-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-start text-sm font-semibold text-slate-900">
                {t.sort}
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-white p-3 text-slate-900 outline-none"
              >
                <option value="newest">{t.newest}</option>
                <option value="price-low-high">{t.priceLowHigh}</option>
                <option value="price-high-low">{t.priceHighLow}</option>
              </select>
            </div>

            <div className="flex items-end gap-3">
              <button
                onClick={() => window.location.reload()}
                className="flex-1 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white"
              >
                {t.search}
              </button>
              <button
                onClick={handleReset}
                className="flex-1 rounded-xl border border-gray-300 bg-white px-5 py-3 font-semibold text-slate-900"
              >
                {t.reset}
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="rounded-2xl bg-white p-8 text-slate-900 shadow">
            <p className="text-start text-lg text-slate-700">{t.loading}</p>
          </div>
        ) : filteredProperties.length === 0 ? (
          <div className="rounded-3xl bg-white p-6 text-slate-900 shadow md:p-10">
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-5xl" aria-hidden="true">🏠</span>
              <h2 className="mt-4 text-2xl font-bold md:text-3xl">
                {t.emptyTitle}
              </h2>
              <p className="mt-4 text-base leading-7 text-gray-600 md:text-lg">
                {t.emptyText}
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-[#f8f6f2] p-6">
                <h3 className="text-xl font-bold">{t.emptyStudent}</h3>
                <p className="mt-2 leading-6 text-gray-600">
                  {t.emptyStudentText}
                </p>
                <a
                  href="/contact"
                  className="mt-5 inline-block rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white"
                >
                  {t.contactUs}
                </a>
              </div>

              <div className="rounded-2xl bg-[#f8f6f2] p-6">
                <h3 className="text-xl font-bold">{t.emptyOwner}</h3>
                <p className="mt-2 leading-6 text-gray-600">
                  {t.emptyOwnerText}
                </p>
                <a
                  href="/contact"
                  className="mt-5 inline-block rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white"
                >
                  {t.addHousing}
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProperties.map((property) => (
              <a
                key={property.id}
                href={`/property/${property.id}`}
                className="block overflow-hidden rounded-2xl bg-white text-slate-900 shadow transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <img
                  src={
                    property.image && property.image.trim() !== ""
                      ? property.image
                      : FALLBACK_IMAGE
                  }
                  alt={property.title}
                  className="h-64 w-full object-cover"
                />

                <div className="bg-white p-5 text-slate-900">
                  <p className="mb-1 text-start text-sm text-slate-500">
                    {property.city}
                  </p>

                  <h2 className="mb-2 text-start text-2xl font-semibold text-slate-900">
                    {property.title}
                  </h2>

                  {property.university && (
                    <p className="mb-2 text-start text-sm text-gray-600">
                      {t.near}: {property.university}
                    </p>
                  )}

                  <p className="mb-2 text-start text-gray-600">
                    {property.details}
                  </p>

                  <p className="mb-4 text-start text-2xl font-bold text-slate-900">
                    {property.price}
                  </p>

                  <span className="inline-block rounded-xl bg-slate-900 px-4 py-2 font-semibold text-white">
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
