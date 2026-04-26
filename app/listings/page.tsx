"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { DEFAULT_LANG, Lang, getSavedLanguage, saveLanguage } from "@/lib/language";
import {
  MOROCCO_STUDENT_CITIES,
  MOROCCO_STUDENT_UNIVERSITIES,
} from "@/lib/cities";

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
  created_at?: string;
};

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85";

const translations = {
  darija: {
    brand: "Maskan Student",
    home: "الرئيسية",
    addListing: "زيد إعلان",
    admin: "دخول الأدمن",
    login: "دخول",
    signup: "إنشاء حساب",
    logout: "خروج",
    becomeHost: "ولي هوست",
    heroTitle: "سكنات الطلبة فالمغرب",
    heroText: "قلب على غرفة، ستوديو، ولا شقة قريبة للجامعة ديالك.",
    city: "المدينة",
    allCities: "جميع المدن",
    maxPrice: "أقصى ثمن",
    maxPricePlaceholder: "مثلا 2000",
    university: "الجامعة",
    chooseUniversity: "اختار الجامعة",
    roomType: "نوع السكن",
    preference: "نوع الطلبة",
    furnished: "مفروشة",
    bills: "الفواتير داخلة",
    sortBy: "رتب حسب",
    newest: "الجدد لولين",
    lowestPrice: "الثمن من الرخيص",
    highestPrice: "الثمن من الغالي",
    clear: "مسح",
    search: "قلب",
    listings: "إعلانات الطلبة",
    loading: "كيتحمّل...",
    noResults: "ما لقيناش سكن بهاد الشروط.",
    near: "قريب من",
    type: "النوع",
    pref: "مخصص لـ",
    any: "أي واحد",
    room: "غرفة",
    studio: "ستوديو",
    shared: "شقة مشتركة",
    female: "للطالبات",
    male: "للطلاب",
  },
  ar: {
    brand: "Maskan Student",
    home: "الرئيسية",
    addListing: "أضف إعلانًا",
    admin: "دخول المشرف",
    login: "تسجيل الدخول",
    signup: "إنشاء حساب",
    logout: "تسجيل الخروج",
    becomeHost: "كن مضيفًا",
    heroTitle: "سكنات الطلاب في المغرب",
    heroText: "ابحث عن غرفة أو استوديو أو شقة قريبة من جامعتك.",
    city: "المدينة",
    allCities: "كل المدن",
    maxPrice: "الحد الأقصى للسعر",
    maxPricePlaceholder: "مثال 2000",
    university: "الجامعة",
    chooseUniversity: "اختر الجامعة",
    roomType: "نوع السكن",
    preference: "نوع الطلبة",
    furnished: "مفروشة",
    bills: "الفواتير مشمولة",
    sortBy: "ترتيب حسب",
    newest: "الأحدث أولًا",
    lowestPrice: "السعر من الأقل",
    highestPrice: "السعر من الأعلى",
    clear: "مسح",
    search: "بحث",
    listings: "إعلانات الطلاب",
    loading: "جارٍ التحميل...",
    noResults: "لم يتم العثور على نتائج.",
    near: "قريب من",
    type: "النوع",
    pref: "مخصص لـ",
    any: "الكل",
    room: "غرفة",
    studio: "استوديو",
    shared: "شقة مشتركة",
    female: "للطالبات",
    male: "للطلاب",
  },
  en: {
    brand: "Maskan Student",
    home: "Home",
    addListing: "Add Listing",
    admin: "Admin Login",
    login: "Log in",
    signup: "Sign up",
    logout: "Log out",
    becomeHost: "Become a Host",
    heroTitle: "Student housing across Morocco",
    heroText: "Find rooms, studios, and shared apartments near your campus.",
    city: "City",
    allCities: "All cities",
    maxPrice: "Max price",
    maxPricePlaceholder: "Example 2000",
    university: "University",
    chooseUniversity: "Choose university",
    roomType: "Room type",
    preference: "Student preference",
    furnished: "Furnished",
    bills: "Bills included",
    sortBy: "Sort by",
    newest: "Newest first",
    lowestPrice: "Lowest price",
    highestPrice: "Highest price",
    clear: "Clear",
    search: "Search",
    listings: "Student Listings",
    loading: "Loading listings...",
    noResults: "No student listings found.",
    near: "Near",
    type: "Type",
    pref: "Preference",
    any: "Any",
    room: "Room",
    studio: "Studio",
    shared: "Shared apartment",
    female: "For female students",
    male: "For male students",
  },
  fr: {
    brand: "Maskan Student",
    home: "Accueil",
    addListing: "Ajouter une annonce",
    admin: "Connexion admin",
    login: "Connexion",
    signup: "Créer un compte",
    logout: "Déconnexion",
    becomeHost: "Devenir hôte",
    heroTitle: "Logements étudiants au Maroc",
    heroText:
      "Trouvez des chambres, studios et appartements partagés près de votre campus.",
    city: "Ville",
    allCities: "Toutes les villes",
    maxPrice: "Prix max",
    maxPricePlaceholder: "Exemple 2000",
    university: "Université",
    chooseUniversity: "Choisir l’université",
    roomType: "Type de logement",
    preference: "Préférence",
    furnished: "Meublé",
    bills: "Charges incluses",
    sortBy: "Trier par",
    newest: "Plus récent",
    lowestPrice: "Prix croissant",
    highestPrice: "Prix décroissant",
    clear: "Effacer",
    search: "Chercher",
    listings: "Annonces étudiantes",
    loading: "Chargement...",
    noResults: "Aucun logement étudiant trouvé.",
    near: "Près de",
    type: "Type",
    pref: "Préférence",
    any: "Tous",
    room: "Chambre",
    studio: "Studio",
    shared: "Appartement partagé",
    female: "Pour étudiantes",
    male: "Pour étudiants",
  },
  es: {
    brand: "Maskan Student",
    home: "Inicio",
    addListing: "Agregar anuncio",
    admin: "Login admin",
    login: "Iniciar sesión",
    signup: "Crear cuenta",
    logout: "Cerrar sesión",
    becomeHost: "Ser anfitrión",
    heroTitle: "Alojamientos para estudiantes en Marruecos",
    heroText:
      "Encuentra habitaciones, estudios y pisos compartidos cerca de tu campus.",
    city: "Ciudad",
    allCities: "Todas las ciudades",
    maxPrice: "Precio máximo",
    maxPricePlaceholder: "Ejemplo 2000",
    university: "Universidad",
    chooseUniversity: "Elegir universidad",
    roomType: "Tipo",
    preference: "Preferencia",
    furnished: "Amueblado",
    bills: "Gastos incluidos",
    sortBy: "Ordenar por",
    newest: "Más reciente",
    lowestPrice: "Precio más bajo",
    highestPrice: "Precio más alto",
    clear: "Limpiar",
    search: "Buscar",
    listings: "Anuncios para estudiantes",
    loading: "Cargando...",
    noResults: "No se encontraron alojamientos.",
    near: "Cerca de",
    type: "Tipo",
    pref: "Preferencia",
    any: "Cualquiera",
    room: "Habitación",
    studio: "Estudio",
    shared: "Piso compartido",
    female: "Para estudiantes mujeres",
    male: "Para estudiantes hombres",
  },
};

