"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { DEFAULT_LANG, Lang, getSavedLanguage, saveLanguage } from "@/lib/language";
import {
  MOROCCO_STUDENT_CITIES,
  MOROCCO_STUDENT_UNIVERSITIES,
} from "@/lib/cities";

const translations = {
  darija: {
    brand: "Maskan Student",
    home: "الرئيسية",
    logout: "خروج",
    heroTitle: "زيد إعلان ديال سكن الطلبة",
    heroText: "نشر غرفة، ستوديو، ولا شقة مشتركة مخصصة للطلبة.",
    success: "تزاد الإعلان بنجاح!",
    title: "عنوان الإعلان",
    city: "المدينة",
    chooseCity: "اختار المدينة",
    university: "الجامعة القريبة",
    chooseUniversity: "اختار الجامعة",
    roomType: "نوع السكن",
    monthlyRent: "الثمن الشهري",
    capacity: "العدد",
    studentPreference: "نوع الطلبة",
    choosePreference: "اختار النوع",
    female: "للطالبات",
    male: "للطلاب",
    chooseType: "اختار النوع",
    room: "غرفة",
    studio: "ستوديو",
    shared: "شقة مشتركة",
    billsIncluded: "الفواتير داخلة",
    furnished: "مفروشة",
    uploadImage: "زيد الصورة",
    features: "المميزات",
    description: "الوصف",
    phone: "رقم الهاتف",
    email: "البريد الإلكتروني",
    publish: "نشر الإعلان",
    publishing: "كيتنشر...",
    saveDraft: "حفظ كمسودة",
    errorFill: "عمر العنوان، المدينة، الثمن، واختار الصورة.",
    titlePlaceholder: "غرفة مشتركة قرب الكلية",
    rentPlaceholder: "1400",
    capacityPlaceholder: "2",
    featuresPlaceholder: "WiFi · Kitchen · Near tram...",
    descriptionPlaceholder: "كتب معلومات على السكن...",
    emailPlaceholder: "owner@email.com",
    checkingAccess: "كيتأكد من الدخول...",
    hostOnlyTitle: "هاد الصفحة غير للهوست الموثقين",
    hostOnlyText: "خاصك تصيفط طلب التحقق وتستنى الموافقة ديال الأدمن قبل ما تنشر إعلان.",
    becomeHost: "ولي هوست",
  },
  ar: {
    brand: "Maskan Student",
    home: "الرئيسية",
    logout: "تسجيل الخروج",
    heroTitle: "أضف إعلان سكن طلابي",
    heroText: "انشر غرفة أو استوديو أو شقة مشتركة مخصصة للطلاب.",
    success: "تم نشر الإعلان بنجاح!",
    title: "عنوان الإعلان",
    city: "المدينة",
    chooseCity: "اختر المدينة",
    university: "الجامعة القريبة",
    chooseUniversity: "اختر الجامعة",
    roomType: "نوع السكن",
    monthlyRent: "السعر الشهري",
    capacity: "السعة",
    studentPreference: "نوع الطلبة",
    choosePreference: "اختر النوع",
    female: "للطالبات",
    male: "للطلاب",
    chooseType: "اختر النوع",
    room: "غرفة",
    studio: "استوديو",
    shared: "شقة مشتركة",
    billsIncluded: "الفواتير مشمولة",
    furnished: "مفروشة",
    uploadImage: "رفع الصورة",
    features: "المميزات",
    description: "الوصف",
    phone: "رقم الهاتف",
    email: "البريد الإلكتروني",
    publish: "نشر الإعلان",
    publishing: "جارٍ النشر...",
    saveDraft: "حفظ كمسودة",
    errorFill: "يرجى إدخال العنوان والمدينة والسعر واختيار صورة.",
    titlePlaceholder: "غرفة مشتركة قرب الكلية",
    rentPlaceholder: "1400",
    capacityPlaceholder: "2",
    featuresPlaceholder: "WiFi · Kitchen · Near tram...",
    descriptionPlaceholder: "اكتب معلومات عن السكن...",
    emailPlaceholder: "owner@email.com",
    checkingAccess: "جارٍ التحقق من الدخول...",
    hostOnlyTitle: "هذه الصفحة للمضيفين الموثقين فقط",
    hostOnlyText: "يجب إرسال طلب التحقق وانتظار موافقة المشرف قبل نشر أي إعلان.",
    becomeHost: "كن مضيفًا",
  },
  en: {
    brand: "Maskan Student",
    home: "Home",
    logout: "Logout",
    heroTitle: "Add a student housing listing",
    heroText: "Publish a room, studio, or shared apartment for students.",
    success: "Student listing published successfully!",
    title: "Listing title",
    city: "City",
    chooseCity: "Choose city",
    university: "University nearby",
    chooseUniversity: "Choose university",
    roomType: "Room type",
    monthlyRent: "Monthly rent",
    capacity: "Capacity",
    studentPreference: "Student preference",
    choosePreference: "Choose preference",
    female: "For female students",
    male: "For male students",
    chooseType: "Choose type",
    room: "Room",
    studio: "Studio",
    shared: "Shared apartment",
    billsIncluded: "Bills included",
    furnished: "Furnished",
    uploadImage: "Upload image",
    features: "Features",
    description: "Description",
    phone: "Phone number",
    email: "Email",
    publish: "Publish listing",
    publishing: "Publishing...",
    saveDraft: "Save draft",
    errorFill: "Please fill title, city, monthly price and choose an image.",
    titlePlaceholder: "Shared room near faculty",
    rentPlaceholder: "1400",
    capacityPlaceholder: "2",
    featuresPlaceholder: "WiFi · Kitchen · Near tram...",
    descriptionPlaceholder: "Describe the student housing...",
    emailPlaceholder: "owner@email.com",
    checkingAccess: "Checking access...",
    hostOnlyTitle: "This page is for verified hosts only",
    hostOnlyText: "You need to submit a host verification request and wait for admin approval before posting a listing.",
    becomeHost: "Become a Host",
  },
  fr: {
    brand: "Maskan Student",
    home: "Accueil",
    logout: "Déconnexion",
    heroTitle: "Ajouter une annonce de logement étudiant",
    heroText: "Publiez une chambre, un studio ou un appartement partagé pour étudiants.",
    success: "Annonce publiée avec succès !",
    title: "Titre de l’annonce",
    city: "Ville",
    chooseCity: "Choisir la ville",
    university: "Université proche",
    chooseUniversity: "Choisir l’université",
    roomType: "Type de logement",
    monthlyRent: "Loyer mensuel",
    capacity: "Capacité",
    studentPreference: "Préférence",
    choosePreference: "Choisir",
    female: "Pour étudiantes",
    male: "Pour étudiants",
    chooseType: "Choisir le type",
    room: "Chambre",
    studio: "Studio",
    shared: "Appartement partagé",
    billsIncluded: "Charges incluses",
    furnished: "Meublé",
    uploadImage: "Télécharger une image",
    features: "Équipements",
    description: "Description",
    phone: "Téléphone",
    email: "Email",
    publish: "Publier l’annonce",
    publishing: "Publication...",
    saveDraft: "Enregistrer brouillon",
    errorFill: "Veuillez remplir le titre, la ville, le prix mensuel et choisir une image.",
    titlePlaceholder: "Chambre partagée près de la faculté",
    rentPlaceholder: "1400",
    capacityPlaceholder: "2",
    featuresPlaceholder: "WiFi · Cuisine · Près du tram...",
    descriptionPlaceholder: "Décrivez le logement étudiant...",
    emailPlaceholder: "owner@email.com",
    checkingAccess: "Vérification de l’accès...",
    hostOnlyTitle: "Cette page est réservée aux hôtes vérifiés",
    hostOnlyText: "Vous devez envoyer une demande de vérification et attendre l’approbation de l’admin avant de publier une annonce.",
    becomeHost: "Devenir hôte",
  },
  es: {
    brand: "Maskan Student",
    home: "Inicio",
    logout: "Cerrar sesión",
    heroTitle: "Añadir un anuncio de alojamiento estudiantil",
    heroText: "Publica una habitación, estudio o piso compartido para estudiantes.",
    success: "¡Anuncio publicado con éxito!",
    title: "Título del anuncio",
    city: "Ciudad",
    chooseCity: "Elegir ciudad",
    university: "Universidad cercana",
    chooseUniversity: "Elegir universidad",
    roomType: "Tipo",
    monthlyRent: "Alquiler mensual",
    capacity: "Capacidad",
    studentPreference: "Preferencia",
    choosePreference: "Elegir preferencia",
    female: "Para estudiantes mujeres",
    male: "Para estudiantes hombres",
    chooseType: "Elegir tipo",
    room: "Habitación",
    studio: "Estudio",
    shared: "Piso compartido",
    billsIncluded: "Gastos incluidos",
    furnished: "Amueblado",
    uploadImage: "Subir imagen",
    features: "Características",
    description: "Descripción",
    phone: "Teléfono",
    email: "Correo electrónico",
    publish: "Publicar anuncio",
    publishing: "Publicando...",
    saveDraft: "Guardar borrador",
    errorFill: "Completa el título, la ciudad, el precio mensual y elige una imagen.",
    titlePlaceholder: "Habitación compartida cerca de la facultad",
    rentPlaceholder: "1400",
    capacityPlaceholder: "2",
    featuresPlaceholder: "WiFi · Cocina · Cerca del tranvía...",
    descriptionPlaceholder: "Describe el alojamiento estudiantil...",
    emailPlaceholder: "owner@email.com",
    checkingAccess: "Verificando acceso...",
    hostOnlyTitle: "Esta página es solo para hosts verificados",
    hostOnlyText: "Debes enviar una solicitud de verificación y esperar la aprobación del admin antes de publicar un anuncio.",
    becomeHost: "Ser anfitrión",
  },
};

