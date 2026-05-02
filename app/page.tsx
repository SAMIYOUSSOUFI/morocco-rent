"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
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
  university: string | null;
  created_at?: string;
};

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80";

const translations = {
  darija: {
    brand: "Maskan Student",
    home: "الرئيسية",
    listings: "الغرف",
    host: "زيد إعلان",
    about: "علينا",
    contact: "تواصل معنا",
    admin: "دخول الأدمن",
    addListing: "زيد سكن",
    becomeHost: "ولي هوست",
    login: "دخول",
    signup: "إنشاء حساب",
    logout: "خروج",
    heroTitle: "لقى سكن الطلبة قريب للجامعة ديالك فالمغرب",
    heroText: "غرف، ستوديوهات وشقق مشتركة موجدين خصيصًا للطلبة.",
    city: "المدينة",
    university: "الجامعة",
    moveIn: "تاريخ الدخول",
    search: "قلّب على السكن",
    cityPlaceholder: "تطوان، مرتيل، طنجة...",
    universityPlaceholder: "الكلية، OFPPT، ENSA...",
    popular: "سكنات مميزة",
    loadingFeatured: "كيتحمّلو الإعلانات...",
    noFeatured: "مازال ما كاينينش إعلانات.",
    near: "قريب من",
  },
  ar: {
    brand: "Maskan Student",
    home: "الرئيسية",
    listings: "الغرف",
    host: "أضف إعلانًا",
    about: "من نحن",
    contact: "تواصل معنا",
    admin: "دخول المشرف",
    addListing: "أضف سكنًا",
    becomeHost: "كن مضيفًا",
    login: "تسجيل الدخول",
    signup: "إنشاء حساب",
    logout: "تسجيل الخروج",
    heroTitle: "اعثر على سكن طلابي قريب من جامعتك في المغرب",
    heroText: "غرف، شقق مشتركة، واستوديوهات مخصصة للطلاب.",
    city: "المدينة",
    university: "الجامعة",
    moveIn: "تاريخ الدخول",
    search: "ابحث عن سكن",
    cityPlaceholder: "تطوان، مرتيل، طنجة...",
    universityPlaceholder: "الكلية، OFPPT، ENSA...",
    popular: "إعلانات مميزة",
    loadingFeatured: "جارٍ تحميل الإعلانات...",
    noFeatured: "لا توجد إعلانات بعد.",
    near: "قريب من",
  },
  en: {
    brand: "Maskan Student",
    home: "Home",
    listings: "Rooms",
    host: "Add Listing",
    about: "About",
    contact: "Contact",
    admin: "Admin Login",
    addListing: "Add Listing",
    becomeHost: "Become a Host",
    login: "Log in",
    signup: "Sign up",
    logout: "Log out",
    heroTitle: "Find student housing near your campus in Morocco",
    heroText: "Rooms, shared apartments and studios made for students.",
    city: "City",
    university: "University",
    moveIn: "Move in",
    search: "Search rooms",
    cityPlaceholder: "Tetouan, Martil, Tangier...",
    universityPlaceholder: "Faculty, OFPPT, ENSA...",
    popular: "Featured Listings",
    loadingFeatured: "Loading featured listings...",
    noFeatured: "No listings yet.",
    near: "Near",
  },
  fr: {
    brand: "Maskan Student",
    home: "Accueil",
    listings: "Chambres",
    host: "Ajouter une annonce",
    about: "À propos",
    contact: "Contact",
    admin: "Connexion admin",
    addListing: "Ajouter un logement",
    becomeHost: "Devenir hôte",
    login: "Connexion",
    signup: "Créer un compte",
    logout: "Déconnexion",
    heroTitle: "Trouvez un logement étudiant près de votre campus au Maroc",
    heroText: "Chambres, appartements partagés et studios pour étudiants.",
    city: "Ville",
    university: "Université",
    moveIn: "Date d’entrée",
    search: "Chercher",
    cityPlaceholder: "Tétouan, Martil, Tanger...",
    universityPlaceholder: "Faculté, OFPPT, ENSA...",
    popular: "Annonces mises en avant",
    loadingFeatured: "Chargement des annonces...",
    noFeatured: "Aucune annonce pour le moment.",
    near: "Près de",
  },
  es: {
    brand: "Maskan Student",
    home: "Inicio",
    listings: "Habitaciones",
    host: "Agregar anuncio",
    about: "Sobre nosotros",
    contact: "Contacto",
    admin: "Login admin",
    addListing: "Agregar alojamiento",
    becomeHost: "Ser anfitrión",
    login: "Iniciar sesión",
    signup: "Crear cuenta",
    logout: "Cerrar sesión",
    heroTitle: "Encuentra alojamiento estudiantil cerca de tu campus en Marruecos",
    heroText: "Habitaciones, pisos compartidos y estudios para estudiantes.",
    city: "Ciudad",
    university: "Universidad",
    moveIn: "Fecha de entrada",
    search: "Buscar",
    cityPlaceholder: "Tetuán, Martil, Tánger...",
    universityPlaceholder: "Facultad, OFPPT, ENSA...",
    popular: "Anuncios destacados",
    loadingFeatured: "Cargando anuncios...",
    noFeatured: "Todavía no hay anuncios.",
    near: "Cerca de",
  },
};

