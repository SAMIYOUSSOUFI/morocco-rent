"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { DEFAULT_LANG, Lang, getSavedLanguage, saveLanguage } from "@/lib/language";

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
  owner_user_id: string | null;
  created_at?: string;
};

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85";

const translations = {
  darija: {
    title: "الإعلانات ديالي",
    subtitle: "هنا كتشوف غير السكنات اللي زدتي نتا",
    home: "الرئيسية",
    addListing: "زيد إعلان",
    loading: "كيتحمّل...",
    noListings: "ما عندك حتى إعلان دابا.",
    myListingsOnly: "هاد الصفحة خاصة غير بصاحب الإعلانات",
    notLoggedIn: "خاصك دير login باش تشوف الإعلانات ديالك.",
    delete: "حذف",
    edit: "تعديل",
    view: "شوف الإعلان",
    near: "قريب من",
    roomType: "نوع السكن",
    preference: "مخصص لـ",
    furnished: "مفروشة",
    bills: "الفواتير داخلة",
    yes: "نعم",
    no: "لا",
    confirmDelete: "واش متأكد بغيتي تمسح هاد الإعلان؟",
    deleteFailed: "ما قدرناش نمسحو الإعلان.",
  },
  ar: {
    title: "إعلاناتي",
    subtitle: "هنا ترى فقط السكنات التي أضفتها أنت",
    home: "الرئيسية",
    addListing: "أضف إعلانًا",
    loading: "جارٍ التحميل...",
    noListings: "ليس لديك أي إعلان الآن.",
    myListingsOnly: "هذه الصفحة خاصة بصاحب الإعلانات فقط",
    notLoggedIn: "يجب تسجيل الدخول لرؤية إعلاناتك.",
    delete: "حذف",
    edit: "تعديل",
    view: "عرض الإعلان",
    near: "قريب من",
    roomType: "نوع السكن",
    preference: "مخصص لـ",
    furnished: "مفروشة",
    bills: "الفواتير مشمولة",
    yes: "نعم",
    no: "لا",
    confirmDelete: "هل أنت متأكد من حذف هذا الإعلان؟",
    deleteFailed: "تعذر حذف الإعلان.",
  },
  en: {
    title: "My Listings",
    subtitle: "Here you can see only the listings you created",
    home: "Home",
    addListing: "Add Listing",
    loading: "Loading...",
    noListings: "You do not have any listings yet.",
    myListingsOnly: "This page is only for the owner of listings",
    notLoggedIn: "You need to log in to see your listings.",
    delete: "Delete",
    edit: "Edit",
    view: "View listing",
    near: "Near",
    roomType: "Room type",
    preference: "Preference",
    furnished: "Furnished",
    bills: "Bills included",
    yes: "Yes",
    no: "No",
    confirmDelete: "Are you sure you want to delete this listing?",
    deleteFailed: "Failed to delete listing.",
  },
  fr: {
    title: "Mes annonces",
    subtitle: "Ici vous voyez seulement les annonces que vous avez créées",
    home: "Accueil",
    addListing: "Ajouter une annonce",
    loading: "Chargement...",
    noListings: "Vous n’avez aucune annonce pour le moment.",
    myListingsOnly: "Cette page est réservée au propriétaire des annonces",
    notLoggedIn: "Vous devez vous connecter pour voir vos annonces.",
    delete: "Supprimer",
    edit: "Modifier",
    view: "Voir l’annonce",
    near: "Près de",
    roomType: "Type",
    preference: "Préférence",
    furnished: "Meublé",
    bills: "Charges incluses",
    yes: "Oui",
    no: "Non",
    confirmDelete: "Voulez-vous vraiment supprimer cette annonce ?",
    deleteFailed: "Impossible de supprimer l’annonce.",
  },
  es: {
    title: "Mis anuncios",
    subtitle: "Aquí ves solo los anuncios que tú creaste",
    home: "Inicio",
    addListing: "Agregar anuncio",
    loading: "Cargando...",
    noListings: "Todavía no tienes anuncios.",
    myListingsOnly: "Esta página es solo para el dueño de los anuncios",
    notLoggedIn: "Debes iniciar sesión para ver tus anuncios.",
    delete: "Eliminar",
    edit: "Editar",
    view: "Ver anuncio",
    near: "Cerca de",
    roomType: "Tipo",
    preference: "Preferencia",
    furnished: "Amueblado",
    bills: "Gastos incluidos",
    yes: "Sí",
    no: "No",
    confirmDelete: "¿Seguro que quieres eliminar este anuncio?",
    deleteFailed: "No se pudo eliminar el anuncio.",
  },
};

