import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Student Housing in Morocco | سكن طلاب | Maskan Student",

  description:
    "Find student housing in Morocco near universities. Maskan Student helps students discover rooms, studios and apartments for students across Morocco.",

  alternates: {
    canonical: "https://maskanstudent.com/student-housing-morocco",
  },

  openGraph: {
    title: "Student Housing in Morocco | Maskan Student",
    description:
      "Find rooms, studios and apartments for students near universities in Morocco.",
    url: "https://maskanstudent.com/student-housing-morocco",
    siteName: "Maskan Student",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Student Housing in Morocco - Maskan Student",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function StudentHousingMoroccoPage() {
  return (
    <main className="min-h-screen bg-[#f8f6f2] text-slate-900">
      {/* Header */}
      <section className="bg-slate-900 text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8">
          <a href="/" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Maskan Student"
              className="h-14 w-auto"
            />
          </a>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/"
              className="rounded-xl border border-white px-5 py-2 transition hover:bg-white hover:text-black"
            >
              Home
            </a>

            <a
              href="/listings"
              className="rounded-xl bg-white px-5 py-2 text-black transition hover:opacity-90"
            >
              Browse Listings
            </a>
          </div>
        </div>
      </section>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-3xl bg-white p-8 shadow md:p-12">
          <p className="mb-3 font-semibold text-slate-500">
            Maskan Student · Morocco
          </p>

          <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            Student Housing in Morocco
          </h1>

          <p
            lang="ar"
            dir="rtl"
            className="mt-3 max-w-4xl text-2xl font-bold"
          >
            سكن طلاب في المغرب
          </p>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Maskan Student is built to help students find rooms, studios and
            apartments near universities in Morocco. Search for accommodation
            based on your city, university and housing needs.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/listings"
              className="rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white transition hover:opacity-90"
            >
              Browse Student Housing
            </a>

            <a
              href="/contact"
              className="rounded-xl border border-slate-900 px-6 py-3 font-semibold transition hover:bg-slate-900 hover:text-white"
            >
              Contact Maskan Student
            </a>
          </div>
        </div>
      </section>

      {/* Housing types */}
      <section className="mx-auto max-w-6xl px-6 pb-14">
        <h2 className="mb-6 text-3xl font-bold">
          Find the right student accommodation
        </h2>

        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow">
            <div className="mb-4 text-3xl">🛏️</div>
            <h3 className="mb-2 text-xl font-bold">Student Rooms</h3>
            <p className="leading-7 text-gray-600">
              Find rooms for students looking for practical accommodation near
              their university or campus.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow">
            <div className="mb-4 text-3xl">🏠</div>
            <h3 className="mb-2 text-xl font-bold">Studios</h3>
            <p className="leading-7 text-gray-600">
              Explore studio accommodation for students who prefer a more
              independent place to live.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow">
            <div className="mb-4 text-3xl">🏢</div>
            <h3 className="mb-2 text-xl font-bold">Apartments</h3>
            <p className="leading-7 text-gray-600">
              Discover apartments suitable for students searching for housing
              during their studies.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-6 pb-14">
        <div className="rounded-3xl bg-slate-900 p-8 text-white md:p-12">
          <h2 className="text-3xl font-bold">
            How Maskan Student works
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div>
              <p className="mb-2 text-lg font-bold">1. Search</p>
              <p className="leading-7 text-white/75">
                Search student accommodation by city and university.
              </p>
            </div>

            <div>
              <p className="mb-2 text-lg font-bold">2. Compare</p>
              <p className="leading-7 text-white/75">
                Review available housing information and find an option that
                matches your needs.
              </p>
            </div>

            <div>
              <p className="mb-2 text-lg font-bold">3. Contact</p>
              <p className="leading-7 text-white/75">
                Contact the host when a suitable student accommodation is
                available.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Arabic SEO/helpful section */}
      <section className="mx-auto max-w-6xl px-6 pb-14">
        <div
          lang="ar"
          dir="rtl"
          className="rounded-3xl bg-white p-8 shadow md:p-10"
        >
          <h2 className="text-3xl font-bold">
            البحث عن سكن للطلاب في المغرب
          </h2>

          <p className="mt-4 leading-8 text-gray-600">
            يساعد Maskan Student الطلبة على البحث عن سكن طلابي قريب من
            الجامعات في المغرب. يمكنك البحث عن غرف، استوديوهات وشقق مناسبة
            للطلبة حسب المدينة والجامعة.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            نعمل على إضافة سكنات موثوقة للطلبة والطالبات لتسهيل عملية البحث
            عن السكن خلال فترة الدراسة.
          </p>
        </div>
      </section>

      {/* Current status */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="rounded-3xl bg-white p-8 text-center shadow md:p-12">
          <h2 className="text-3xl font-bold">
            Looking for student housing?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
            We are currently adding student accommodation to Maskan Student.
            You can browse the latest listings or contact us and tell us the
            city and university where you are looking for housing.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="/listings"
              className="rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white"
            >
              View Listings
            </a>

            <a
              href="/contact"
              className="rounded-xl border border-slate-900 px-6 py-3 font-semibold"
            >
              Tell Us What You Need
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