export default function Home() {
  const router = useRouter();

  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);
  const [city, setCity] = useState("");
  const [moveIn, setMoveIn] = useState("");
  const [university, setUniversity] = useState("");
  const [featuredListings, setFeaturedListings] = useState<Property[]>([]);
  const [loadingFeatured, setLoadingFeatured] = useState(true);
  const [showAdminButton, setShowAdminButton] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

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

  useEffect(() => {
    const fetchFeaturedListings = async () => {
      const { data, error } = await supabase
        .from("properties")
        .select("id, title, city, price, image, details, university, created_at")
        .order("created_at", { ascending: false })
        .limit(6);

      if (!error) {
        setFeaturedListings(data || []);
      }

      setLoadingFeatured(false);
    };

    fetchFeaturedListings();
  }, []);

  const t = translations[lang];
  const isRTL = lang === "darija" || lang === "ar";

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (city.trim()) params.set("city", city.trim());
    if (moveIn) params.set("moveIn", moveIn);
    if (university.trim()) params.set("university", university.trim());

    router.push(`/listings?${params.toString()}`);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <main dir={isRTL ? "rtl" : "ltr"} className="min-h-screen bg-white">
      <style jsx global>{`
        @keyframes fadeDown {
          from {
            opacity: 0;
            transform: translateY(-18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(26px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes softZoom {
          from {
            transform: scale(1.04);
          }
          to {
            transform: scale(1);
          }
        }

        .animate-fade-down {
          animation: fadeDown 0.8s ease forwards;
        }

        .animate-fade-up {
          animation: fadeUp 0.9s ease forwards;
        }

        .animate-fade-up-delay-1 {
          opacity: 0;
          animation: fadeUp 0.9s ease forwards;
          animation-delay: 0.18s;
        }

        .animate-fade-up-delay-2 {
          opacity: 0;
          animation: fadeUp 0.9s ease forwards;
          animation-delay: 0.36s;
        }

        .animate-card {
          opacity: 0;
          animation: fadeUp 0.8s ease forwards;
        }

        .hero-bg-zoom {
          animation: softZoom 1.6s ease forwards;
        }
      `}</style>

      <section
        className="relative min-h-screen bg-cover bg-center hero-bg-zoom"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=90')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/15 to-black/10"></div>

        <nav className="relative z-10 animate-fade-down">
          <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-white">
            <div className="flex items-center justify-between">
              <img
                src="/logo.png"
                alt="Maskan Student Logo"
                className="h-16 w-auto transition duration-300 hover:scale-105"
              />
            </div>

            <div className="hidden md:flex items-center gap-8 text-lg">
              <a href="/" className="transition hover:text-white/70">
                {t.home}
              </a>
              <a href="/listings" className="transition hover:text-white/70">
                {t.listings}
              </a>
              <a href="/host" className="transition hover:text-white/70">
                {t.host}
              </a>
              <a href="/about" className="transition hover:text-white/70">
                {t.about}
              </a>
              <a href="/contact" className="transition hover:text-white/70">
                {t.contact}
              </a>
            </div>

            <div className="flex flex-wrap gap-3 items-center">
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as Lang)}
                className="bg-white text-black px-4 py-2 rounded-xl outline-none transition duration-300 hover:scale-105"
              >
                <option value="darija">DAR</option>
                <option value="ar">AR</option>
                <option value="en">EN</option>
                <option value="fr">FR</option>
                <option value="es">ES</option>
              </select>

              {!currentUser ? (
                <>
                  <a
                    href="/login"
                    className="border border-white text-white px-5 py-2 rounded-xl transition duration-300 hover:bg-white hover:text-black hover:-translate-y-1"
                  >
                    {t.login}
                  </a>
                  <a
                    href="/signup"
                    className="bg-white text-black px-5 py-2 rounded-xl transition duration-300 hover:opacity-90 hover:-translate-y-1"
                  >
                    {t.signup}
                  </a>
                </>
              ) : (
                <button
                  onClick={handleLogout}
                  className="border border-white text-white px-5 py-2 rounded-xl transition duration-300 hover:bg-white hover:text-black hover:-translate-y-1"
                >
                  {t.logout}
                </button>
              )}

              {showAdminButton && (
                <a
                  href="/admin-login"
                  className="border border-white text-white px-5 py-2 rounded-xl transition duration-300 hover:bg-white hover:text-black hover:-translate-y-1"
                >
                  {t.admin}
                </a>
              )}

              <a
                href="/become-host"
                className="border border-white text-white px-5 py-2 rounded-xl transition duration-300 hover:bg-white hover:text-black hover:-translate-y-1"
              >
                {t.becomeHost}
              </a>

              <a
                href="/host"
                className="bg-slate-900 text-white px-5 py-2 rounded-xl transition duration-300 hover:scale-105 hover:opacity-90 hover:-translate-y-1"
              >
                {t.addListing}
              </a>
            </div>
          </div>
        </nav>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-24 text-white">
          <div className="max-w-3xl">
            <h2 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-start animate-fade-up">
              {t.heroTitle}
            </h2>

            <p className="text-xl md:text-2xl text-white mb-10 text-start animate-fade-up-delay-1">
              {t.heroText}
            </p>
          </div>

          <form
            onSubmit={handleSearch}
            className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-4 md:p-5 max-w-5xl animate-fade-up-delay-2 transition duration-300 hover:shadow-[0_20px_70px_rgba(0,0,0,0.28)]"
          >
            <div className="grid md:grid-cols-4 gap-4 items-center">
              <div className="border rounded-xl px-4 py-4 text-gray-700 transition duration-300 hover:border-slate-900 hover:-translate-y-1">
                <p className="text-sm text-gray-500 mb-1 text-start">{t.city}</p>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder={t.cityPlaceholder}
                  className="w-full outline-none text-start bg-transparent"
                />
              </div>

              <div className="border rounded-xl px-4 py-4 text-gray-700 transition duration-300 hover:border-slate-900 hover:-translate-y-1">
                <p className="text-sm text-gray-500 mb-1 text-start">
                  {t.university}
                </p>
                <input
                  type="text"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  placeholder={t.universityPlaceholder}
                  className="w-full outline-none text-start bg-transparent"
                />
              </div>

              <div className="border rounded-xl px-4 py-4 text-gray-700 transition duration-300 hover:border-slate-900 hover:-translate-y-1">
                <p className="text-sm text-gray-500 mb-1 text-start">
                  {t.moveIn}
                </p>
                <input
                  type="date"
                  value={moveIn}
                  onChange={(e) => setMoveIn(e.target.value)}
                  className="w-full outline-none text-start bg-transparent"
                />
              </div>

              <button
                type="submit"
                className="bg-slate-900 text-white rounded-xl px-6 py-4 text-center font-semibold transition duration-300 hover:scale-105 hover:opacity-90 hover:-translate-y-1"
              >
                {t.search}
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-14">
        <h3 className="text-4xl font-bold mb-8 text-start animate-fade-up">
          {t.popular}
        </h3>

        {loadingFeatured ? (
          <p className="text-lg text-start">{t.loadingFeatured}</p>
        ) : featuredListings.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-8 animate-fade-up">
            <p className="text-lg text-start">{t.noFeatured}</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {featuredListings.map((property, index) => (
              <a
                key={property.id}
                href={`/property/${property.id}`}
                className="bg-white rounded-2xl shadow overflow-hidden block transition duration-300 hover:-translate-y-3 hover:shadow-2xl animate-card"
                style={{ animationDelay: `${index * 0.12}s` }}
              >
                <div className="overflow-hidden">
                  <img
                    src={
                      property.image && property.image.trim() !== ""
                        ? property.image
                        : FALLBACK_IMAGE
                    }
                    alt={property.title}
                    className="w-full h-64 object-cover transition duration-500 hover:scale-110"
                  />
                </div>

                <div className="p-5">
                  <p className="text-sm text-slate-500 mb-1 text-start">
                    {property.city}
                  </p>

                  <h4 className="text-2xl font-semibold mb-2 text-start">
                    {property.title}
                  </h4>

                  {property.university && (
                    <p className="text-sm text-gray-600 mb-2 text-start">
                      {t.near}: {property.university}
                    </p>
                  )}

                  <p className="text-gray-500 mb-2 text-start">
                    {property.details}
                  </p>

                  <p className="text-2xl font-bold text-start">
                    {property.price}
                  </p>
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