export default function MyListingsPage() {
  const router = useRouter();

  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);
  const [loading, setLoading] = useState(true);
  const [properties, setProperties] = useState<Property[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    setLang(getSavedLanguage());
  }, []);

  useEffect(() => {
    saveLanguage(lang);
  }, [lang]);

  const t = translations[lang];
  const isRTL = lang === "darija" || lang === "ar";

  useEffect(() => {
    const loadMyListings = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setAuthError(t.notLoggedIn);
        setLoading(false);
        return;
      }

      setCurrentUser(user);

      const { data, error } = await supabase
        .from("properties")
        .select("*")
        .eq("owner_user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        setProperties([]);
      } else {
        setProperties(data || []);
      }

      setLoading(false);
    };

    loadMyListings();
  }, [t.notLoggedIn]);

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(t.confirmDelete);
    if (!confirmed) return;

    const { error } = await supabase
      .from("properties")
      .delete()
      .eq("id", id);

    if (error) {
      alert(t.deleteFailed);
      return;
    }

    setProperties((prev) => prev.filter((item) => item.id !== id));
  };

  if (loading) {
    return (
      <main
        dir={isRTL ? "rtl" : "ltr"}
        className="min-h-screen bg-[#f8f6f2] flex items-center justify-center"
      >
        <h1 className="text-2xl font-bold">{t.loading}</h1>
      </main>
    );
  }

  if (!currentUser) {
    return (
      <main
        dir={isRTL ? "rtl" : "ltr"}
        className="min-h-screen bg-[#f8f6f2] flex items-center justify-center px-6"
      >
        <div className="max-w-xl w-full bg-white rounded-2xl shadow p-8 text-center">
          <h1 className="text-3xl font-bold mb-3">{t.myListingsOnly}</h1>
          <p className="text-gray-600 mb-6">{authError}</p>
          <div className="flex justify-center gap-3">
            <a
              href="/login"
              className="bg-slate-900 text-white px-6 py-3 rounded-xl font-semibold"
            >
              Login
            </a>
            <a
              href="/"
              className="border border-gray-300 bg-white px-6 py-3 rounded-xl font-semibold"
            >
              {t.home}
            </a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main dir={isRTL ? "rtl" : "ltr"} className="min-h-screen bg-[#f8f6f2] px-6 py-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-start">{t.title}</h1>
            <p className="text-gray-600 mt-2 text-start">{t.subtitle}</p>
          </div>

          <div className="flex gap-3 items-center">
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
              className="bg-white text-black px-4 py-2 rounded-xl outline-none border"
            >
              <option value="darija">DAR</option>
              <option value="ar">AR</option>
              <option value="en">EN</option>
              <option value="fr">FR</option>
              <option value="es">ES</option>
            </select>

            <a
              href="/"
              className="border border-gray-300 bg-white px-5 py-3 rounded-xl"
            >
              {t.home}
            </a>

            <a
              href="/host"
              className="bg-slate-900 text-white px-5 py-3 rounded-xl"
            >
              {t.addListing}
            </a>
          </div>
        </div>

        {properties.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-8">
            <p className="text-lg text-start">{t.noListings}</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {properties.map((property) => (
              <div
                key={property.id}
                className="bg-white rounded-2xl shadow overflow-hidden"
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

                  <h3 className="text-2xl font-semibold mb-2 text-start">
                    {property.title}
                  </h3>

                  {property.university && (
                    <p className="text-sm text-gray-600 mb-1 text-start">
                      {t.near}: {property.university}
                    </p>
                  )}

                  {property.room_type && (
                    <p className="text-sm text-gray-600 mb-1 text-start">
                      {t.roomType}: {property.room_type}
                    </p>
                  )}

                  {property.gender_preference && (
                    <p className="text-sm text-gray-600 mb-1 text-start">
                      {t.preference}: {property.gender_preference}
                    </p>
                  )}

                  <p className="text-gray-500 mb-2 text-start">
                    {property.details}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="bg-slate-100 text-slate-700 text-xs px-3 py-1 rounded-full">
                      {t.furnished}: {property.furnished ? t.yes : t.no}
                    </span>

                    <span className="bg-slate-100 text-slate-700 text-xs px-3 py-1 rounded-full">
                      {t.bills}: {property.bills_included ? t.yes : t.no}
                    </span>
                  </div>

                  <p className="text-2xl font-bold mb-4 text-start">
                    {property.price}
                  </p>

                  <div className="grid grid-cols-3 gap-3">
                    <a
                      href={`/property/${property.id}`}
                      className="text-center border border-gray-300 bg-white px-4 py-3 rounded-xl font-semibold"
                    >
                      {t.view}
                    </a>

                    <a
                      href={`/edit-property/${property.id}`}
                      className="text-center bg-slate-900 text-white px-4 py-3 rounded-xl font-semibold"
                    >
                      {t.edit}
                    </a>

                    <button
                      onClick={() => handleDelete(property.id)}
                      className="bg-red-600 text-white px-4 py-3 rounded-xl font-semibold"
                    >
                      {t.delete}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}