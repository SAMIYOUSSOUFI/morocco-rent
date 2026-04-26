"use client";

import { useEffect, useMemo, useState } from "react";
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
    <main dir={isRTL ? "rtl" : "ltr"} className="min-h-screen bg-[#f8f6f2] px-6 py-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-10">
          <div>
            <h1 className="text-4xl font-bold text-start">{t.title}</h1>
            <p className="text-gray-600 mt-2 text-start">{t.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-3 items-center">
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
              className="border border-gray-300 bg-white px-5 py-3 rounded-xl"
            >
              {t.host}
            </a>

            <a
              href="/admin-host-requests"
              className="border border-gray-300 bg-white px-5 py-3 rounded-xl"
            >
              {t.hostRequests}
            </a>

            <button
              onClick={handleLogout}
              className="bg-slate-900 text-white px-5 py-3 rounded-xl"
            >
              {t.logout}
            </button>
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl shadow p-8">
            <p className="text-lg text-start">{t.loading}</p>
          </div>
        ) : errorMessage ? (
          <div className="bg-red-100 text-red-700 rounded-2xl p-6 text-start">
            {errorMessage}
          </div>
        ) : (
          <div className="space-y-10">
            <section className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
              <div className="bg-white rounded-2xl shadow p-6">
                <p className="text-sm text-gray-500 mb-2 text-start">{t.totalListings}</p>
                <h2 className="text-4xl font-bold text-start">{properties.length}</h2>
              </div>

              <div className="bg-white rounded-2xl shadow p-6">
                <p className="text-sm text-gray-500 mb-2 text-start">{t.totalRequests}</p>
                <h2 className="text-4xl font-bold text-start">{bookings.length}</h2>
              </div>

              <div className="bg-white rounded-2xl shadow p-6">
                <p className="text-sm text-gray-500 mb-2 text-start">{t.latestListing}</p>
                <h2 className="text-xl font-bold text-start">
                  {latestProperty ? latestProperty.title : t.noListings}
                </h2>
                <p className="text-gray-600 mt-2 text-start">
                  {latestProperty ? latestProperty.city : "-"}
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow p-6">
                <p className="text-sm text-gray-500 mb-2 text-start">{t.latestRequest}</p>
                <h2 className="text-xl font-bold text-start">
                  {latestBooking ? latestBooking.property_title : t.noRequests}
                </h2>
                <p className="text-gray-600 mt-2 text-start">
                  {latestBooking ? latestBooking.full_name || "-" : "-"}
                </p>
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-3xl font-bold text-start">{t.listings}</h2>
                <a
                  href="/host"
                  className="bg-slate-900 text-white px-5 py-3 rounded-xl"
                >
                  {t.addNew}
                </a>
              </div>

              {properties.length === 0 ? (
                <div className="bg-white rounded-2xl shadow p-6 text-start">
                  {t.noListings}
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
                        className="w-full h-52 object-cover"
                      />
                      <div className="p-5">
                        <p className="text-sm text-slate-500 mb-1 text-start">
                          {t.listingId}: {property.id}
                        </p>

                        <h3 className="text-2xl font-semibold mb-2 text-start">
                          {property.title}
                        </h3>

                        <p className="text-gray-600 mb-2 text-start">{property.city}</p>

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

                        <p className="text-gray-500 mb-2 text-start">{property.details}</p>

                        <div className="flex flex-wrap gap-2 mb-3">
                          <span className="bg-slate-100 text-slate-700 text-xs px-3 py-1 rounded-full">
                            {t.furnished}: {property.furnished ? t.yes : t.no}
                          </span>
                          <span className="bg-slate-100 text-slate-700 text-xs px-3 py-1 rounded-full">
                            {t.bills}: {property.bills_included ? t.yes : t.no}
                          </span>
                        </div>

                        <p className="text-xl font-bold mb-4 text-start">{property.price}</p>

                        <div className="flex gap-3">
                          <a
                            href={`/edit-property/${property.id}`}
                            className="flex-1 text-center bg-slate-900 text-white px-4 py-3 rounded-xl font-semibold transition duration-300 hover:opacity-90"
                          >
                            {t.edit}
                          </a>

                          <button
                            onClick={() => handleDeleteProperty(property.id)}
                            className="flex-1 bg-red-600 text-white px-4 py-3 rounded-xl font-semibold transition duration-300 hover:opacity-90"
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
              <h2 className="text-3xl font-bold mb-5 text-start">{t.requests}</h2>

              {bookings.length === 0 ? (
                <div className="bg-white rounded-2xl shadow p-6 text-start">
                  {t.noRequests}
                </div>
              ) : (
                <div className="space-y-4">
                  {bookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="bg-white rounded-2xl shadow p-6"
                    >
                      <div className="grid md:grid-cols-2 gap-4 text-gray-700 mb-4">
                        <p className="text-start">
                          <span className="font-semibold">{t.requestId}:</span> {booking.id}
                        </p>
                        <p className="text-start">
                          <span className="font-semibold">{t.propertyId}:</span> {booking.property_id}
                        </p>
                        <p className="text-start">
                          <span className="font-semibold">{t.listingName}:</span> {booking.property_title}
                        </p>
                        <p className="text-start">
                          <span className="font-semibold">{t.fullName}:</span> {booking.full_name || "-"}
                        </p>
                        <p className="text-start">
                          <span className="font-semibold">{t.phone}:</span> {booking.phone || "-"}
                        </p>
                        <p className="text-start">
                          <span className="font-semibold">{t.email}:</span> {booking.email || "-"}
                        </p>
                        <p className="text-start">
                          <span className="font-semibold">{t.moveIn}:</span> {booking.check_in || "-"}
                        </p>
                        <p className="text-start">
                          <span className="font-semibold">{t.moveOut}:</span> {booking.check_out || "-"}
                        </p>
                        <p className="text-start">
                          <span className="font-semibold">{t.students}:</span> {booking.guests || "-"}
                        </p>
                        <p className="text-start">
                          <span className="font-semibold">{t.message}:</span> {booking.special_request || "-"}
                        </p>
                      </div>

                      <button
                        onClick={() => handleDeleteBooking(booking.id)}
                        className="bg-red-600 text-white px-5 py-3 rounded-xl font-semibold transition duration-300 hover:opacity-90"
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