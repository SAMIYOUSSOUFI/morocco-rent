"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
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

type CurrentUser = {
  id: string;
  email: string;
} | null;

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80";

const translations = {
  darija: {
    brand: "Maskan Student",
    home: "الرئيسية",
    listings: "الغرف",
    about: "علينا",
    contact: "تواصل معنا",
    admin: "دخول الأدمن",
    addListing: "زيد سكن",
    becomeHost: "ولي هوست",
    login: "دخول",
    signup: "إنشاء حساب",
    logout: "خروج",
    account: "الحساب",
    heroTitle: "لقى سكن الطلبة قريب للجامعة ديالك فالمغرب",
    heroText: "غرف، ستوديوهات وشقق مشتركة موجدين خصيصًا للطلبة.",
    city: "المدينة",
    university: "الجامعة",
    moveIn: "تاريخ الدخول",
    search: "قلّب على السكن",
    cityPlaceholder: "تطوان، مرتيل، طنجة...",
    universityPlaceholder: "الكلية، OFPPT، ENSA...",
    popular: "سكنات مميزة",
    noFeatured: "مازال ما كاينينش إعلانات.",
    near: "قريب من",
  },
  ar: {
    brand: "Maskan Student",
    home: "الرئيسية",
    listings: "الغرف",
    about: "من نحن",
    contact: "تواصل معنا",
    admin: "دخول المشرف",
    addListing: "أضف سكنًا",
    becomeHost: "كن مضيفًا",
    login: "تسجيل الدخول",
    signup: "إنشاء حساب",
    logout: "تسجيل الخروج",
    account: "الحساب",
    heroTitle: "اعثر على سكن طلابي قريب من جامعتك في المغرب",
    heroText: "غرف، شقق مشتركة، واستوديوهات مخصصة للطلاب.",
    city: "المدينة",
    university: "الجامعة",
    moveIn: "تاريخ الدخول",
    search: "ابحث عن سكن",
    cityPlaceholder: "تطوان، مرتيل، طنجة...",
    universityPlaceholder: "الكلية، OFPPT، ENSA...",
    popular: "إعلانات مميزة",
    noFeatured: "لا توجد إعلانات بعد.",
    near: "قريب من",
  },
  en: {
    brand: "Maskan Student",
    home: "Home",
    listings: "Rooms",
    about: "About",
    contact: "Contact",
    admin: "Admin Login",
    addListing: "Add Listing",
    becomeHost: "Become a Host",
    login: "Log in",
    signup: "Sign up",
    logout: "Log out",
    account: "Account",
    heroTitle: "Find student housing near your campus in Morocco",
    heroText: "Rooms, shared apartments and studios made for students.",
    city: "City",
    university: "University",
    moveIn: "Move in",
    search: "Search rooms",
    cityPlaceholder: "Tetouan, Martil, Tangier...",
    universityPlaceholder: "Faculty, OFPPT, ENSA...",
    popular: "Featured Listings",
    noFeatured: "No listings yet.",
    near: "Near",
  },
  fr: {
    brand: "Maskan Student",
    home: "Accueil",
    listings: "Chambres",
    about: "À propos",
    contact: "Contact",
    admin: "Connexion admin",
    addListing: "Ajouter un logement",
    becomeHost: "Devenir hôte",
    login: "Connexion",
    signup: "Créer un compte",
    logout: "Déconnexion",
    account: "Compte",
    heroTitle: "Trouvez un logement étudiant près de votre campus au Maroc",
    heroText: "Chambres, appartements partagés et studios pour étudiants.",
    city: "Ville",
    university: "Université",
    moveIn: "Date d'entrée",
    search: "Chercher",
    cityPlaceholder: "Tétouan, Martil, Tanger...",
    universityPlaceholder: "Faculté, OFPPT, ENSA...",
    popular: "Annonces mises en avant",
    noFeatured: "Aucune annonce pour le moment.",
    near: "Près de",
  },
  es: {
    brand: "Maskan Student",
    home: "Inicio",
    listings: "Habitaciones",
    about: "Sobre nosotros",
    contact: "Contacto",
    admin: "Login admin",
    addListing: "Agregar alojamiento",
    becomeHost: "Ser anfitrión",
    login: "Iniciar sesión",
    signup: "Crear cuenta",
    logout: "Cerrar sesión",
    account: "Cuenta",
    heroTitle: "Encuentra alojamiento estudiantil cerca de tu campus en Marruecos",
    heroText: "Habitaciones, pisos compartidos y estudios para estudiantes.",
    city: "Ciudad",
    university: "Universidad",
    moveIn: "Fecha de entrada",
    search: "Buscar",
    cityPlaceholder: "Tetuán, Martil, Tánger...",
    universityPlaceholder: "Facultad, OFPPT, ENSA...",
    popular: "Anuncios destacados",
    noFeatured: "Todavía no hay anuncios.",
    near: "Cerca de",
  },
};