function extractNumericPrice(price: string | null | undefined) {
  if (!price) return 0;
  const match = price.match(/\d+/g);
  if (!match) return 0;
  return Number(match.join(""));
}

export default function ListingsPage() {
  const searchParams = useSearchParams();

  const initialCity = searchParams.get("city") || "";
  const initialUniversity = searchParams.get("university") || "";

  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [showAdminButton, setShowAdminButton] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  const [city, setCity] = useState(initialCity);
  const [maxPrice, setMaxPrice] = useState("");
  const [university, setUniversity] = useState(initialUniversity);
  const [roomType, setRoomType] = useState("");
  const [studentPreference, setStudentPreference] = useState("");
  const [furnished, setFurnished] = useState(false);
  const [billsIncluded, setBillsIncluded] = useState(false);
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    setLang(getSavedLanguage());
  }, []);

  useEffect(() => {
    saveLanguage(lang);
  }, [lang]);

  useEffect(() => {
    const loadUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setCurrentUser(user || null);

      const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;
      setShowAdminButton(Boolean(user && adminEmail && user.email === adminEmail));
    };

    loadUser();
  }, []);

  const t = translations[lang];
  const isRTL = lang === "darija" || lang === "ar";

  const sortedProperties = useMemo(() => {
    const copied = [...properties];

    if (sortBy === "lowest") {
      copied.sort(
        (a, b) => extractNumericPrice(a.price) - extractNumericPrice(b.price)
      );
    } else if (sortBy === "highest") {
      copied.sort(
        (a, b) => extractNumericPrice(b.price) - extractNumericPrice(a.price)
      );
    } else {
      copied.sort((a, b) => {
        const dateA = new Date(a.created_at || "").getTime();
        const dateB = new Date(b.created_at || "").getTime();
        return dateB - dateA;
      });
    }

    return copied;
  }, [properties, sortBy]);

  const fetchProperties = async () => {
    setLoading(true);
    setErrorMessage("");

    try {
      let query = supabase
        .from("properties")
        .select("*")
        .order("created_at", { ascending: false });

      if (city.trim() !== "") {
        query = query.eq("city", city);
      }

      if (university.trim() !== "") {
        query = query.eq("university", university);
      }

      if (roomType.trim() !== "") {
        query = query.eq("room_type", roomType);
      }

      if (studentPreference.trim() !== "") {
        query = query.eq("gender_preference", studentPreference);
      }

      if (furnished) {
        query = query.eq("furnished", true);
      }

      if (billsIncluded) {
        query = query.eq("bills_included", true);
      }

      const { data, error } = await query;

      if (error) {
        setErrorMessage(error.message);
        setProperties([]);
      } else {
        let filtered = data || [];

        if (maxPrice.trim() !== "") {
          const max = Number(maxPrice);
          if (!Number.isNaN(max) && max > 0) {
            filtered = filtered.filter(
              (property) => extractNumericPrice(property.price) <= max
            );
          }
        }

        setProperties(filtered);
      }
    } catch {
      setErrorMessage("Unexpected error happened");
      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchProperties();
  };

  const handleClear = () => {
    setCity("");
    setMaxPrice("");
    setUniversity("");
    setRoomType("");
    setStudentPreference("");
    setFurnished(false);
    setBillsIncluded(false);
    setSortBy("newest");

    setTimeout(() => {
      window.location.href = "/listings";
    }, 0);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/listings";
  };

  return (
    <main dir={isRTL ? "rtl" : "ltr"} className="min-h-screen bg-[#f8f6f2]">
      <section
        className="relative h-[50vh] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-8 text-white">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-3xl font-bold">{t.brand}</h1>

            <div className="flex gap-3 items-center">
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
                className="border border-white px-5 py-2 rounded-xl transition duration-300 hover:bg-white hover:text-black"
              >
                {t.home}
              </a>

              {!currentUser ? (
                <>
                  <a
                    href="/login"
                    className="border border-white px-5 py-2 rounded-xl transition duration-300 hover:bg-white hover:text-black"
                  >
                    {t.login}
                  </a>
                  <a
                    href="/signup"
                    className="bg-white text-black px-5 py-2 rounded-xl transition duration-300 hover:opacity-90"
                  >
                    {t.signup}
                  </a>
                </>
              ) : (
                <button
                  onClick={handleLogout}
                  className="border border-white px-5 py-2 rounded-xl transition duration-300 hover:bg-white hover:text-black"
                >
                  {t.logout}
                </button>
              )}

              {showAdminButton && (
                <a
                  href="/admin-login"
                  className="border border-white px-5 py-2 rounded-xl transition duration-300 hover:bg-white hover:text-black"
                >
                  {t.admin}
                </a>
              )}

              <a
                href="/become-host"
                className="border border-white px-5 py-2 rounded-xl transition duration-300 hover:bg-white hover:text-black"
              >
                {t.becomeHost}
              </a>

              <a
                href="/host"
                className="bg-slate-900 px-5 py-2 rounded-xl transition duration-300 hover:scale-105"
              >
                {t.addListing}
              </a>
            </div>
          </div>

          <div className="mt-20 max-w-3xl">
            <h2 className="text-5xl font-bold mb-4 text-start">{t.heroTitle}</h2>
            <p className="text-xl text-white/90 text-start">{t.heroText}</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 -mt-10 relative z-20">
        <form
          onSubmit={handleSearch}
          className="bg-white rounded-2xl shadow-2xl p-4 md:p-5"
        >
          <div className="grid md:grid-cols-3 xl:grid-cols-4 gap-4 items-center">
            <div className="border rounded-xl px-4 py-4 text-gray-700">
              <p className="text-sm text-gray-500 mb-1 text-start">{t.city}</p>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full outline-none bg-transparent text-start"
              >
                <option value="">{t.allCities}</option>
                {MOROCCO_STUDENT_CITIES.map((cityName) => (
                  <option key={cityName} value={cityName}>
                    {cityName}
                  </option>
                ))}
              </select>
            </div>

            <div className="border rounded-xl px-4 py-4 text-gray-700">
              <p className="text-sm text-gray-500 mb-1 text-start">{t.maxPrice}</p>
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder={t.maxPricePlaceholder}
                className="w-full outline-none text-start"
              />
            </div>

            <div className="border rounded-xl px-4 py-4 text-gray-700">
              <p className="text-sm text-gray-500 mb-1 text-start">
                {t.university}
              </p>
              <select
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="w-full outline-none bg-transparent text-start"
              >
                <option value="">{t.chooseUniversity}</option>
                {MOROCCO_STUDENT_UNIVERSITIES.map((universityName) => (
                  <option key={universityName} value={universityName}>
                    {universityName}
                  </option>
                ))}
              </select>
            </div>

            <div className="border rounded-xl px-4 py-4 text-gray-700">
              <p className="text-sm text-gray-500 mb-1 text-start">
                {t.roomType}
              </p>
              <select
                value={roomType}
                onChange={(e) => setRoomType(e.target.value)}
                className="w-full outline-none bg-transparent text-start"
              >
                <option value="">{t.any}</option>
                <option value="Room">{t.room}</option>
                <option value="Studio">{t.studio}</option>
                <option value="Shared apartment">{t.shared}</option>
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 items-center mt-4">
            <div className="border rounded-xl px-4 py-4 text-gray-700">
              <p className="text-sm text-gray-500 mb-1 text-start">
                {t.preference}
              </p>
              <select
                value={studentPreference}
                onChange={(e) => setStudentPreference(e.target.value)}
                className="w-full outline-none bg-transparent text-start"
              >
                <option value="">{t.any}</option>
                <option value="For female students">{t.female}</option>
                <option value="For male students">{t.male}</option>
              </select>
            </div>

            <div className="border rounded-xl px-4 py-4 text-gray-700">
              <p className="text-sm text-gray-500 mb-1 text-start">{t.sortBy}</p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full outline-none bg-transparent text-start"
              >
                <option value="newest">{t.newest}</option>
                <option value="lowest">{t.lowestPrice}</option>
                <option value="highest">{t.highestPrice}</option>
              </select>
            </div>

            <div className="flex flex-wrap gap-6 text-gray-700">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={furnished}
                  onChange={(e) => setFurnished(e.target.checked)}
                />
                <span>{t.furnished}</span>
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={billsIncluded}
                  onChange={(e) => setBillsIncluded(e.target.checked)}
                />
                <span>{t.bills}</span>
              </label>
            </div>
          </div>

          <div className="flex gap-3 mt-4">
            <button
              type="button"
              onClick={handleClear}
              className="border border-gray-300 bg-white px-5 py-3 rounded-xl font-semibold"
            >
              {t.clear}
            </button>

            <button
              type="submit"
              className="bg-slate-900 text-white rounded-xl px-6 py-3 font-semibold"
            >
              {t.search}
            </button>
          </div>
        </form>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-14">
        <h3 className="text-4xl font-bold mb-8 text-start">{t.listings}</h3>

        {loading ? (
          <p className="text-lg text-start">{t.loading}</p>
        ) : errorMessage ? (
          <div className="bg-red-100 text-red-700 rounded-2xl p-6">
            Error: {errorMessage}
          </div>
        ) : sortedProperties.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-8">
            <p className="text-lg text-start">{t.noResults}</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {sortedProperties.map((property) => (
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
                  <h4 className="text-2xl font-semibold mb-2 text-start">
                    {property.title}
                  </h4>

                  {property.university && (
                    <p className="text-sm text-gray-600 mb-1 text-start">
                      {t.near}: {property.university}
                    </p>
                  )}

                  {property.room_type && (
                    <p className="text-sm text-gray-600 mb-1 text-start">
                      {t.type}: {property.room_type}
                    </p>
                  )}

                  {property.gender_preference && (
                    <p className="text-sm text-gray-600 mb-1 text-start">
                      {t.pref}: {property.gender_preference}
                    </p>
                  )}

                  <p className="text-gray-500 mb-2 text-start">{property.details}</p>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {property.furnished && (
                      <span className="bg-slate-100 text-slate-700 text-xs px-3 py-1 rounded-full">
                        {t.furnished}
                      </span>
                    )}
                    {property.bills_included && (
                      <span className="bg-slate-100 text-slate-700 text-xs px-3 py-1 rounded-full">
                        {t.bills}
                      </span>
                    )}
                  </div>

                  <p className="text-2xl font-bold text-start">
                    {property.price}
                  </p>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}