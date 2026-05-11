"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import {
  DEFAULT_LANG,
  Lang,
  getSavedLanguage,
  saveLanguage,
} from "@/lib/language";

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
  created_at: string;
};

type Booking = {
  id: number;
  property_id: number;
  property_title: string;
  full_name: string | null;
  phone: string | null;
  email: string | null;
  check_in: string | null;
  check_out: string | null;
  guests: string | null;
  special_request: string | null;
  created_at: string;
};

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85";

const translations = {
  darija: {
    brand: "Maskan Student",
    title: "لوحة الأدمن",
    subtitle: "تسيير الإعلانات وطلبات السكن",
    home: "الرئيسية",
    host: "زيد إعلان",
    hostRequests: "طلبات التحقق ديال الهوست",
    logout: "خروج",
    loading: "كيتحمّل...",
    loadError: "ما قدرناش نجيبو المعطيات.",
    totalListings: "مجموع الإعلانات",
    totalRequests: "مجموع الطلبات",
    latestListing: "آخر إعلان",
    latestRequest: "آخر طلب",
    noListings: "ما كاين حتى إعلان.",
    noRequests: "ما كاين حتى طلب.",
    listings: "الإعلانات",
    requests: "طلبات السكن",
    addNew: "زيد إعلان جديد",
    listingId: "رقم الإعلان",
    edit: "تعديل",
    delete: "حذف",
    confirmDeleteListing: "واش متأكد بغيتي تمسح هاد الإعلان؟",
    confirmDeleteRequest: "واش متأكد بغيتي تمسح هاد الطلب؟",
    deleteListingFailed: "ما قدرناش نمسحو الإعلان.",
    deleteRequestFailed: "ما قدرناش نمسحو الطلب.",
    requestId: "رقم الطلب",
    propertyId: "رقم السكن",
    listingName: "الإعلان",
    fullName: "الاسم الكامل",
    phone: "رقم الهاتف",
    email: "البريد الإلكتروني",
    moveIn: "تاريخ الدخول",
    moveOut: "تاريخ الخروج",
    students: "عدد الطلبة",
    message: "الرسالة",
    near: "قريب من",
    roomType: "نوع السكن",
    preference: "مخصص لـ",
    furnished: "مفروشة",
    bills: "الفواتير داخلة",
    yes: "نعم",
    no: "لا",
  },
  ar: {
    brand: "Maskan Student",
    title: "لوحة المشرف",
    subtitle: "إدارة الإعلانات وطلبات السكن",
    home: "الرئيسية",
    host: "أضف إعلانًا",
    hostRequests: "طلبات توثيق المضيف",
    logout: "تسجيل الخروج",
    loading: "جارٍ التحميل...",
    loadError: "تعذر تحميل البيانات.",
    totalListings: "إجمالي الإعلانات",
    totalRequests: "إجمالي الطلبات",
    latestListing: "آخر إعلان",
    latestRequest: "آخر طلب",
    noListings: "لا توجد إعلانات.",
    noRequests: "لا توجد طلبات.",
    listings: "الإعلانات",
    requests: "طلبات السكن",
    addNew: "إضافة إعلان جديد",
    listingId: "رقم الإعلان",
    edit: "تعديل",
    delete: "حذف",
    confirmDeleteListing: "هل أنت متأكد من حذف هذا الإعلان؟",
    confirmDeleteRequest: "هل أنت متأكد من حذف هذا الطلب؟",
    deleteListingFailed: "تعذر حذف الإعلان.",
    deleteRequestFailed: "تعذر حذف الطلب.",
    requestId: "رقم الطلب",
    propertyId: "رقم السكن",
    listingName: "الإعلان",
    fullName: "الاسم الكامل",
    phone: "رقم الهاتف",
    email: "البريد الإلكتروني",
    moveIn: "تاريخ الدخول",
    moveOut: "تاريخ الخروج",
    students: "عدد الطلبة",
    message: "الرسالة",
    near: "قريب من",
    roomType: "نوع السكن",
    preference: "مخصص لـ",
    furnished: "مفروشة",
    bills: "الفواتير مشمولة",
    yes: "نعم",
    no: "لا",
  },
  en: {
    brand: "Maskan Student",
    title: "Admin Dashboard",
    subtitle: "Manage listings and rental requests",
    home: "Home",
    host: "Add Listing",
    hostRequests: "Host Requests",
    logout: "Logout",
    loading: "Loading admin data...",
    loadError: "Failed to load admin data.",
    totalListings: "Total listings",
    totalRequests: "Total requests",
    latestListing: "Latest listing",
    latestRequest: "Latest request",
    noListings: "No listings found.",
    noRequests: "No requests found.",
    listings: "Listings",
    requests: "Rental Requests",
    addNew: "Add new listing",
    listingId: "Listing ID",
    edit: "Edit",
    delete: "Delete",
    confirmDeleteListing: "Are you sure you want to delete this listing?",
    confirmDeleteRequest: "Are you sure you want to delete this request?",
    deleteListingFailed: "Failed to delete listing.",
    deleteRequestFailed: "Failed to delete request.",
    requestId: "Request ID",
    propertyId: "Property ID",
    listingName: "Listing",
    fullName: "Full name",
    phone: "Phone",
    email: "Email",
    moveIn: "Move in",
    moveOut: "Move out",
    students: "Students",
    message: "Message",
    near: "Near",
    roomType: "Room type",
    preference: "Preference",
    furnished: "Furnished",
    bills: "Bills included",
    yes: "Yes",
    no: "No",
  },
  fr: {
    brand: "Maskan Student",
    title: "Tableau admin",
    subtitle: "Gérer les annonces et les demandes",
    home: "Accueil",
    host: "Ajouter une annonce",
    hostRequests: "Demandes d’hôte",
    logout: "Déconnexion",
    loading: "Chargement des données...",
    loadError: "Impossible de charger les données.",
    totalListings: "Total des annonces",
    totalRequests: "Total des demandes",
    latestListing: "Dernière annonce",
    latestRequest: "Dernière demande",
    noListings: "Aucune annonce trouvée.",
    noRequests: "Aucune demande trouvée.",
    listings: "Annonces",
    requests: "Demandes de location",
    addNew: "Ajouter une annonce",
    listingId: "ID annonce",
    edit: "Modifier",
    delete: "Supprimer",
    confirmDeleteListing: "Voulez-vous vraiment supprimer cette annonce ?",
    confirmDeleteRequest: "Voulez-vous vraiment supprimer cette demande ?",
    deleteListingFailed: "Impossible de supprimer l’annonce.",
    deleteRequestFailed: "Impossible de supprimer la demande.",
    requestId: "ID demande",
    propertyId: "ID logement",
    listingName: "Annonce",
    fullName: "Nom complet",
    phone: "Téléphone",
    email: "Email",
    moveIn: "Entrée",
    moveOut: "Sortie",
    students: "Étudiants",
    message: "Message",
    near: "Près de",
    roomType: "Type",
    preference: "Préférence",
    furnished: "Meublé",
    bills: "Charges incluses",
    yes: "Oui",
    no: "Non",
  },
  es: {
    brand: "Maskan Student",
    title: "Panel admin",
    subtitle: "Gestionar anuncios y solicitudes",
    home: "Inicio",
    host: "Agregar anuncio",
    hostRequests: "Solicitudes de host",
    logout: "Cerrar sesión",
    loading: "Cargando datos...",
    loadError: "No se pudieron cargar los datos.",
    totalListings: "Total de anuncios",
    totalRequests: "Total de solicitudes",
    latestListing: "Último anuncio",
    latestRequest: "Última solicitud",
    noListings: "No hay anuncios.",
    noRequests: "No hay solicitudes.",
    listings: "Anuncios",
    requests: "Solicitudes de alquiler",
    addNew: "Agregar anuncio",
    listingId: "ID anuncio",
    edit: "Editar",
    delete: "Eliminar",
    confirmDeleteListing: "¿Seguro que quieres eliminar este anuncio?",
    confirmDeleteRequest: "¿Seguro que quieres eliminar esta solicitud?",
    deleteListingFailed: "No se pudo eliminar el anuncio.",
    deleteRequestFailed: "No se pudo eliminar la solicitud.",
    requestId: "ID solicitud",
    propertyId: "ID alojamiento",
    listingName: "Anuncio",
    fullName: "Nombre completo",
    phone: "Teléfono",
    email: "Correo",
    moveIn: "Entrada",
    moveOut: "Salida",
    students: "Estudiantes",
    message: "Mensaje",
    near: "Cerca de",
    roomType: "Tipo",
    preference: "Preferencia",
    furnished: "Amueblado",
    bills: "Gastos incluidos",
    yes: "Sí",
    no: "No",
  },
};

