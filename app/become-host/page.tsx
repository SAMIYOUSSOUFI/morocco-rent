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
      "صيفط المعلومات ديالك ووثيقة وحدة باش نتحققو من الحساب ديالك كهوست.",
    fullName: "الاسم الكامل",
    phone: "رقم الهاتف",
    city: "المدينة",
    chooseCity: "اختار المدينة",
    documentType: "نوع الوثيقة",
    nationalId: "البطاقة الوطنية",
    passport: "الباسبور",
    residenceCard: "كارت الإقامة",
    address: "العنوان",
    addressPlaceholder: "الشارع، الحومة، المدينة...",
    uploadDocument: "طلع الوثيقة",
    documentPreview: "معاينة الوثيقة",
    submit: "صيفط الطلب",
    submitting: "كيتصيفط...",
    cancel: "إلغاء",
    checking: "كيتأكد من الدخول...",
    fillAll: "عمر جميع الخانات المطلوبة.",
    uploadRequired: "خاصك تطلع الوثيقة.",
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
      "أرسل معلوماتك ووثيقة واحدة حتى نتمكن من التحقق من حسابك كمضيف.",
    fullName: "الاسم الكامل",
    phone: "رقم الهاتف",
    city: "المدينة",
    chooseCity: "اختر المدينة",
    documentType: "نوع الوثيقة",
    nationalId: "البطاقة الوطنية",
    passport: "جواز السفر",
    residenceCard: "بطاقة الإقامة",
    address: "العنوان",
    addressPlaceholder: "الشارع، الحي، المدينة...",
    uploadDocument: "رفع الوثيقة",
    documentPreview: "معاينة الوثيقة",
    submit: "إرسال الطلب",
    submitting: "جارٍ الإرسال...",
    cancel: "إلغاء",
    checking: "جارٍ التحقق من الدخول...",
    fillAll: "يرجى ملء جميع الحقول المطلوبة.",
    uploadRequired: "يرجى رفع الوثيقة.",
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
      "Submit your basic information and one document so we can verify your host account.",
    fullName: "Full name",
    phone: "Phone number",
    city: "City",
    chooseCity: "Choose city",
    documentType: "Document type",
    nationalId: "National ID",
    passport: "Passport",
    residenceCard: "Residence Card",
    address: "Address",
    addressPlaceholder: "Street, area, city...",
    uploadDocument: "Upload document",
    documentPreview: "Document preview",
    submit: "Submit request",
    submitting: "Submitting...",
    cancel: "Cancel",
    checking: "Checking access...",
    fillAll: "Please fill all required fields.",
    uploadRequired: "Please upload your document.",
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
      "Envoyez vos informations et un document pour vérifier votre compte hôte.",
    fullName: "Nom complet",
    phone: "Téléphone",
    city: "Ville",
    chooseCity: "Choisir la ville",
    documentType: "Type de document",
    nationalId: "Carte nationale",
    passport: "Passeport",
    residenceCard: "Carte de séjour",
    address: "Adresse",
    addressPlaceholder: "Rue, quartier, ville...",
    uploadDocument: "Télécharger le document",
    documentPreview: "Aperçu du document",
    submit: "Envoyer la demande",
    submitting: "Envoi...",
    cancel: "Annuler",
    checking: "Vérification de l’accès...",
    fillAll: "Veuillez remplir tous les champs obligatoires.",
    uploadRequired: "Veuillez télécharger votre document.",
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
      "Envía tu información básica y un documento para verificar tu cuenta de anfitrión.",
    fullName: "Nombre completo",
    phone: "Teléfono",
    city: "Ciudad",
    chooseCity: "Elegir ciudad",
    documentType: "Tipo de documento",
    nationalId: "Documento nacional",
    passport: "Pasaporte",
    residenceCard: "Tarjeta de residencia",
    address: "Dirección",
    addressPlaceholder: "Calle, zona, ciudad...",
    uploadDocument: "Subir documento",
    documentPreview: "Vista previa del documento",
    submit: "Enviar solicitud",
    submitting: "Enviando...",
    cancel: "Cancelar",
    checking: "Verificando acceso...",
    fillAll: "Completa todos los campos requeridos.",
    uploadRequired: "Sube tu documento.",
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
  const [documentType, setDocumentType] = useState("National ID");

  const [documentFile, setDocumentFile] = useState<File | null>(null);
  const [documentPreview, setDocumentPreview] = useState("");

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

  const handleDocumentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setDocumentFile(file);

    if (file && file.type.startsWith("image/")) {
      setDocumentPreview(URL.createObjectURL(file));
    } else {
      setDocumentPreview("");
    }
  };

  const uploadFile = async (file: File, folder: string, userId: string) => {
    const fileExt = file.name.split(".").pop();
    const fileName = `${userId}/${folder}-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2)}.${fileExt}`;

    const { error } = await supabase.storage
      .from("host-documents")
      .upload(fileName, file);

    if (error) {
      throw new Error(error.message);
    }

    const { data } = supabase.storage
      .from("host-documents")
      .getPublicUrl(fileName);

    return data.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentUser) {
      window.location.href = "/login";
      return;
    }

    if (!fullName || !phone || !city || !address || !documentType) {
      setErrorMessage(t.fillAll);
      return;
    }

    if (!documentFile) {
      setErrorMessage(t.uploadRequired);
      return;
    }

    setSubmitting(true);
    setErrorMessage("");
    setMessage("");

    try {
      const documentUrl = await uploadFile(
        documentFile,
        "document",
        currentUser.id
      );

      const { error: requestError } = await supabase
        .from("host_requests")
        .insert([
          {
            user_id: currentUser.id,
            full_name: fullName,
            phone,
            city,
            address,
            document_type: documentType,
            document_number: "",
            document_url: documentUrl,
            selfie_url: "",
            status: "pending",
          },
        ]);

      if (requestError) {
        throw new Error(requestError.message);
      }

      setMessage(t.success);
      setDocumentFile(null);
      setDocumentPreview("");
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

            <div>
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

            <div>
              <label className="block text-sm font-semibold mb-2 text-start">
                {t.documentType}
              </label>
              <select
                value={documentType}
                onChange={(e) => setDocumentType(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none bg-white text-start"
                required
              >
                <option value="National ID">{t.nationalId}</option>
                <option value="Passport">{t.passport}</option>
                <option value="Residence Card">{t.residenceCard}</option>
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

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2 text-start">
                {t.uploadDocument}
              </label>
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={handleDocumentChange}
                className="w-full border rounded-xl p-3 outline-none"
                required
              />
            </div>

            {documentPreview && (
              <div className="md:col-span-2">
                <p className="text-sm font-medium mb-2 text-start">
                  {t.documentPreview}
                </p>
                <img
                  src={documentPreview}
                  alt="Document preview"
                  className="w-full max-w-md h-56 object-cover rounded-2xl shadow"
                />
              </div>
            )}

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
