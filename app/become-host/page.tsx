"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { MOROCCO_STUDENT_CITIES } from "@/lib/cities";
import { DEFAULT_LANG, Lang, getSavedLanguage, saveLanguage } from "@/lib/language";
import Footer from "@/components/Footer";

const translations = {
  darija: {
    home: "الرئيسية",
    listings: "الغرف",
    contact: "تواصل معنا",
    title: "ولي هوست",
    subtitle:
      "صيفط المعلومات ديالك باش نراجعو الطلب ونفعّلو ليك حساب الهوست.",
    fullName: "الاسم الكامل",
    phone: "رقم الهاتف",
    city: "المدينة",
    chooseCity: "اختار المدينة",
    address: "العنوان",
    addressPlaceholder: "الشارع، الحومة، المدينة...",
    submit: "صيفط الطلب",
    submitting: "كيتصيفط...",
    cancel: "إلغاء",
    checking: "كيتأكد من الدخول...",
    fillAll: "عمر جميع الخانات المطلوبة.",
    pending: "عندك طلب هوست باقي كيتراجع.",
    verified: "الحساب ديالك راه موثق كهوست.",
    success: "تصيفط الطلب بنجاح. تسنى موافقة الأدمن.",
    error: "وقع شي مشكل.",
  },
  ar: {
    home: "الرئيسية",
    listings: "الغرف",
    contact: "تواصل معنا",
    title: "كن مضيفًا",
    subtitle:
      "أرسل معلوماتك حتى نراجع الطلب ونفعّل لك حساب المضيف.",
    fullName: "الاسم الكامل",
    phone: "رقم الهاتف",
    city: "المدينة",
    chooseCity: "اختر المدينة",
    address: "العنوان",
    addressPlaceholder: "الشارع، الحي، المدينة...",
    submit: "إرسال الطلب",
    submitting: "جارٍ الإرسال...",
    cancel: "إلغاء",
    checking: "جارٍ التحقق من الدخول...",
    fillAll: "يرجى ملء جميع الحقول المطلوبة.",
    pending: "لديك طلب مضيف قيد المراجعة.",
    verified: "حسابك موثق بالفعل كمضيف.",
    success: "تم إرسال الطلب بنجاح. انتظر موافقة المشرف.",
    error: "حدث خطأ.",
  },
  en: {
    home: "Home",
    listings: "Listings",
    contact: "Contact",
    title: "Become a Host",
    subtitle:
      "Submit your information so we can review your request and activate your host account.",
    fullName: "Full name",
    phone: "Phone number",
    city: "City",
    chooseCity: "Choose city",
    address: "Address",
    addressPlaceholder: "Street, area, city...",
    submit: "Submit request",
    submitting: "Submitting...",
    cancel: "Cancel",
    checking: "Checking access...",
    fillAll: "Please fill all required fields.",
    pending: "You already have a pending host request.",
    verified: "Your host account is already verified.",
    success: "Host request submitted successfully. Wait for admin approval.",
    error: "Something went wrong.",
  },
  fr: {
    home: "Accueil",
    listings: "Annonces",
    contact: "Contact",
    title: "Devenir hôte",
    subtitle:
      "Envoyez vos informations afin que nous puissions examiner votre demande et activer votre compte hôte.",
    fullName: "Nom complet",
    phone: "Téléphone",
    city: "Ville",
    chooseCity: "Choisir la ville",
    address: "Adresse",
    addressPlaceholder: "Rue, quartier, ville...",
    submit: "Envoyer la demande",
    submitting: "Envoi...",
    cancel: "Annuler",
    checking: "Vérification de l’accès...",
    fillAll: "Veuillez remplir tous les champs obligatoires.",
    pending: "Vous avez déjà une demande en attente.",
    verified: "Votre compte hôte est déjà vérifié.",
    success: "Demande envoyée avec succès. Attendez l’approbation de l’admin.",
    error: "Une erreur est survenue.",
  },
  es: {
    home: "Inicio",
    listings: "Anuncios",
    contact: "Contacto",
    title: "Ser anfitrión",
    subtitle:
      "Envía tu información para que podamos revisar tu solicitud y activar tu cuenta de anfitrión.",
    fullName: "Nombre completo",
    phone: "Teléfono",
    city: "Ciudad",
    chooseCity: "Elegir ciudad",
    address: "Dirección",
    addressPlaceholder: "Calle, zona, ciudad...",
    submit: "Enviar solicitud",
    submitting: "Enviando...",
    cancel: "Cancelar",
    checking: "Verificando acceso...",
    fillAll: "Completa todos los campos requeridos.",
    pending: "Ya tienes una solicitud pendiente.",
    verified: "Tu cuenta de anfitrión ya está verificada.",
    success: "Solicitud enviada con éxito. Espera la aprobación del admin.",
    error: "Algo salió mal.",
  },
};

