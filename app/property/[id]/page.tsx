"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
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
  owner_phone: string | null;
  owner_email: string | null;
};

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85";

const translations = {
  darija: {
    back: "رجع للإعلانات",
    loading: "كيتحمّل...",
    notFound: "ما لقيناش هاد الإعلان",
    studentHousing: "سكن الطلبة",
    university: "الجامعة القريبة",
    roomType: "نوع السكن",
    preference: "نوع الطلبة",
    furnished: "مفروشة",
    bills: "الفواتير داخلة",
    yes: "نعم",
    no: "لا",
    about: "معلومات على السكن",
    request: "صيفط طلب الكراء",
    requestText: "عمر المعلومات ديالك باش توصل للمالك",
    success: "تصيفط الطلب بنجاح",
    fullName: "الاسم الكامل",
    phone: "رقم الهاتف",
    email: "البريد الإلكتروني",
    moveIn: "تاريخ الدخول",
    moveOut: "تاريخ الخروج",
    students: "عدد الطلبة",
    message: "رسالة للمالك",
    send: "صيفط الطلب",
    sending: "كيتصيفط...",
    summary: "ملخص الطلب",
    listing: "الإعلان",
    city: "المدينة",
    contactOwner: "تواصل مع المالك",
    emailOwner: "صيفط Email",
    whatsappOwner: "تواصل بواتساب",
    noContact: "ما كاين لا إيميل لا واتساب فهاد الإعلان",
    whatsappText: "سلام، بغيت نسول على هاد السكن ديال الطلبة:",
    loginRequired: "خاصك دير login باش تصيفط الطلب",
  },
  ar: {
    back: "العودة إلى الإعلانات",
    loading: "جارٍ التحميل...",
    notFound: "الإعلان غير موجود",
    studentHousing: "سكن طلابي",
    university: "الجامعة القريبة",
    roomType: "نوع السكن",
    preference: "نوع الطلبة",
    furnished: "مفروشة",
    bills: "الفواتير مشمولة",
    yes: "نعم",
    no: "لا",
    about: "حول هذا السكن",
    request: "إرسال طلب الكراء",
    requestText: "املأ معلوماتك للتواصل مع المالك",
    success: "تم إرسال الطلب بنجاح",
    fullName: "الاسم الكامل",
    phone: "رقم الهاتف",
    email: "البريد الإلكتروني",
    moveIn: "تاريخ الدخول",
    moveOut: "تاريخ الخروج",
    students: "عدد الطلبة",
    message: "رسالة إلى المالك",
    send: "إرسال الطلب",
    sending: "جارٍ الإرسال...",
    summary: "ملخص الطلب",
    listing: "الإعلان",
    city: "المدينة",
    contactOwner: "التواصل مع المالك",
    emailOwner: "إرسال بريد",
    whatsappOwner: "التواصل عبر واتساب",
    noContact: "لا يوجد بريد أو واتساب لهذا الإعلان",
    whatsappText: "السلام عليكم، أريد الاستفسار عن هذا السكن الطلابي:",
    loginRequired: "يجب تسجيل الدخول لإرسال الطلب",
  },
  en: {
    back: "Back to listings",
    loading: "Loading listing...",
    notFound: "Listing not found",
    studentHousing: "Student Housing",
    university: "University nearby",
    roomType: "Room type",
    preference: "Student preference",
    furnished: "Furnished",
    bills: "Bills included",
    yes: "Yes",
    no: "No",
    about: "About this student stay",
    request: "Send rental request",
    requestText: "Fill your details to contact the owner",
    success: "Rental request sent successfully!",
    fullName: "Full name",
    phone: "Phone number",
    email: "Email address",
    moveIn: "Move in",
    moveOut: "Move out",
    students: "Number of students",
    message: "Message to the owner",
    send: "Send request",
    sending: "Sending...",
    summary: "Request summary",
    listing: "Listing",
    city: "City",
    contactOwner: "Contact owner",
    emailOwner: "Send Email",
    whatsappOwner: "Chat on WhatsApp",
    noContact: "No email or WhatsApp available for this listing",
    whatsappText: "Hello, I would like to ask about this student housing:",
    loginRequired: "You need to log in to send a request",
  },
  fr: {
    back: "Retour aux annonces",
    loading: "Chargement...",
    notFound: "Annonce introuvable",
    studentHousing: "Logement étudiant",
    university: "Université proche",
    roomType: "Type de logement",
    preference: "Préférence",
    furnished: "Meublé",
    bills: "Charges incluses",
    yes: "Oui",
    no: "Non",
    about: "À propos de ce logement",
    request: "Envoyer une demande",
    requestText: "Remplissez vos informations pour contacter le propriétaire",
    success: "Demande envoyée avec succès !",
    fullName: "Nom complet",
    phone: "Téléphone",
    email: "Email",
    moveIn: "Date d’entrée",
    moveOut: "Date de sortie",
    students: "Nombre d’étudiants",
    message: "Message au propriétaire",
    send: "Envoyer",
    sending: "Envoi...",
    summary: "Résumé de la demande",
    listing: "Annonce",
    city: "Ville",
    contactOwner: "Contacter le propriétaire",
    emailOwner: "Envoyer un email",
    whatsappOwner: "Contacter sur WhatsApp",
    noContact: "Aucun email ou WhatsApp disponible pour cette annonce",
    whatsappText:
      "Bonjour, je voudrais demander des informations sur ce logement étudiant :",
    loginRequired: "Vous devez vous connecter pour envoyer une demande",
  },
  es: {
    back: "Volver a anuncios",
    loading: "Cargando...",
    notFound: "Anuncio no encontrado",
    studentHousing: "Alojamiento estudiantil",
    university: "Universidad cercana",
    roomType: "Tipo",
    preference: "Preferencia",
    furnished: "Amueblado",
    bills: "Gastos incluidos",
    yes: "Sí",
    no: "No",
    about: "Sobre este alojamiento",
    request: "Enviar solicitud",
    requestText: "Completa tus datos para contactar con el propietario",
    success: "¡Solicitud enviada con éxito!",
    fullName: "Nombre completo",
    phone: "Teléfono",
    email: "Correo electrónico",
    moveIn: "Entrada",
    moveOut: "Salida",
    students: "Número de estudiantes",
    message: "Mensaje al propietario",
    send: "Enviar solicitud",
    sending: "Enviando...",
    summary: "Resumen de la solicitud",
    listing: "Anuncio",
    city: "Ciudad",
    contactOwner: "Contactar al propietario",
    emailOwner: "Enviar email",
    whatsappOwner: "Hablar por WhatsApp",
    noContact: "No hay email ni WhatsApp para este anuncio",
    whatsappText:
      "Hola, me gustaría preguntar sobre este alojamiento estudiantil:",
    loginRequired: "Debes iniciar sesión para enviar una solicitud",
  },
};