export default function HostPage() {
  const router = useRouter();

  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [accessDenied, setAccessDenied] = useState(false);
  const [published, setPublished] = useState(false);
  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState("");
  const [city, setCity] = useState("");
  const [price, setPrice] = useState("");
  const [guests, setGuests] = useState("");
  const [amenities, setAmenities] = useState("");
  const [description, setDescription] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const [university, setUniversity] = useState("");
  const [genderPreference, setGenderPreference] = useState("");
  const [roomType, setRoomType] = useState("");
  const [billsIncluded, setBillsIncluded] = useState(false);
  const [furnished, setFurnished] = useState(false);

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
    const checkVerifiedHost = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      const { data: profile, error } = await supabase
        .from("profiles")
        .select("host_status")
        .eq("id", user.id)
        .single();

      if (error || !profile || profile.host_status !== "verified") {
        setAccessDenied(true);
        setCheckingAuth(false);
        return;
      }

      setCheckingAuth(false);
    };

    checkVerifiedHost();
  }, [router]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setSelectedFile(file);

    if (file) {
      setImagePreview(URL.createObjectURL(file));
    } else {
      setImagePreview("");
    }
  };

  const handlePublish = async () => {
    setLoading(true);
    setErrorMessage("");
    setPublished(false);

    if (!title || !city || !price || !selectedFile) {
      setErrorMessage(t.errorFill);
      setLoading(false);
      return;
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      setLoading(false);
      return;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("host_status")
      .eq("id", user.id)
      .single();

    if (!profile || profile.host_status !== "verified") {
      setAccessDenied(true);
      setLoading(false);
      return;
    }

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
      setLoading(false);
      return;
    }

    const { data: publicUrlData } = supabase.storage
      .from("property-images")
      .getPublicUrl(filePath);

    const imageUrl = publicUrlData.publicUrl;

    const detailsParts = [];
    if (guests) detailsParts.push(`${guests} students`);
    if (amenities) detailsParts.push(amenities);

    const details = detailsParts.join(" · ");

    const { error } = await supabase.from("properties").insert([
      {
        title,
        city,
        price: `${price} MAD / month`,
        image: imageUrl,
        details,
        description,
        university,
        gender_preference: genderPreference,
        room_type: roomType,
        bills_included: billsIncluded,
        furnished,
        owner_phone: phone,
        owner_email: email,
        owner_user_id: user.id,
      },
    ]);

    setLoading(false);

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    setPublished(true);
    setTitle("");
    setCity("");
    setPrice("");
    setGuests("");
    setAmenities("");
    setDescription("");
    setPhone("");
    setEmail("");
    setUniversity("");
    setGenderPreference("");
    setRoomType("");
    setBillsIncluded(false);
    setFurnished(false);
    setSelectedFile(null);
    setImagePreview("");
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  if (checkingAuth) {
    return (
      <main
        dir={isRTL ? "rtl" : "ltr"}
        className="min-h-screen bg-[#f8f6f2] flex items-center justify-center"
      >
        <h1 className="text-2xl font-bold">{t.checkingAccess}</h1>
      </main>
    );
  }

  if (accessDenied) {
    return (
      <main
        dir={isRTL ? "rtl" : "ltr"}
        className="min-h-screen bg-[#f8f6f2] flex items-center justify-center px-6"
      >
        <div className="max-w-xl w-full bg-white rounded-2xl shadow p-8 text-center">
          <h1 className="text-3xl font-bold mb-3">{t.hostOnlyTitle}</h1>
          <p className="text-gray-600 mb-6">{t.hostOnlyText}</p>
          <div className="flex justify-center gap-3">
            <a
              href="/become-host"
              className="bg-slate-900 text-white px-6 py-3 rounded-xl font-semibold"
            >
              {t.becomeHost}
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
    <main dir={isRTL ? "rtl" : "ltr"} className="min-h-screen bg-[#f8f6f2]">
      <section
        className="relative h-[40vh] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-8 text-white">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-3xl font-bold">{t.brand}</h1>

            <div className="flex gap-3 items-center">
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
                className="border border-white px-5 py-2 rounded-xl transition duration-300 hover:bg-white hover:text-black"
              >
                {t.home}
              </a>
              <button
                onClick={handleLogout}
                className="bg-slate-900 px-5 py-2 rounded-xl transition duration-300 hover:scale-105"
              >
                {t.logout}
              </button>
            </div>
          </div>

          <div className="mt-16 max-w-3xl">
            <h2 className="text-5xl font-bold mb-4 text-start">{t.heroTitle}</h2>
            <p className="text-xl text-white/90 text-start">{t.heroText}</p>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 -mt-10 relative z-20 pb-14">
        <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8">
          {published && (
            <div className="mb-6 rounded-xl bg-green-100 text-green-800 px-4 py-3 font-medium text-start">
              {t.success}
            </div>
          )}

          {errorMessage && (
            <div className="mb-6 rounded-xl bg-red-100 text-red-700 px-4 py-3 font-medium text-start">
              Error: {errorMessage}
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold mb-2 text-start">{t.title}</label>
              <input
                type="text"
                placeholder={t.titlePlaceholder}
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
              <label className="block text-sm font-semibold mb-2 text-start">{t.monthlyRent}</label>
              <input
                type="number"
                placeholder={t.rentPlaceholder}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none text-start"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-start">{t.capacity}</label>
              <input
                type="number"
                placeholder={t.capacityPlaceholder}
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none text-start"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-start">{t.studentPreference}</label>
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
                <span>{t.billsIncluded}</span>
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

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2 text-start">{t.uploadImage}</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full border rounded-xl p-3 outline-none"
              />
            </div>

            {imagePreview && (
              <div className="md:col-span-2">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full max-w-md h-64 object-cover rounded-2xl shadow"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold mb-2 text-start">{t.features}</label>
              <input
                type="text"
                placeholder={t.featuresPlaceholder}
                value={amenities}
                onChange={(e) => setAmenities(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none text-start"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2 text-start">{t.description}</label>
              <textarea
                placeholder={t.descriptionPlaceholder}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none h-36 resize-none text-start"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-start">{t.phone}</label>
              <input
                type="tel"
                placeholder="+212..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none text-start"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-start">{t.email}</label>
              <input
                type="email"
                placeholder={t.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border rounded-xl p-3 outline-none text-start"
              />
            </div>
          </div>

          <div className="mt-6 flex gap-4">
            <button
              onClick={handlePublish}
              disabled={loading}
              className="bg-slate-900 text-white px-6 py-3 rounded-xl font-semibold disabled:opacity-60"
            >
              {loading ? t.publishing : t.publish}
            </button>

            <button className="border border-gray-300 bg-white px-6 py-3 rounded-xl font-semibold">
              {t.saveDraft}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}