export default function BecomeHostPage() {
  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");

  const [message, setMessage] = useState("");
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
    const loadUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        window.location.href = "/login";
        return;
      }

      setCurrentUser(user);

      const { data: profile } = await supabase
        .from("profiles")
        .select("full_name, phone, host_status")
        .eq("id", user.id)
        .single();

      if (profile?.full_name) setFullName(profile.full_name);
      if (profile?.phone) setPhone(profile.phone);

      if (profile?.host_status === "pending") {
        setMessage(t.pending);
      }

      if (profile?.host_status === "verified") {
        setMessage(t.verified);
      }

      setCheckingAuth(false);
    };

    loadUser();
  }, [t.pending, t.verified]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentUser) {
      window.location.href = "/login";
      return;
    }

    if (!fullName || !phone || !city || !address) {
      setErrorMessage(t.fillAll);
      return;
    }

    setSubmitting(true);
    setErrorMessage("");
    setMessage("");

    try {
      const { error: requestError } = await supabase
        .from("host_requests")
        .insert([
          {
            user_id: currentUser.id,
            full_name: fullName,
            phone,
            city,
            address,
            document_type: "Not required",
            document_number: "",
            document_url: "",
            selfie_url: "",
            status: "pending",
          },
        ]);

      if (requestError) {
        throw new Error(requestError.message);
      }

      const { error: profileError } = await supabase
        .from("profiles")
        .update({
          full_name: fullName,
          phone,
          host_status: "pending",
        })
        .eq("id", currentUser.id);

      if (profileError) {
        throw new Error(profileError.message);
      }

      setMessage(t.success);
      setAddress("");
    } catch (error: any) {
      setErrorMessage(error.message || t.error);
    } finally {
      setSubmitting(false);
    }
  };

  if (checkingAuth) {
    return (
      <main
        dir={isRTL ? "rtl" : "ltr"}
        className="min-h-screen bg-[#f8f6f2] flex items-center justify-center"
      >
        <h1 className="text-2xl font-bold">{t.checking}</h1>
      </main>
    );
  }

  return (
    <main dir={isRTL ? "rtl" : "ltr"} className="min-h-screen bg-[#f8f6f2]">
      <section className="bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Maskan Student Logo"
              className="h-14 w-auto"
            />
          </a>

          <div className="flex flex-wrap gap-3 items-center">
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
              href="/listings"
              className="bg-white text-black px-5 py-2 rounded-xl hover:opacity-90 transition"
            >
              {t.listings}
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

      <section className="max-w-3xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-start">{t.title}</h1>
          <p className="text-gray-600 text-start">{t.subtitle}</p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 md:p-8">
          {message && (
            <div className="mb-6 rounded-xl bg-green-100 text-green-800 px-4 py-3 font-medium text-start">
              {message}
            </div>
          )}

          {errorMessage && (
            <div className="mb-6 rounded-xl bg-red-100 text-red-700 px-4 py-3 font-medium text-start">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold mb-2 text-start">
                {t.fullName}
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none text-start"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-start">
                {t.phone}
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none text-start"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2 text-start">
                {t.city}
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none bg-white text-start"
                required
              >
                <option value="">{t.chooseCity}</option>
                {MOROCCO_STUDENT_CITIES.map((cityName) => (
                  <option key={cityName} value={cityName}>
                    {cityName}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2 text-start">
                {t.address}
              </label>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none h-28 resize-none text-start"
                placeholder={t.addressPlaceholder}
                required
              />
            </div>

            <div className="md:col-span-2 flex flex-wrap gap-4 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="bg-slate-900 text-white px-6 py-3 rounded-xl font-semibold disabled:opacity-60"
              >
                {submitting ? t.submitting : t.submit}
              </button>

              <a
                href="/"
                className="border border-gray-300 bg-white px-6 py-3 rounded-xl font-semibold"
              >
                {t.cancel}
              </a>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  );
}