export default function PropertyDetailsPage() {
  const params = useParams();
  const id = String(params.id);

  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [confirmed, setConfirmed] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [currentUser, setCurrentUser] = useState<any>(null);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("");
  const [request, setRequest] = useState("");

  useEffect(() => {
    setLang(getSavedLanguage());
  }, []);

  useEffect(() => {
    saveLanguage(lang);
  }, [lang]);

  const t = translations[lang];
  const isRTL = lang === "darija" || lang === "ar";

  useEffect(() => {
    const getCurrentUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setCurrentUser(user || null);
    };

    getCurrentUser();
  }, []);

  useEffect(() => {
    const fetchProperty = async () => {
      const { data, error } = await supabase
        .from("properties")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        setProperty(null);
      } else {
        setProperty(data);
      }

      setLoading(false);
    };

    fetchProperty();
  }, [id]);

  const ownerPhone = property?.owner_phone?.trim() || "";
  const ownerEmail = property?.owner_email?.trim() || "";

  const whatsappHref = useMemo(() => {
    if (!ownerPhone || !property) return "";

    const cleanPhone = ownerPhone.replace(/[^\d+]/g, "");
    const text = `${t.whatsappText}\n${property.title}\n${t.city}: ${property.city}`;

    return `https://wa.me/${cleanPhone.replace("+", "")}?text=${encodeURIComponent(
      text
    )}`;
  }, [ownerPhone, property, t.whatsappText, t.city]);

  const emailHref = useMemo(() => {
    if (!ownerEmail || !property) return "";

    const subject = `${t.listing}: ${property.title}`;
    const body = `${t.whatsappText}\n${property.title}\n${t.city}: ${property.city}`;

    return `mailto:${ownerEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }, [ownerEmail, property, t.listing, t.whatsappText, t.city]);

  const handleConfirmBooking = async () => {
    if (!property) return;

    if (!currentUser) {
      window.location.href = "/login";
      return;
    }

    setBookingLoading(true);
    setErrorMessage("");
    setConfirmed(false);

    const { error } = await supabase.from("bookings").insert([
      {
        user_id: currentUser.id,
        property_id: property.id,
        property_title: property.title,
        full_name: fullName,
        phone,
        email,
        check_in: checkIn,
        check_out: checkOut,
        guests,
        special_request: request,
      },
    ]);

    setBookingLoading(false);

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    setConfirmed(true);
  };

  const inputClass =
    "w-full rounded-xl border border-gray-300 bg-white p-3 text-start text-slate-900 outline-none placeholder:text-gray-400 focus:border-slate-900";

  if (loading) {
    return (
      <main
        dir={isRTL ? "rtl" : "ltr"}
        className="flex min-h-screen items-center justify-center bg-[#f8f6f2] text-slate-900"
      >
        <h1 className="text-2xl font-bold text-slate-900">{t.loading}</h1>
      </main>
    );
  }

  if (!property) {
    return (
      <main
        dir={isRTL ? "rtl" : "ltr"}
        className="flex min-h-screen items-center justify-center bg-[#f8f6f2] text-slate-900"
      >
        <h1 className="text-2xl font-bold text-slate-900">{t.notFound}</h1>
      </main>
    );
  }

  return (
    <main
      dir={isRTL ? "rtl" : "ltr"}
      className="min-h-screen bg-[#f8f6f2] text-slate-900"
    >
      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-6 flex items-center justify-between gap-4">
          <a
            href="/listings"
            className="font-semibold text-slate-900 underline underline-offset-4 transition duration-300 hover:opacity-70"
          >
            ← {t.back}
          </a>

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
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 text-slate-900 shadow lg:col-span-2">
            <div className="mb-6 overflow-hidden rounded-2xl">
              <img
                src={
                  property.image && property.image.trim() !== ""
                    ? property.image
                    : FALLBACK_IMAGE
                }
                alt={property.title}
                className="h-[420px] w-full object-cover"
              />
            </div>

            <p className="mb-2 text-start text-sm uppercase tracking-wide text-slate-500">
              {t.studentHousing} · {property.city}
            </p>

            <h1 className="mb-2 text-start text-4xl font-bold text-slate-900">
              {property.title}
            </h1>

            <p className="mb-4 text-start text-gray-600">{property.details}</p>

            <p className="mb-6 text-start text-3xl font-bold text-slate-900">
              {property.price}
            </p>

            <div className="mb-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4 text-slate-900">
                <p className="mb-1 text-start text-sm text-gray-500">
                  {t.university}
                </p>
                <p className="text-start font-semibold text-slate-900">
                  {property.university || "-"}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 text-slate-900">
                <p className="mb-1 text-start text-sm text-gray-500">
                  {t.roomType}
                </p>
                <p className="text-start font-semibold text-slate-900">
                  {property.room_type || "-"}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 text-slate-900">
                <p className="mb-1 text-start text-sm text-gray-500">
                  {t.preference}
                </p>
                <p className="text-start font-semibold text-slate-900">
                  {property.gender_preference || "-"}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 text-slate-900">
                <p className="mb-1 text-start text-sm text-gray-500">
                  {t.furnished}
                </p>
                <p className="text-start font-semibold text-slate-900">
                  {property.furnished ? t.yes : t.no}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 text-slate-900 md:col-span-2">
                <p className="mb-1 text-start text-sm text-gray-500">
                  {t.bills}
                </p>
                <p className="text-start font-semibold text-slate-900">
                  {property.bills_included ? t.yes : t.no}
                </p>
              </div>
            </div>

            <h2 className="mb-3 text-start text-2xl font-bold text-slate-900">
              {t.about}
            </h2>

            <p className="text-start text-lg leading-8 text-gray-700">
              {property.description || "-"}
            </p>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl bg-white p-6 text-slate-900 shadow">
              <h2 className="mb-4 text-start text-2xl font-bold text-slate-900">
                {t.contactOwner}
              </h2>

              {ownerEmail || ownerPhone ? (
                <div className="flex flex-col gap-3">
                  {ownerEmail && (
                    <a
                      href={emailHref}
                      className="w-full rounded-xl bg-slate-900 px-6 py-4 text-center font-semibold text-white"
                    >
                      {t.emailOwner}
                    </a>
                  )}

                  {ownerPhone && (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full rounded-xl bg-green-600 px-6 py-4 text-center font-semibold text-white"
                    >
                      {t.whatsappOwner}
                    </a>
                  )}
                </div>
              ) : (
                <p className="text-start text-gray-600">{t.noContact}</p>
              )}
            </div>

            <div className="h-fit rounded-2xl bg-white p-6 text-slate-900 shadow">
              <h2 className="mb-1 text-start text-2xl font-bold text-slate-900">
                {t.request}
              </h2>

              <p className="mb-6 text-start text-gray-500">{t.requestText}</p>

              {!currentUser && (
                <div className="mb-4 rounded-xl bg-yellow-100 px-4 py-3 text-start font-medium text-yellow-800">
                  {t.loginRequired}
                </div>
              )}

              {confirmed && (
                <div className="mb-4 rounded-xl bg-green-100 px-4 py-3 text-start font-medium text-green-800">
                  {t.success}
                </div>
              )}

              {errorMessage && (
                <div className="mb-4 rounded-xl bg-red-100 px-4 py-3 text-start font-medium text-red-700">
                  Error: {errorMessage}
                </div>
              )}

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder={t.fullName}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={inputClass}
                />

                <input
                  type="tel"
                  placeholder={t.phone}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={inputClass}
                />

                <input
                  type="email"
                  placeholder={t.email}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />

                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className={inputClass}
                  />

                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <input
                  type="number"
                  placeholder={t.students}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className={inputClass}
                />

                <textarea
                  placeholder={t.message}
                  value={request}
                  onChange={(e) => setRequest(e.target.value)}
                  className="h-28 w-full resize-none rounded-xl border border-gray-300 bg-white p-3 text-start text-slate-900 outline-none placeholder:text-gray-400 focus:border-slate-900"
                />

                <button
                  onClick={handleConfirmBooking}
                  disabled={bookingLoading}
                  className="w-full rounded-xl bg-slate-900 px-6 py-4 font-semibold text-white disabled:opacity-60"
                >
                  {bookingLoading ? t.sending : t.send}
                </button>
              </div>
            </div>

            {confirmed && (
              <div className="rounded-2xl bg-white p-6 text-slate-900 shadow">
                <h3 className="mb-4 text-start text-2xl font-bold text-slate-900">
                  {t.summary}
                </h3>

                <div className="space-y-3 text-gray-700">
                  <p className="text-start">
                    <span className="font-semibold text-slate-900">
                      {t.listing}:
                    </span>{" "}
                    {property.title}
                  </p>

                  <p className="text-start">
                    <span className="font-semibold text-slate-900">
                      {t.city}:
                    </span>{" "}
                    {property.city}
                  </p>

                  <p className="text-start">
                    <span className="font-semibold text-slate-900">
                      {t.university}:
                    </span>{" "}
                    {property.university || "-"}
                  </p>

                  <p className="text-start">
                    <span className="font-semibold text-slate-900">
                      {t.roomType}:
                    </span>{" "}
                    {property.room_type || "-"}
                  </p>

                  <p className="text-start">
                    <span className="font-semibold text-slate-900">
                      {t.fullName}:
                    </span>{" "}
                    {fullName || "-"}
                  </p>

                  <p className="text-start">
                    <span className="font-semibold text-slate-900">
                      {t.phone}:
                    </span>{" "}
                    {phone || "-"}
                  </p>

                  <p className="text-start">
                    <span className="font-semibold text-slate-900">
                      {t.email}:
                    </span>{" "}
                    {email || "-"}
                  </p>

                  <p className="text-start">
                    <span className="font-semibold text-slate-900">
                      {t.moveIn}:
                    </span>{" "}
                    {checkIn || "-"}
                  </p>

                  <p className="text-start">
                    <span className="font-semibold text-slate-900">
                      {t.moveOut}:
                    </span>{" "}
                    {checkOut || "-"}
                  </p>

                  <p className="text-start">
                    <span className="font-semibold text-slate-900">
                      {t.students}:
                    </span>{" "}
                    {guests || "-"}
                  </p>

                  <p className="text-start">
                    <span className="font-semibold text-slate-900">
                      {t.message}:
                    </span>{" "}
                    {request || "-"}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
