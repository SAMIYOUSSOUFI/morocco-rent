"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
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
  owner_phone: string | null;
  owner_email: string | null;
};

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85";

const translations = {
  darija: {
    pageTitle: "تعديل إعلان الطلبة",
    pageText: "بدل معلومات السكن",
    back: "رجع للأدمن",
    loading: "كيتحمّل...",
    notFound: "ما لقيناش هاد السكن.",
    success: "تبدل الإعلان بنجاح!",
    title: "عنوان الإعلان",
    city: "المدينة",
    chooseCity: "اختار المدينة",
    university: "الجامعة القريبة",
    chooseUniversity: "اختار الجامعة",
    roomType: "نوع السكن",
    chooseType: "اختار النوع",
    room: "غرفة",
    studio: "ستوديو",
    shared: "شقة مشتركة",
    price: "الثمن",
    preference: "نوع الطلبة",
    choosePreference: "اختار النوع",
    female: "للطالبات",
    male: "للطلاب",
    bills: "الفواتير داخلة",
    furnished: "مفروشة",
    currentImage: "رابط الصورة الحالية",
    uploadNew: "رفع صورة جديدة",
    details: "التفاصيل",
    description: "الوصف",
    ownerPhone: "رقم هاتف المالك",
    ownerEmail: "إيميل المالك",
    save: "حفظ التغييرات",
    saving: "كيتحفظ...",
    cancel: "إلغاء",
    fillError: "عمر العنوان، المدينة، والثمن.",
  },
  ar: {
    pageTitle: "تعديل إعلان السكن",
    pageText: "قم بتحديث معلومات السكن",
    back: "العودة إلى المشرف",
    loading: "جارٍ التحميل...",
    notFound: "السكن غير موجود.",
    success: "تم تحديث الإعلان بنجاح!",
    title: "عنوان الإعلان",
    city: "المدينة",
    chooseCity: "اختر المدينة",
    university: "الجامعة القريبة",
    chooseUniversity: "اختر الجامعة",
    roomType: "نوع السكن",
    chooseType: "اختر النوع",
    room: "غرفة",
    studio: "استوديو",
    shared: "شقة مشتركة",
    price: "السعر",
    preference: "نوع الطلبة",
    choosePreference: "اختر النوع",
    female: "للطالبات",
    male: "للطلاب",
    bills: "الفواتير مشمولة",
    furnished: "مفروشة",
    currentImage: "رابط الصورة الحالية",
    uploadNew: "رفع صورة جديدة",
    details: "التفاصيل",
    description: "الوصف",
    ownerPhone: "هاتف المالك",
    ownerEmail: "بريد المالك",
    save: "حفظ التغييرات",
    saving: "جارٍ الحفظ...",
    cancel: "إلغاء",
    fillError: "يرجى إدخال العنوان والمدينة والسعر.",
  },
  en: {
    pageTitle: "Edit Student Listing",
    pageText: "Update housing information",
    back: "Back to Admin",
    loading: "Loading...",
    notFound: "Property not found.",
    success: "Property updated successfully!",
    title: "Listing title",
    city: "City",
    chooseCity: "Choose city",
    university: "University nearby",
    chooseUniversity: "Choose university",
    roomType: "Room type",
    chooseType: "Choose type",
    room: "Room",
    studio: "Studio",
    shared: "Shared apartment",
    price: "Price",
    preference: "Student preference",
    choosePreference: "Choose preference",
    female: "For female students",
    male: "For male students",
    bills: "Bills included",
    furnished: "Furnished",
    currentImage: "Current image URL",
    uploadNew: "Upload new image",
    details: "Details",
    description: "Description",
    ownerPhone: "Owner phone",
    ownerEmail: "Owner email",
    save: "Save changes",
    saving: "Saving...",
    cancel: "Cancel",
    fillError: "Please fill title, city and price.",
  },
  fr: {
    pageTitle: "Modifier l’annonce",
    pageText: "Mettre à jour les informations du logement",
    back: "Retour admin",
    loading: "Chargement...",
    notFound: "Logement introuvable.",
    success: "Annonce mise à jour avec succès !",
    title: "Titre de l’annonce",
    city: "Ville",
    chooseCity: "Choisir la ville",
    university: "Université proche",
    chooseUniversity: "Choisir l’université",
    roomType: "Type de logement",
    chooseType: "Choisir le type",
    room: "Chambre",
    studio: "Studio",
    shared: "Appartement partagé",
    price: "Prix",
    preference: "Préférence",
    choosePreference: "Choisir",
    female: "Pour étudiantes",
    male: "Pour étudiants",
    bills: "Charges incluses",
    furnished: "Meublé",
    currentImage: "URL actuelle de l’image",
    uploadNew: "Télécharger une nouvelle image",
    details: "Détails",
    description: "Description",
    ownerPhone: "Téléphone du propriétaire",
    ownerEmail: "Email du propriétaire",
    save: "Enregistrer",
    saving: "Enregistrement...",
    cancel: "Annuler",
    fillError: "Veuillez remplir le titre, la ville et le prix.",
  },
  es: {
    pageTitle: "Editar anuncio",
    pageText: "Actualizar la información del alojamiento",
    back: "Volver al admin",
    loading: "Cargando...",
    notFound: "Alojamiento no encontrado.",
    success: "¡Anuncio actualizado con éxito!",
    title: "Título del anuncio",
    city: "Ciudad",
    chooseCity: "Elegir ciudad",
    university: "Universidad cercana",
    chooseUniversity: "Elegir universidad",
    roomType: "Tipo",
    chooseType: "Elegir tipo",
    room: "Habitación",
    studio: "Estudio",
    shared: "Piso compartido",
    price: "Precio",
    preference: "Preferencia",
    choosePreference: "Elegir preferencia",
    female: "Para estudiantes mujeres",
    male: "Para estudiantes hombres",
    bills: "Gastos incluidos",
    furnished: "Amueblado",
    currentImage: "URL actual de la imagen",
    uploadNew: "Subir nueva imagen",
    details: "Detalles",
    description: "Descripción",
    ownerPhone: "Teléfono del propietario",
    ownerEmail: "Email del propietario",
    save: "Guardar cambios",
    saving: "Guardando...",
    cancel: "Cancelar",
    fillError: "Completa el título, la ciudad y el precio.",
  },
};