// ── Skeleton Card ─────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-2xl bg-[#111] border border-[#222] animate-pulse">
      <div className="h-56 w-full bg-[#1e1e1e] md:h-64" />
      <div className="p-5 space-y-3">
        <div className="h-3 w-20 rounded-full bg-[#1e1e1e]" />
        <div className="h-5 w-3/4 rounded-full bg-[#1e1e1e]" />
        <div className="h-3 w-1/2 rounded-full bg-[#1e1e1e]" />
        <div className="h-3 w-full rounded-full bg-[#1e1e1e]" />
        <div className="h-6 w-28 rounded-full bg-[#1e1e1e] mt-2" />
      </div>
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────
export default function Home() {
  const router = useRouter();
  const menuRef = useRef<HTMLDivElement>(null);

  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);
  const [city, setCity] = useState("");
  const [moveIn, setMoveIn] = useState("");
  const [university, setUniversity] = useState("");
  const [featuredListings, setFeaturedListings] = useState<Property[]>([]);
  const [loadingFeatured, setLoadingFeatured] = useState(true);
  const [showAdminButton, setShowAdminButton] = useState(false);
  const [currentUser, setCurrentUser] = useState<CurrentUser>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => { setLang(getSavedLanguage()); }, []);
  useEffect(() => { saveLanguage(lang); }, [lang]);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        const user = session?.user ?? null;
        setCurrentUser(user ? { id: user.id, email: user.email ?? "" } : null);
        const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;
        setShowAdminButton(Boolean(user && adminEmail && user.email === adminEmail));
      }
    );
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchFeaturedListings = async () => {
      const { data, error } = await supabase
        .from("properties")
        .select("id, title, city, price, image, details, university, created_at")
        .order("created_at", { ascending: false })
        .limit(6);
      if (!error) setFeaturedListings(data || []);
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
    <main dir={isRTL ? "rtl" : "ltr"} className="min-h-screen bg-[#0a0a0a] text-white">
      <style jsx global>{`
        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(26px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes softZoom {
          from { transform: scale(1.04); }
          to   { transform: scale(1); }
        }
        @keyframes shimmer {
          0%   { background-position: -400px 0; }
          100% { background-position: 400px 0; }
        }
        .animate-fade-down       { animation: fadeDown 0.8s ease forwards; }
        .animate-fade-up         { animation: fadeUp 0.9s ease forwards; }
        .animate-fade-up-delay-1 { opacity:0; animation: fadeUp 0.9s ease forwards; animation-delay:.18s; }
        .animate-fade-up-delay-2 { opacity:0; animation: fadeUp 0.9s ease forwards; animation-delay:.36s; }
        .animate-card            { opacity:0; animation: fadeUp 0.8s ease forwards; }
        .hero-bg-zoom            { animation: softZoom 1.6s ease forwards; }
        .skeleton-shimmer {
          background: linear-gradient(90deg, #1a1a1a 25%, #252525 50%, #1a1a1a 75%);
          background-size: 400px 100%;
          animation: shimmer 1.4s infinite linear;
        }
      `}</style>

      {/* ── Hero ── */}
      <section
        className="relative min-h-screen bg-cover bg-center hero-bg-zoom"
        style={{ backgroundImage: "url('/moroccan-campus-bg.png')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />

        {/* ── Nav ── */}
        <nav className="relative z-20 animate-fade-down border-b border-white/10 bg-black/30 backdrop-blur-md" ref={menuRef}>
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 text-white md:px-6 md:py-5">
            <a href="/" className="flex shrink-0 items-center">
              <img src="/logo.png" alt="Maskan Student Logo" className="h-12 w-auto transition duration-300 hover:scale-105 md:h-14" />
            </a>

            <div className="hidden items-center gap-7 text-sm font-medium md:flex">
              <a href="/" className="transition hover:text-amber-400">{t.home}</a>
              <a href="/listings" className="transition hover:text-amber-400">{t.listings}</a>
              <a href="/host" className="transition hover:text-amber-400">{t.addListing}</a>
              <a href="/about" className="transition hover:text-amber-400">{t.about}</a>
              <a href="/contact" className="transition hover:text-amber-400">{t.contact}</a>
            </div>

            <div className="flex items-center gap-2 md:gap-3">
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as Lang)}
                className="hidden rounded-xl bg-white/10 border border-white/20 px-3 py-2 text-sm text-white outline-none backdrop-blur transition hover:bg-white/20 md:block"
              >
                <option value="darija" className="text-black">DAR</option>
                <option value="ar" className="text-black">AR</option>
                <option value="en" className="text-black">EN</option>
                <option value="fr" className="text-black">FR</option>
                <option value="es" className="text-black">ES</option>
              </select>

              {!currentUser && (
                <div className="hidden items-center gap-2 md:flex">
                  <a href="/login" className="rounded-xl border border-white/30 px-5 py-2 text-sm text-white transition hover:border-amber-400 hover:text-amber-400">
                    {t.login}
                  </a>
                  <a href="/signup" className="rounded-xl bg-amber-400 px-5 py-2 text-sm font-bold text-black transition hover:bg-amber-300">
                    {t.signup}
                  </a>
                </div>
              )}

              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xl leading-none text-white backdrop-blur transition hover:bg-white/20"
                aria-label="Open menu"
              >
                {menuOpen ? "×" : "☰"}
              </button>
            </div>
          </div>

          {/* ── Dropdown ── */}
          {menuOpen && (
            <div className="mx-4 rounded-2xl bg-[#111] border border-[#222] p-4 text-white shadow-2xl md:absolute md:right-6 md:top-20 md:mx-0 md:w-80">
              <div className="grid gap-2 text-sm font-semibold">
                {currentUser ? (
                  <div className="rounded-2xl bg-[#1a1a1a] border border-[#2a2a2a] p-4">
                    <p className="text-xs text-gray-500">{t.account}</p>
                    <p className="break-all text-amber-400">{currentUser.email}</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2 md:hidden">
                    <a href="/login" className="rounded-xl border border-[#333] px-4 py-3 text-center text-white hover:border-amber-400 hover:text-amber-400">{t.login}</a>
                    <a href="/signup" className="rounded-xl bg-amber-400 px-4 py-3 text-center font-bold text-black hover:bg-amber-300">{t.signup}</a>
                  </div>
                )}
                {[
                  { href: "/", label: t.home },
                  { href: "/listings", label: t.listings },
                  { href: "/host", label: t.addListing },
                  { href: "/about", label: t.about },
                  { href: "/contact", label: t.contact },
                  { href: "/become-host", label: t.becomeHost },
                ].map(({ href, label }) => (
                  <a key={href} href={href} className="rounded-xl px-4 py-3 text-gray-300 hover:bg-[#1a1a1a] hover:text-amber-400 transition">
                    {label}
                  </a>
                ))}
                {showAdminButton && (
                  <a href="/admin-login" className="rounded-xl px-4 py-3 text-gray-300 hover:bg-[#1a1a1a] hover:text-amber-400 transition">{t.admin}</a>
                )}
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value as Lang)}
                  className="rounded-xl border border-[#333] bg-[#1a1a1a] px-4 py-3 text-white outline-none md:hidden"
                >
                  <option value="darija">DAR</option>
                  <option value="ar">AR</option>
                  <option value="en">EN</option>
                  <option value="fr">FR</option>
                  <option value="es">ES</option>
                </select>
                {currentUser && (
                  <button onClick={handleLogout} className="rounded-xl bg-red-500/20 border border-red-500/30 px-4 py-3 text-red-400 hover:bg-red-500/30 transition">
                    {t.logout}
                  </button>
                )}
              </div>
            </div>
          )}
        </nav>

        {/* ── Hero Content ── */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-14 md:px-6 md:pb-24 md:pt-20">
          <div className="max-w-3xl">
            {/* badge */}
            <div className="animate-fade-up mb-4 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-sm text-amber-400">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
              Morocco's #1 Student Housing Platform
            </div>
            <h2 className="animate-fade-up mb-4 text-start text-4xl font-extrabold leading-tight md:mb-6 md:text-7xl">
              {t.heroTitle}
            </h2>
            <p className="animate-fade-up-delay-1 mb-8 text-start text-lg text-gray-400 md:mb-10 md:text-xl">
              {t.heroText}
            </p>
          </div>

          {/* ── Search Bar ── */}
          <form
            onSubmit={handleSearch}
            className="animate-fade-up-delay-2 max-w-5xl rounded-2xl bg-[#111] border border-[#222] p-4 shadow-2xl md:p-5"
          >
            <div className="grid gap-4 md:grid-cols-4 md:items-center">
              <div className="rounded-xl border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-4 transition hover:border-amber-400/50">
                <p className="mb-1 text-xs text-gray-500">{t.city}</p>
                <input type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder={t.cityPlaceholder} className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600" />
              </div>
              <div className="rounded-xl border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-4 transition hover:border-amber-400/50">
                <p className="mb-1 text-xs text-gray-500">{t.university}</p>
                <input type="text" value={university} onChange={(e) => setUniversity(e.target.value)} placeholder={t.universityPlaceholder} className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600" />
              </div>
              <div className="rounded-xl border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-4 transition hover:border-amber-400/50">
                <p className="mb-1 text-xs text-gray-500">{t.moveIn}</p>
                <input type="date" value={moveIn} onChange={(e) => setMoveIn(e.target.value)} className="w-full bg-transparent text-sm text-white outline-none [color-scheme:dark]" />
              </div>
              <button type="submit" className="rounded-xl bg-amber-400 px-6 py-4 text-center text-sm font-bold text-black transition hover:bg-amber-300 hover:scale-105 active:scale-95">
                {t.search}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* ── Featured Listings ── */}
      <section className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
        <div className="mb-8 flex items-center gap-4">
          <div>
            <h3 className="text-start text-3xl font-extrabold text-white md:text-4xl">{t.popular}</h3>
            <div className="mt-2 h-1 w-16 rounded-full bg-amber-400" />
          </div>
        </div>

        {/* Skeleton */}
        {loadingFeatured ? (
          <div className="grid gap-6 md:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>

        /* Empty */
        ) : featuredListings.length === 0 ? (
          <div className="animate-fade-up flex flex-col items-center justify-center rounded-2xl border border-[#222] bg-[#111] py-16 text-center">
            <div className="mb-4 text-5xl">🏠</div>
            <h4 className="mb-2 text-xl font-bold text-white">{t.noFeatured}</h4>
            <a href="/host" className="mt-4 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-black transition hover:bg-amber-300">
              {t.addListing}
            </a>
          </div>

        /* Grid */
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {featuredListings.map((property, index) => (
              <a
                key={property.id}
                href={`/property/${property.id}`}
                className="animate-card group block overflow-hidden rounded-2xl border border-[#222] bg-[#111] transition duration-300 hover:-translate-y-2 hover:border-amber-400/40 hover:shadow-[0_0_30px_rgba(251,191,36,0.08)]"
                style={{ animationDelay: `${index * 0.12}s` }}
              >
                <div className="overflow-hidden relative">
                  <img
                    src={property.image && property.image.trim() !== "" ? property.image : FALLBACK_IMAGE}
                    alt={property.title}
                    loading="lazy"
                    className="h-56 w-full object-cover transition duration-500 group-hover:scale-105 md:h-64"
                  />
                  {/* city badge on image */}
                  <span className="absolute top-3 left-3 rounded-full bg-black/60 backdrop-blur px-3 py-1 text-xs font-semibold text-amber-400 border border-amber-400/30">
                    {property.city}
                  </span>
                </div>

                <div className="p-5">
                  <h4 className="mb-1 text-start text-lg font-bold text-white">{property.title}</h4>
                  {property.university && (
                    <p className="mb-2 text-start text-xs text-gray-500">📍 {t.near}: {property.university}</p>
                  )}
                  <p className="mb-3 text-start text-sm text-gray-500 line-clamp-2">{property.details}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xl font-extrabold text-amber-400">{property.price}</p>
                    <span className="rounded-xl bg-amber-400/10 border border-amber-400/20 px-3 py-1 text-xs font-semibold text-amber-400 transition group-hover:bg-amber-400 group-hover:text-black">
                      View →
                    </span>
                  </div>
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