export default function AdminPage() {
  const router = useRouter();

  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);
  const [properties, setProperties] = useState<Property[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    setLang(getSavedLanguage());
  }, []);

  useEffect(() => {
    saveLanguage(lang);
  }, [lang]);

  const t = translations[lang];
  const isRTL = lang === "darija" || lang === "ar";

  useEffect(() => {
    const checkAdminAndLoad = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;

      if (!user || user.email !== adminEmail) {
        router.push("/admin-login");
        return;
      }

      try {
        const [propertiesRes, bookingsRes] = await Promise.all([
          supabase
            .from("properties")
            .select("*")
            .order("created_at", { ascending: false }),
          supabase
            .from("bookings")
            .select("*")
            .order("created_at", { ascending: false }),
        ]);

        if (propertiesRes.error) throw new Error(propertiesRes.error.message);
        if (bookingsRes.error) throw new Error(bookingsRes.error.message);

        setProperties(propertiesRes.data || []);
        setBookings(bookingsRes.data || []);
      } catch (error) {
        console.error(error);
        setErrorMessage(t.loadError);
      } finally {
        setLoading(false);
      }
    };

    checkAdminAndLoad();
  }, [router, t.loadError]);

  const latestProperty = useMemo(() => properties[0], [properties]);
  const latestBooking = useMemo(() => bookings[0], [bookings]);
    const handleDeleteProperty = async (id: number) => {
    const confirmed = window.confirm(t.confirmDeleteListing);
    if (!confirmed) return;

    const { error } = await supabase.from("properties").delete().eq("id", id);

    if (error) {
      alert(t.deleteListingFailed);
      return;
    }

    setProperties((prev) => prev.filter((property) => property.id !== id));
  };

  const handleDeleteBooking = async (id: number) => {
    const confirmed = window.confirm(t.confirmDeleteRequest);
    if (!confirmed) return;

    const { error } = await supabase.from("bookings").delete().eq("id", id);

    if (error) {
      alert(t.deleteRequestFailed);
      return;
    }

    setBookings((prev) => prev.filter((booking) => booking.id !== id));
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin-login");
  };

  return (
    <main
      dir={isRTL ? "rtl" : "ltr"}
      className="min-h-screen bg-[#f8f6f2] px-6 py-10 text-slate-900"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-start text-4xl font-bold text-slate-900">
              {t.title}
            </h1>

            <p className="mt-2 text-start text-gray-600">{t.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
              className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-black outline-none"
            >
              <option value="darija">DAR</option>
              <option value="ar">AR</option>
              <option value="en">EN</option>
              <option value="fr">FR</option>
              <option value="es">ES</option>
            </select>

            <a
              href="/"
              className="rounded-xl border border-gray-300 bg-white px-5 py-3 text-slate-900"
            >
              {t.home}
            </a>

            <a
              href="/host"
              className="rounded-xl border border-gray-300 bg-white px-5 py-3 text-slate-900"
            >
              {t.host}
            </a>

            <a
              href="/admin-host-requests"
              className="rounded-xl border border-gray-300 bg-white px-5 py-3 text-slate-900"
            >
              {t.hostRequests}
            </a>

            <button
              onClick={handleLogout}
              className="rounded-xl bg-slate-900 px-5 py-3 text-white"
            >
              {t.logout}
            </button>
          </div>
        </div>

        {loading ? (
          <div className="rounded-2xl bg-white p-8 text-slate-900 shadow">
            <p className="text-start text-lg text-slate-700">{t.loading}</p>
          </div>
        ) : errorMessage ? (
          <div className="rounded-2xl bg-red-100 p-6 text-start text-red-700">
            {errorMessage}
          </div>
        ) : (
          <div className="space-y-10">
            <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-2xl bg-white p-6 text-slate-900 shadow">
                <p className="mb-2 text-start text-sm text-gray-500">
                  {t.totalListings}
                </p>
                <h2 className="text-start text-4xl font-bold text-slate-900">
                  {properties.length}
                </h2>
              </div>

              <div className="rounded-2xl bg-white p-6 text-slate-900 shadow">
                <p className="mb-2 text-start text-sm text-gray-500">
                  {t.totalRequests}
                </p>
                <h2 className="text-start text-4xl font-bold text-slate-900">
                  {bookings.length}
                </h2>
              </div>

              <div className="rounded-2xl bg-white p-6 text-slate-900 shadow">
                <p className="mb-2 text-start text-sm text-gray-500">
                  {t.latestListing}
                </p>
                <h2 className="text-start text-xl font-bold text-slate-900">
                  {latestProperty ? latestProperty.title : t.noListings}
                </h2>
                <p className="mt-2 text-start text-gray-600">
                  {latestProperty ? latestProperty.city : "-"}
                </p>
              </div>

              <div className="rounded-2xl bg-white p-6 text-slate-900 shadow">
                <p className="mb-2 text-start text-sm text-gray-500">
                  {t.latestRequest}
                </p>
                <h2 className="text-start text-xl font-bold text-slate-900">
                  {latestBooking ? latestBooking.property_title : t.noRequests}
                </h2>
                <p className="mt-2 text-start text-gray-600">
                  {latestBooking ? latestBooking.full_name || "-" : "-"}
                </p>
              </div>
            </section>

            <section>
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-start text-3xl font-bold text-slate-900">
                  {t.listings}
                </h2>

                <a
                  href="/host"
                  className="rounded-xl bg-slate-900 px-5 py-3 text-white"
                >
                  {t.addNew}
                </a>
              </div>

              {properties.length === 0 ? (
                <div className="rounded-2xl bg-white p-6 text-start text-slate-900 shadow">
                  {t.noListings}
                </div>
              ) : (
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {properties.map((property) => (
                    <div
                      key={property.id}
                      className="overflow-hidden rounded-2xl bg-white text-slate-900 shadow"
                    >
                      <img
                        src={
                          property.image && property.image.trim() !== ""
                            ? property.image
                            : FALLBACK_IMAGE
                        }
                        alt={property.title}
                        className="h-52 w-full object-cover"
                      />

                      <div className="p-5 text-slate-900">
                        <p className="mb-1 text-start text-sm text-slate-500">
                          {t.listingId}: {property.id}
                        </p>

                        <h3 className="mb-2 text-start text-2xl font-semibold text-slate-900">
                          {property.title}
                        </h3>

                        <p className="mb-2 text-start text-gray-600">
                          {property.city}
                        </p>

                        {property.university && (
                          <p className="mb-1 text-start text-sm text-gray-600">
                            {t.near}: {property.university}
                          </p>
                        )}

                        {property.room_type && (
                          <p className="mb-1 text-start text-sm text-gray-600">
                            {t.roomType}: {property.room_type}
                          </p>
                        )}

                        {property.gender_preference && (
                          <p className="mb-1 text-start text-sm text-gray-600">
                            {t.preference}: {property.gender_preference}
                          </p>
                        )}

                        <p className="mb-2 text-start text-gray-600">
                          {property.details}
                        </p>

                        <div className="mb-3 flex flex-wrap gap-2">
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700">
                            {t.furnished}: {property.furnished ? t.yes : t.no}
                          </span>

                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700">
                            {t.bills}: {property.bills_included ? t.yes : t.no}
                          </span>
                        </div>

                        <p className="mb-4 text-start text-xl font-bold text-slate-900">
                          {property.price}
                        </p>

                        <div className="flex gap-3">
                          <a
                            href={`/edit-property/${property.id}`}
                            className="flex-1 rounded-xl bg-slate-900 px-4 py-3 text-center font-semibold text-white transition duration-300 hover:opacity-90"
                          >
                            {t.edit}
                          </a>

                          <button
                            onClick={() => handleDeleteProperty(property.id)}
                            className="flex-1 rounded-xl bg-red-600 px-4 py-3 font-semibold text-white transition duration-300 hover:opacity-90"
                          >
                            {t.delete}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section>
              <h2 className="mb-5 text-start text-3xl font-bold text-slate-900">
                {t.requests}
              </h2>

              {bookings.length === 0 ? (
                <div className="rounded-2xl bg-white p-6 text-start text-slate-900 shadow">
                  {t.noRequests}
                </div>
              ) : (
                <div className="space-y-4">
                  {bookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="rounded-2xl bg-white p-6 text-slate-900 shadow"
                    >
                      <div className="mb-4 grid gap-4 text-gray-700 md:grid-cols-2">
                        <p className="text-start">
                          <span className="font-semibold text-slate-900">
                            {t.requestId}:
                          </span>{" "}
                          {booking.id}
                        </p>

                        <p className="text-start">
                          <span className="font-semibold text-slate-900">
                            {t.propertyId}:
                          </span>{" "}
                          {booking.property_id}
                        </p>

                        <p className="text-start">
                          <span className="font-semibold text-slate-900">
                            {t.listingName}:
                          </span>{" "}
                          {booking.property_title}
                        </p>

                        <p className="text-start">
                          <span className="font-semibold text-slate-900">
                            {t.fullName}:
                          </span>{" "}
                          {booking.full_name || "-"}
                        </p>

                        <p className="text-start">
                          <span className="font-semibold text-slate-900">
                            {t.phone}:
                          </span>{" "}
                          {booking.phone || "-"}
                        </p>

                        <p className="text-start">
                          <span className="font-semibold text-slate-900">
                            {t.email}:
                          </span>{" "}
                          {booking.email || "-"}
                        </p>

                        <p className="text-start">
                          <span className="font-semibold text-slate-900">
                            {t.moveIn}:
                          </span>{" "}
                          {booking.check_in || "-"}
                        </p>

                        <p className="text-start">
                          <span className="font-semibold text-slate-900">
                            {t.moveOut}:
                          </span>{" "}
                          {booking.check_out || "-"}
                        </p>

                        <p className="text-start">
                          <span className="font-semibold text-slate-900">
                            {t.students}:
                          </span>{" "}
                          {booking.guests || "-"}
                        </p>

                        <p className="text-start">
                          <span className="font-semibold text-slate-900">
                            {t.message}:
                          </span>{" "}
                          {booking.special_request || "-"}
                        </p>
                      </div>

                      <button
                        onClick={() => handleDeleteBooking(booking.id)}
                        className="rounded-xl bg-red-600 px-5 py-3 font-semibold text-white transition duration-300 hover:opacity-90"
                      >
                        {t.delete}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
