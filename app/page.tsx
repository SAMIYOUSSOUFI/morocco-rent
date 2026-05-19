// app/page.tsx
import React from 'react';
import { 
  Search, 
  MapPin, 
  GraduationCap, 
  ShieldCheck, 
  MessageSquare, 
  Key, 
  Users, 
  Headphones, 
  Heart, 
  Star,
  Menu,
  Globe
} from 'lucide-react';

export default function MaskanHomepage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased text-slate-900 selection:bg-emerald-500/30 selection:text-emerald-900">
      
      {/* 1. NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md border-b border-slate-200/50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-emerald-600/20 transition-transform group-hover:scale-105">
              M
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              maskan<span className="text-emerald-600 font-medium">student</span>
            </span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#listings" className="hover:text-emerald-600 transition-colors">Explore Rooms</a>
            <a href="#how-it-works" className="hover:text-emerald-600 transition-colors">How it Works</a>
            <a href="#trust" className="hover:text-emerald-600 transition-colors">Why Maskan</a>
            <span className="w-px h-4 bg-slate-200"></span>
            <a href="#host" className="text-slate-700 hover:text-emerald-600 transition-colors flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-emerald-600" /> Become a Host
            </a>
          </div>

          {/* CTA Group */}
          <div className="hidden md:flex items-center gap-4">
            <button className="text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors px-4 py-2">
              Log in
            </button>
            <button className="text-sm font-medium bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl transition-all shadow-sm duration-200 active:scale-98">
              Sign up
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 px-4 overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=2000" 
            alt="Premium Moroccan Student Apartment" 
            className="w-full h-full object-cover object-center scale-105 animate-[subtle-zoom_20s_ease-out_infinite]"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/90 via-slate-950/70 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center px-4 sm:px-6 lg:px-8 mt-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold tracking-wide uppercase mb-6 backdrop-blur-sm">
            <GraduationCap className="w-3.5 h-3.5" /> Premium Housing for Moroccan Universities
          </span>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mx-auto">
            Find Verified Student Housing <br className="hidden md:block"/> in Morocco
          </h1>
          
          <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
            Safe, premium, and fully-furnished spaces near top Moroccan campuses. Designed to make your university transition seamless.
          </p>

          {/* Premium Search Bar (Airbnb-inspired) */}
          <div className="mt-12 bg-white/80 backdrop-blur-xl p-3 sm:p-4 rounded-2xl md:rounded-full shadow-2xl border border-white/20 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            
            {/* City Selector */}
            <div className="flex items-center gap-3 px-4 text-left border-b md:border-b-0 md:border-r border-slate-200/60 pb-3 md:pb-0">
              <MapPin className="w-5 h-5 text-emerald-600 shrink-0" />
              <div className="w-full">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">Where</label>
                <select className="w-full bg-transparent text-sm font-semibold text-slate-800 focus:outline-none cursor-pointer appearance-none">
                  <option>Casablanca (IUI, UM6SS)</option>
                  <option>Rabat (UM6P, UIR)</option>
                  <option>Marrakesh (UCA)</option>
                  <option>Benguerir (UM6P)</option>
                </select>
              </div>
            </div>

            {/* University Proximity */}
            <div className="flex items-center gap-3 px-4 text-left border-b md:border-b-0 md:border-r border-slate-200/60 pb-3 md:pb-0">
              <GraduationCap className="w-5 h-5 text-emerald-600 shrink-0" />
              <div className="w-full">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">Near University</label>
                <input 
                  type="text" 
                  placeholder="e.g., UM6P, UIR" 
                  className="w-full bg-transparent text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none"
                />
              </div>
            </div>

            {/* Room Type */}
            <div className="flex items-center gap-3 px-4 text-left pb-3 md:pb-0">
              <Key className="w-5 h-5 text-emerald-600 shrink-0" />
              <div className="w-full">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">Room Style</label>
                <select className="w-full bg-transparent text-sm font-semibold text-slate-800 focus:outline-none cursor-pointer appearance-none">
                  <option>Private Studio</option>
                  <option>Shared Apartment</option>
                  <option>En-suite Room</option>
                </select>
              </div>
            </div>

            {/* Action Button */}
            <div className="w-full h-full flex justify-end">
              <button className="w-full md:w-auto md:h-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl md:rounded-full px-8 py-3.5 flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-emerald-600/20 active:scale-98">
                <Search className="w-4 h-4" /> <span>Search</span>
              </button>
            </div>
          </div>

          {/* Quick Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href="#listings" className="text-sm font-semibold text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 px-6 py-3 rounded-xl transition-all">
              Browse Rooms
            </a>
            <a href="#host" className="text-sm font-semibold text-slate-300 hover:text-white px-4 py-2 transition-all">
              Become a Host →
            </a>
          </div>
        </div>
      </section>

      {/* 3. FEATURED LISTINGS */}
      <section id="listings" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-sm font-bold tracking-widest text-emerald-600 uppercase">Curated Spaces</span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">Featured Student Living</h2>
          </div>
          <a href="#" className="text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors flex items-center gap-1">
            View all 120+ properties &rarr;
          </a>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              id: 1,
              title: "Modern Premium Studio Marina",
              location: "Casablanca",
              university: "2 mins from IUI",
              price: "4,200",
              image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800",
              rating: "4.9"
            },
            {
              id: 2,
              title: "Minimalist Loft near Technopolis",
              location: "Rabat / Salé",
              university: "UIR Shuttle Accessible",
              price: "3,800",
              image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800",
              rating: "4.8"
            },
            {
              id: 3,
              title: "Luxury Shared Living Space",
              location: "Benguerir",
              university: "Walking distance to UM6P",
              price: "2,900",
              image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=800",
              rating: "5.0"
            }
          ].map((item) => (
            <div key={item.id} className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer">
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Badges Layout */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-sm text-slate-900 text-xs font-bold shadow-sm">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Verified
                  </span>
                  <button className="p-2 rounded-full bg-white/80 backdrop-blur-sm text-slate-700 hover:text-rose-500 hover:bg-white transition-all pointer-events-auto shadow-sm">
                    <Heart className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Content Box */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500 gap-2 mb-2">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" /> {item.location}
                  </span>
                  <span className="flex items-center gap-0.5 text-slate-800 bg-slate-100 px-2 py-0.5 rounded">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {item.rating}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-1 text-lg">
                  {item.title}
                </h3>

                {/* University Anchor Tag */}
                <span className="inline-flex items-center gap-1 text-xs text-emerald-700 font-medium bg-emerald-50 px-2.5 py-1 rounded-lg w-fit mt-3">
                  <GraduationCap className="w-3.5 h-3.5" /> {item.university}
                </span>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-end justify-between">
                  <div>
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Monthly Rent</span>
                    <span className="text-xl font-extrabold text-slate-900">{item.price} <span className="text-sm font-medium text-slate-500">DH</span></span>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                    View Details &rarr;
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section id="how-it-works" className="py-24 bg-slate-100/70 border-y border-slate-200/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-bold tracking-widest text-emerald-600 uppercase">Seamless Process</span>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1 mb-16">Your Housing Journey in 3 Steps</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {[
              {
                step: "01",
                icon: Search,
                title: "Search Housing",
                desc: "Filter through verified modern properties optimized with reliable high-speed Wi-Fi and safe proximity to your exact Moroccan campus."
              },
              {
                step: "02",
                icon: MessageSquare,
                title: "Contact Verified Host",
                desc: "Securely text pre-vetted local hosts directly through our built-in internal platform to request visits or coordinate rental timelines."
              },
              {
                step: "03",
                icon: Key,
                title: "Book & Move In",
                desc: "Finalize your structural student leasing agreements digitally under local regulations, pick up your keys, and thrive on day one."
              }
            ].map((card, idx) => (
              <div key={idx} className="relative bg-white p-8 rounded-2xl border border-slate-200/50 shadow-sm flex flex-col items-center text-center group hover:-translate-y-1 transition-transform">
                <span className="absolute top-4 right-6 text-4xl font-black text-slate-100 group-hover:text-emerald-50 select-none transition-colors">
                  {card.step}
                </span>
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6">
                  <card.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{card.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed max-w-xs">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TRUST / STATS SECTION */}
      <section id="trust" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl text-white overflow-hidden shadow-xl relative">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/40 to-transparent pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center p-8 sm:p-12 lg:p-16">
            <div>
              <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase">Built for Peace of Mind</span>
              <h2 className="text-3xl font-extrabold tracking-tight mt-2 mb-6">The safest real estate platform for students in Morocco</h2>
              <p className="text-slate-400 font-light leading-relaxed mb-8">
                We remove the traditional risks of finding rent remotely. Our field managers physically confirm landlords, pictures, and utility working status so you can focus entirely on your academic achievements.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm">100% Anti-Scam Protection</h4>
                    <p className="text-xs text-slate-400">Guaranteed listings verified in person.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Headphones className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm">24/7 Premium Support</h4>
                    <p className="text-xs text-slate-400">Localized help always available via WhatsApp.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stat Counters Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6 bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10">
              {[
                { number: "500+", label: "Active Student Placements", icon: Users },
                { number: "100%", label: "Verified Moroccan Hosts", icon: ShieldCheck },
                { number: "< 24h", label: "Average Support Response Time", icon: Headphones }
              ].map((stat, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-2xl font-black tracking-tight">{stat.number}</div>
                    <div className="text-xs text-slate-400 font-medium">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. FOOTER */}
      <footer className="bg-white border-t border-slate-200 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand block */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold text-base">M</div>
              <span className="text-lg font-bold tracking-tight text-slate-900">maskan<span className="text-emerald-600 font-medium">student</span></span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Premium curated housing solutions making quality off-campus student spaces accessible throughout major university hubs in Morocco.
            </p>
          </div>

          {/* Quick Hub Cities */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">Top Hubs</h4>
            <ul className="space-y-2.5 text-sm text-slate-500 font-medium">
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Casablanca Housing</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Rabat Studios</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Benguerir Student Living</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Marrakesh Apartments</a></li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">Platform</h4>
            <ul className="space-y-2.5 text-sm text-slate-500 font-medium">
              <li><a href="#" className="hover:text-emerald-600 transition-colors">List a Property</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Verification Process</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Safety Rules</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">Contact Info</h4>
            <ul className="space-y-2.5 text-sm text-slate-500 font-medium">
              <li className="text-slate-700 font-semibold">support@maskanstudent.ma</li>
              <li>+212 (0) 522 00 00 00</li>
              <li className="text-xs text-slate-400">Anfa Place, Boulevard de la Corniche, Casablanca, Morocco</li>
            </ul>
          </div>
        </div>

        {/* Legal Strip */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-400">
          <div>&copy; {new Date().getFullYear()} Maskan Student. All rights reserved. Made for Moroccan students.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-600">Terms of Service</a>
            <a href="#" className="hover:text-slate-600">Privacy Policy</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