export default function EditPropertyPage() {
  const params = useParams();
  const router = useRouter();
  const id = String(params.id);

  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const [title, setTitle] = useState("");
  const [city, setCity] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [details, setDetails] = useState("");
  const [description, setDescription] = useState("");

  const [university, setUniversity] = useState("");
  const [genderPreference, setGenderPreference] = useState("");
  const [roomType, setRoomType] = useState("");
  const [billsIncluded, setBillsIncluded] = useState(false);
  const [furnished, setFurnished] = useState(false);
  const [ownerPhone, setOwnerPhone] = useState("");
  const [ownerEmail, setOwnerEmail] = useState("");

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");

  useEffect(() => {
    setLang(getSavedLanguage());
  }, []);

  useEffect(() => {
    saveLanguage(lang);
  }, [lang]);

  const t = translations[lang];
  const isRTL = lang === "darija" || lang === "ar";

  useEffect(() => {
    const checkAdminAndFetch = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;

      if (!user || user.email !== adminEmail) {
        router.push("/admin-login");
        return;
      }

      setCheckingAuth(false);

      const { data, error } = await supabase
        .from("properties")
        .select("*")
        .eq("id", id)
        .single();

      if (error || !data) {
        setErrorMessage(t.notFound);
        setLoading(false);
        return;
      }

      setTitle(data.title || "");
      setCity(data.city || "");
      setPrice(data.price || "");
      setImage(data.image || "");
      setDetails(data.details || "");
      setDescription(data.description || "");
      setUniversity(data.university || "");
      setGenderPreference(data.gender_preference || "");
      setRoomType(data.room_type || "");
      setBillsIncluded(Boolean(data.bills_included));
      setFurnished(Boolean(data.furnished));
      setOwnerPhone(data.owner_phone || "");
      setOwnerEmail(data.owner_email || "");
      setImagePreview(data.image || "");
      setLoading(false);
    };

    checkAdminAndFetch();
  }, [id, router, t.notFound]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setSelectedFile(file);

    if (file) {
      setImagePreview(URL.createObjectURL(file));
    } else {
      setImagePreview(image || "");
    }
  };

  const handleUpdate = async () => {
    setSaving(true);
    setErrorMessage("");
    setSuccessMessage("");

    if (!title || !city || !price) {
      setErrorMessage(t.fillError);
      setSaving(false);
      return;
    }

    let finalImage = image;

    if (selectedFile) {
      const fileExt = selectedFile.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random()
        .toString(36)
        .slice(2)}.${fileExt}`;

      const filePath = `properties/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("property-images")
        .upload(filePath, selectedFile);

      if (uploadError) {
        setErrorMessage(uploadError.message);
        setSaving(false);
        return;
      }

      const { data: publicUrlData } = supabase.storage
        .from("property-images")
        .getPublicUrl(filePath);

      finalImage = publicUrlData.publicUrl;
    }

    const { error } = await supabase
      .from("properties")
      .update({
        title,
        city,
        price,
        image: finalImage,
        details,
        description,
        university,
        gender_preference: genderPreference,
        room_type: roomType,
        bills_included: billsIncluded,
        furnished,
        owner_phone: ownerPhone,
        owner_email: ownerEmail,
      })
      .eq("id", id);

    setSaving(false);

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    setImage(finalImage || "");
    setSelectedFile(null);
    setSuccessMessage(t.success);
  };

  if (checkingAuth || loading) {
    return (
      <main dir={isRTL ? "rtl" : "ltr"} className="min-h-screen bg-[#f8f6f2] flex items-center justify-center">
        <h1 className="text-2xl font-bold">{t.loading}</h1>
      </main>
    );
  }

  return (
    <main dir={isRTL ? "rtl" : "ltr"} className="min-h-screen bg-[#f8f6f2] px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-start">{t.pageTitle}</h1>
            <p className="text-gray-600 mt-2 text-start">{t.pageText}</p>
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
              href="/admin"
              className="border border-gray-300 bg-white px-5 py-3 rounded-xl"
            >
              {t.back}
            </a>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 md:p-8">
          {successMessage && (
            <div className="mb-6 rounded-xl bg-green-100 text-green-800 px-4 py-3 font-medium text-start">
              {successMessage}
            </div>
          )}

          {errorMessage && (
            <div className="mb-6 rounded-xl bg-red-100 text-red-700 px-4 py-3 font-medium text-start">
              {errorMessage}
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold mb-2 text-start">{t.title}</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none text-start"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-start">{t.city}</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none text-start bg-white"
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
              <label className="block text-sm font-semibold mb-2 text-start">{t.university}</label>
              <select
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none text-start bg-white"
              >
                <option value="">{t.chooseUniversity}</option>
                {MOROCCO_STUDENT_UNIVERSITIES.map((universityName) => (
                  <option key={universityName} value={universityName}>
                    {universityName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-start">{t.roomType}</label>
              <select
                value={roomType}
                onChange={(e) => setRoomType(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none text-start"
              >
                <option value="">{t.chooseType}</option>
                <option value="Room">{t.room}</option>
                <option value="Studio">{t.studio}</option>
                <option value="Shared apartment">{t.shared}</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-start">{t.price}</label>
              <input
                type="text"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none text-start"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-start">{t.preference}</label>
              <select
                value={genderPreference}
                onChange={(e) => setGenderPreference(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none text-start"
              >
                <option value="">{t.choosePreference}</option>
                <option value="For female students">{t.female}</option>
                <option value="For male students">{t.male}</option>
              </select>
            </div>

            <div className="flex items-center gap-6 pt-8">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={billsIncluded}
                  onChange={(e) => setBillsIncluded(e.target.checked)}
                />
                <span>{t.bills}</span>
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={furnished}
                  onChange={(e) => setFurnished(e.target.checked)}
                />
                <span>{t.furnished}</span>
              </label>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-start">{t.ownerPhone}</label>
              <input
                type="tel"
                value={ownerPhone}
                onChange={(e) => setOwnerPhone(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none text-start"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-start">{t.ownerEmail}</label>
              <input
                type="email"
                value={ownerEmail}
                onChange={(e) => setOwnerEmail(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none text-start"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-start">{t.currentImage}</label>
              <input
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none text-start"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2 text-start">{t.uploadNew}</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full border rounded-xl p-3 outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <img
                src={imagePreview || image || FALLBACK_IMAGE}
                alt="Preview"
                className="w-full max-w-md h-64 object-cover rounded-2xl shadow"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2 text-start">{t.details}</label>
              <input
                type="text"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none text-start"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2 text-start">{t.description}</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none h-36 resize-none text-start"
              />
            </div>
          </div>

          <div className="mt-6 flex gap-4">
            <button
              onClick={handleUpdate}
              disabled={saving}
              className="bg-slate-900 text-white px-6 py-3 rounded-xl font-semibold disabled:opacity-60"
            >
              {saving ? t.saving : t.save}
            </button>

            <a
              href="/admin"
              className="border border-gray-300 bg-white px-6 py-3 rounded-xl font-semibold"
            >
              {t.cancel}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}