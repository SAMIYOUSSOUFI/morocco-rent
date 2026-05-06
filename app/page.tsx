"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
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
    account: "الحساب",
    signedInAs: "داخل ب",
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
    account: "الحساب",
    signedInAs: "مسجل باسم",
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
    account: "Account",
    signedInAs: "Signed in as",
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
    account: "Compte",
    signedInAs: "Connecté avec",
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
    account: "Cuenta",
    signedInAs: "Conectado como",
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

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
          backgroundImage: "url('/moroccan-campus-bg.png')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/25 to-black/15"></div>

        <nav className="relative z-10 animate-fade-down">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 text-white md:px-6 md:py-6">
            <a href="/" className="flex items-center">
              <img
                src="/logo.png"
                alt="Maskan Student Logo"
                className="h-12 w-auto transition duration-300 hover:scale-105 md:h-16"
              />
            </a>

            <div className="hidden items-center gap-8 text-lg md:flex">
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

            <div className="hidden flex-wrap items-center gap-3 md:flex">
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as Lang)}
                className="rounded-xl bg-white px-4 py-2 text-black outline-none transition duration-300 hover:scale-105"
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
                    className="rounded-xl border border-white px-5 py-2 text-white transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
                  >
                    {t.login}
                  </a>
                  <a
                    href="/signup"
                    className="rounded-xl bg-white px-5 py-2 text-black transition duration-300 hover:-translate-y-1 hover:opacity-90"
                  >
                    {t.signup}
                  </a>
                </>
              ) : (
                <div className="relative">
                  <button
                    onClick={() => setAccountMenuOpen(!accountMenuOpen)}
                    className="rounded-xl bg-white px-5 py-2 text-black transition duration-300 hover:-translate-y-1 hover:opacity-90"
                  >
                    {t.account}
                  </button>

                  {accountMenuOpen && (
                    <div className="absolute right-0 z-50 mt-3 w-72 rounded-2xl bg-white p-4 text-slate-900 shadow-2xl">
                      <p className="text-sm text-gray-500">{t.signedInAs}</p>
                      <p className="mb-4 break-all font-semibold">
                        {currentUser.email}
                      </p>

                      <a
                        href="/host"
                        className="block rounded-xl px-4 py-3 hover:bg-slate-100"
                      >
                        {t.addListing}
                      </a>

                      <a
                        href="/become-host"
                        className="block rounded-xl px-4 py-3 hover:bg-slate-100"
                      >
                        {t.becomeHost}
                      </a>

                      <button
                        onClick={handleLogout}
                        className="mt-3 w-full rounded-xl bg-slate-900 px-4 py-3 text-white"
                      >
                        {t.logout}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {showAdminButton && (
                <a
                  href="/admin-login"
                  className="rounded-xl border border-white px-5 py-2 text-white transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
                >
                  {t.admin}
                </a>
              )}

              <a
                href="/become-host"
                className="rounded-xl border border-white px-5 py-2 text-white transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
              >
                {t.becomeHost}
              </a>

              <a
                href="/host"
                className="rounded-xl bg-slate-900 px-5 py-2 text-white transition duration-300 hover:-translate-y-1 hover:scale-105 hover:opacity-90"
              >
                {t.addListing}
              </a>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-xl border border-white/70 px-4 py-2 text-2xl leading-none text-white md:hidden"
              aria-label="Open menu"
            >
              {mobileMenuOpen ? "×" : "☰"}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="mx-4 rounded-2xl bg-white/95 p-4 text-slate-900 shadow-2xl md:hidden">
              <div className="grid gap-3 text-base font-semibold">
                {currentUser && (
                  <div className="rounded-2xl bg-slate-100 p-4">
                    <p className="text-sm text-gray-500">{t.account}</p>
                    <p className="break-all font-semibold">
                      {currentUser.email}
                    </p>
                  </div>
                )}

                <a href="/" className="rounded-xl px-4 py-3 hover:bg-slate-100">
                  {t.home}
                </a>

                <a
                  href="/listings"
                  className="rounded-xl px-4 py-3 hover:bg-slate-100"
                >
                  {t.listings}
                </a>

                <a href="/host" className="rounded-xl px-4 py-3 hover:bg-slate-100">
                  {t.host}
                </a>

                <a href="/about" className="rounded-xl px-4 py-3 hover:bg-slate-100">
                  {t.about}
                </a>

                <a
                  href="/contact"
                  className="rounded-xl px-4 py-3 hover:bg-slate-100"
                >
                  {t.contact}
                </a>

                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value as Lang)}
                  className="rounded-xl border border-gray-300 bg-white px-4 py-3 text-black outline-none"
                >
                  <option value="darija">DAR</option>
                  <option value="ar">AR</option>
                  <option value="en">EN</option>
                  <option value="fr">FR</option>
                  <option value="es">ES</option>
                </select>

                {!currentUser ? (
                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href="/login"
                      className="rounded-xl border border-slate-900 px-4 py-3 text-center"
                    >
                      {t.login}
                    </a>

                    <a
                      href="/signup"
                      className="rounded-xl bg-slate-900 px-4 py-3 text-center text-white"
                    >
                      {t.signup}
                    </a>
                  </div>
                ) : (
                  <>
                    <a
                      href="/become-host"
                      className="rounded-xl border border-slate-900 px-4 py-3 text-center"
                    >
                      {t.becomeHost}
                    </a>

                    <a
                      href="/host"
                      className="rounded-xl bg-slate-900 px-4 py-3 text-center text-white"
                    >
                      {t.addListing}
                    </a>

                    <button
                      onClick={handleLogout}
                      className="rounded-xl border border-slate-900 px-4 py-3"
                    >
                      {t.logout}
                    </button>
                  </>
                )}

                {showAdminButton && (
                  <a
                    href="/admin-login"
                    className="rounded-xl border border-slate-900 px-4 py-3 text-center"
                  >
                    {t.admin}
                  </a>
                )}
              </div>
            </div>
          )}
        </nav>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-14 text-white md:px-6 md:pb-24 md:pt-20">
          <div className="max-w-3xl">
            <h2 className="animate-fade-up mb-4 text-start text-4xl font-bold leading-tight md:mb-6 md:text-7xl">
              {t.heroTitle}
            </h2>

            <p className="animate-fade-up-delay-1 mb-8 text-start text-lg text-white md:mb-10 md:text-2xl">
              {t.heroText}
            </p>
          </div>

          <form
            onSubmit={handleSearch}
            className="animate-fade-up-delay-2 max-w-5xl rounded-2xl bg-white/95 p-4 shadow-2xl backdrop-blur-sm transition duration-300 hover:shadow-[0_20px_70px_rgba(0,0,0,0.28)] md:p-5"
          >
            <div className="grid gap-4 md:grid-cols-4 md:items-center">
              <div className="rounded-xl border px-4 py-4 text-gray-700 transition duration-300 hover:-translate-y-1 hover:border-slate-900">
                <p className="mb-1 text-start text-sm text-gray-500">{t.city}</p>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder={t.cityPlaceholder}
                  className="w-full bg-transparent text-start outline-none"
                />
              </div>

              <div className="rounded-xl border px-4 py-4 text-gray-700 transition duration-300 hover:-translate-y-1 hover:border-slate-900">
                <p className="mb-1 text-start text-sm text-gray-500">
                  {t.university}
                </p>
                <input
                  type="text"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  placeholder={t.universityPlaceholder}
                  className="w-full bg-transparent text-start outline-none"
                />
              </div>

              <div className="rounded-xl border px-4 py-4 text-gray-700 transition duration-300 hover:-translate-y-1 hover:border-slate-900">
                <p className="mb-1 text-start text-sm text-gray-500">
                  {t.moveIn}
                </p>
                <input
                  type="date"
                  value={moveIn}
                  onChange={(e) => setMoveIn(e.target.value)}
                  className="w-full bg-transparent text-start outline-none"
                />
              </div>

              <button
                type="submit"
                className="rounded-xl bg-slate-900 px-6 py-4 text-center font-semibold text-white transition duration-300 hover:-translate-y-1 hover:scale-105 hover:opacity-90"
              >
                {t.search}
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
        <h3 className="animate-fade-up mb-6 text-start text-3xl font-bold md:mb-8 md:text-4xl">
          {t.popular}
        </h3>

        {loadingFeatured ? (
          <p className="text-start text-lg">{t.loadingFeatured}</p>
        ) : featuredListings.length === 0 ? (
          <div className="animate-fade-up rounded-2xl bg-white p-8 shadow">
            <p className="text-start text-lg">{t.noFeatured}</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {featuredListings.map((property, index) => (
              <a
                key={property.id}
                href={`/property/${property.id}`}
                className="animate-card block overflow-hidden rounded-2xl bg-white shadow transition duration-300 hover:-translate-y-3 hover:shadow-2xl"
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
                    className="h-56 w-full object-cover transition duration-500 hover:scale-110 md:h-64"
                  />
                </div>

                <div className="p-5">
                  <p className="mb-1 text-start text-sm text-slate-500">
                    {property.city}
                  </p>

                  <h4 className="mb-2 text-start text-xl font-semibold md:text-2xl">
                    {property.title}
                  </h4>

                  {property.university && (
                    <p className="mb-2 text-start text-sm text-gray-600">
                      {t.near}: {property.university}
                    </p>
                  )}

                  <p className="mb-2 text-start text-gray-500">
                    {property.details}
                  </p>

                  <p className="text-start text-2xl font-bold">{property.price}</p>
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
