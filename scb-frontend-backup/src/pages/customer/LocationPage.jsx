import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp, FaCarSide,
  FaUsers, FaHeart, FaPrayingHands, FaRoute, FaArrowRight, FaHandshake
} from 'react-icons/fa';
import SEO from '../../components/SEO';

const LOCATION_DATA = {
  nimad: {
    slug: '/car-booking-nimad',
    city: 'Nimad Region',
    seoTitle: 'Car Booking in Nimad | Gaadi Bhade Par in Barwani, Khargone, Sendhwa & Manawar - SafarSetu',
    seoDesc: 'Book local and outstation cars across the Nimad region, MP. SafarSetu Nimad connects customers with independent car owners and drivers for family trips, weddings & religious tours.',
    h1: 'Car Booking in Nimad — Gaadi Bhade Par',
    intro: 'SafarSetu Nimad is a local car booking marketplace connecting families, pilgrims, and travelers across the Nimad region of Madhya Pradesh with independent car owners and drivers.',
    highlights: [
      'Direct connection with local car owners across Barwani, Khargone, Sendhwa & Manawar',
      'Vehicles for family trips, weddings, hospital visits, and religious yatras',
      'Simple phone or WhatsApp enquiry with clear route-based fare discussion',
      'Local village-to-city pickup and outstation travel across Madhya Pradesh',
    ],
    routes: [
      'Barwani to Indore / Ujjain / Omkareshwar',
      'Khargone to Indore / Maheshwar / Khandwa',
      'Sendhwa to Indore / Barwani / Dhule',
      'Manawar to Dhar / Indore / Mandu',
    ],
  },
  barwani: {
    slug: '/car-rental-barwani',
    city: 'Barwani',
    seoTitle: 'Car Rental in Barwani | Family, Wedding & Outstation Car Booking - SafarSetu Nimad',
    seoDesc: 'Looking for car rental in Barwani, MP? Connect with independent car owners and drivers for family trips, Bawangaja visits, weddings, and Barwani to Indore outstation rides.',
    h1: 'Car Rental in Barwani, Madhya Pradesh',
    intro: 'Book verified local cars in Barwani through SafarSetu Nimad. Whether you need a vehicle for a family function, wedding baraat, Bawangaja darshan, or an outstation trip to Indore or Ujjain, enquire directly with local drivers.',
    highlights: [
      'Pickup across Barwani town, Rajpur, Anjad, Thikri, and nearby villages',
      'Hatchbacks, Sedans, SUVs, and Vans available through independent owners',
      'Ideal for Barwani to Indore airport/railway station drops and hospital visits',
      'Direct WhatsApp & call support for quick vehicle confirmation',
    ],
    routes: [
      'Barwani to Indore (Airport / Railway Station)',
      'Barwani to Bawangaja & Rajpur',
      'Barwani to Omkareshwar & Maheshwar',
      'Barwani to Sendhwa & Khargone',
    ],
  },
  khargone: {
    slug: '/taxi-booking-khargone',
    city: 'Khargone',
    seoTitle: 'Taxi Booking in Khargone | Car on Rent for Family & Outstation Trips - SafarSetu Nimad',
    seoDesc: 'Easy taxi booking in Khargone, MP. SafarSetu Nimad connects you with independent car owners for Maheshwar, Omkareshwar, Indore, weddings & family travel.',
    h1: 'Taxi Booking in Khargone, Madhya Pradesh',
    intro: 'Find reliable local and outstation cars in Khargone with SafarSetu Nimad. Connect directly with independent car owners and experienced drivers for family outings, temple visits, and intercity travel.',
    highlights: [
      'Available across Khargone city, Kasrawad, Bhikangaon, and Sanawad',
      'Comfortable SUVs and Sedans for Maheshwar, Omkareshwar, and Mandleshwar tours',
      'Wedding and family function car booking with flexible scheduling',
      'Transparent fare discussion before trip confirmation',
    ],
    routes: [
      'Khargone to Indore & Ujjain',
      'Khargone to Maheshwar & Omkareshwar',
      'Khargone to Khandwa & Sanawad',
      'Khargone to Barwani & Sendhwa',
    ],
  },
  sendhwa: {
    slug: '/car-booking-sendhwa',
    city: 'Sendhwa',
    seoTitle: 'Car Booking in Sendhwa | Outstation & Local Gaadi Bhade Par - SafarSetu Nimad',
    seoDesc: 'Book cars in Sendhwa, MP for family travel, weddings, religious trips & highway outstation journeys. Connect with independent car owners on SafarSetu Nimad.',
    h1: 'Car Booking in Sendhwa, Madhya Pradesh',
    intro: 'Need a car on rent in Sendhwa? SafarSetu Nimad helps travelers in Sendhwa and nearby areas connect with independent local car owners and drivers for safe highway, family, and wedding trips.',
    highlights: [
      'Quick enquiries for Sendhwa, Niwali, Pansemal, and Khetia routes',
      'Highway-ready Sedans, SUVs, and 7-seater vehicles for family travel',
      'Convenient booking for weddings, business travel, and temple trips',
      'Direct helpline and WhatsApp support for instant coordination',
    ],
    routes: [
      'Sendhwa to Indore & Dewas',
      'Sendhwa to Barwani & Khargone',
      'Sendhwa to Shirpur & Dhule',
      'Sendhwa to Ujjain & Omkareshwar',
    ],
  },
  manawar: {
    slug: '/car-booking-manawar',
    city: 'Manawar',
    seoTitle: 'Car Booking in Manawar | Local & Outstation Car Rental - SafarSetu Nimad',
    seoDesc: 'Car booking in Manawar, MP for family trips, weddings, Mandu & Maheshwar tours, and Indore travel. Connect with independent car owners via SafarSetu Nimad.',
    h1: 'Car Booking in Manawar, Madhya Pradesh',
    intro: 'SafarSetu Nimad makes car booking in Manawar simple and direct. Connect with independent car owners and local drivers for family trips, weddings, Mandu sightseeing, and Indore outstation journeys.',
    highlights: [
      'Service across Manawar, Gandhwani, Bakaner, and Dhamnod belt',
      'Family-friendly cars for Mandu, Maheshwar, and Omkareshwar trips',
      'Reliable wedding and event vehicle enquiries',
      'Direct phone and WhatsApp enquiry with no complicated steps',
    ],
    routes: [
      'Manawar to Indore & Dhar',
      'Manawar to Mandu & Maheshwar',
      'Manawar to Barwani & Khargone',
      'Manawar to Ujjain Mahakal Darshan',
    ],
  },
};

const ALL_LOCATIONS = [
  { key: 'nimad', label: 'Nimad Region', path: '/car-booking-nimad' },
  { key: 'barwani', label: 'Barwani', path: '/car-rental-barwani' },
  { key: 'khargone', label: 'Khargone', path: '/taxi-booking-khargone' },
  { key: 'sendhwa', label: 'Sendhwa', path: '/car-booking-sendhwa' },
  { key: 'manawar', label: 'Manawar', path: '/car-booking-manawar' },
];

export default function LocationPage({ locationKey = 'nimad', user, setIsAuthOpen }) {
  const navigate = useNavigate();
  const data = LOCATION_DATA[locationKey] || LOCATION_DATA.nimad;

  const handleBookClick = () => {
    if (user) {
      if (user.role === 'admin') navigate('/admin');
      else if (user.role === 'driver') navigate('/driver');
      else navigate('/book');
    } else {
      setIsAuthOpen?.(true);
    }
  };

  const whatsappUrl = `https://wa.me/916261828036?text=${encodeURIComponent(
    `Namaste SafarSetu Nimad! Mujhe ${data.city} me car booking ke liye enquiry karni hai.`
  )}`;

  return (
    <div className="pt-24 pb-28 md:pb-16 min-h-screen bg-background text-dark px-4 sm:px-6 overflow-x-hidden">
      <SEO title={data.seoTitle} description={data.seoDesc} path={data.slug} />

      <div className="max-w-5xl mx-auto space-y-10">
        {/* Hero Card */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 sm:p-10 md:p-12"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-black uppercase tracking-widest mb-4">
            <FaMapMarkerAlt /> {data.city} • Madhya Pradesh
          </span>
          <h1 className="text-3xl sm:text-5xl font-black italic tracking-tighter uppercase text-dark leading-tight mb-4">
            {data.h1}
          </h1>
          <p className="text-muted text-sm sm:text-base leading-relaxed max-w-3xl mb-8">
            {data.intro}
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleBookClick}
              className="btn-primary px-7 py-4 rounded-2xl text-xs sm:text-sm font-black uppercase tracking-widest flex items-center gap-2"
            >
              <FaCarSide /> Book Car Online <FaArrowRight />
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 rounded-2xl bg-[#25D366] text-white text-xs sm:text-sm font-black uppercase tracking-widest flex items-center gap-2 shadow-lg hover:opacity-95 transition-all"
            >
              <FaWhatsapp className="text-lg" /> WhatsApp Enquiry
            </a>
            <a
              href="tel:+916261828036"
              className="px-6 py-4 rounded-2xl bg-dark/5 border border-border text-dark text-xs sm:text-sm font-black uppercase tracking-widest flex items-center gap-2 hover:border-primary transition-all"
            >
              <FaPhoneAlt className="text-primary" /> 6261828036
            </a>
          </div>
        </motion.section>

        {/* Marketplace Highlights & Popular Routes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="glass-card p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-black uppercase italic tracking-tight text-dark mb-4 flex items-center gap-2">
              <FaHandshake className="text-primary" /> How Our Marketplace Helps You
            </h2>
            <ul className="space-y-3 text-sm text-muted">
              {data.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="glass-card p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-black uppercase italic tracking-tight text-dark mb-4 flex items-center gap-2">
              <FaRoute className="text-primary" /> Popular {data.city} Routes
            </h2>
            <ul className="space-y-3 text-sm text-dark font-semibold">
              {data.routes.map((route, idx) => (
                <li key={idx} className="p-3 rounded-xl bg-dark/5 border border-border">
                  {route}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Trip Categories */}
        <section className="glass-card p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-black uppercase italic tracking-tight text-dark mb-6">
            Available Trip Types in {data.city}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: <FaUsers />, title: 'Family Trip Car Booking', desc: 'Comfortable cars for family visits, functions, and weekend outings.' },
              { icon: <FaHeart />, title: 'Wedding Car Booking', desc: 'Clean vehicles for wedding guests, baraat, and family travel.' },
              { icon: <FaPrayingHands />, title: 'Religious Trips', desc: 'Omkareshwar, Maheshwar, Bawangaja, and Ujjain darshan journeys.' },
              { icon: <FaRoute />, title: 'Outstation Car Booking', desc: 'Direct intercity drops and round trips across Madhya Pradesh.' },
            ].map((item, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-dark/5 border border-border">
                <div className="text-primary text-2xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-sm text-dark mb-1">{item.title}</h3>
                <p className="text-xs text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact & Verified Service Areas */}
        <section className="glass-card p-6 sm:p-8">
          <h2 className="text-lg sm:text-xl font-black uppercase italic tracking-tight text-dark mb-3">
            Verified Nimad Service Areas
          </h2>
          <p className="text-xs sm:text-sm text-muted mb-5">
            Explore local car booking pages across our active Nimad service locations:
          </p>
          <div className="flex flex-wrap gap-2.5 mb-6">
            {ALL_LOCATIONS.map((loc) => (
              <Link
                key={loc.key}
                to={loc.path}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider border transition-all ${
                  loc.key === locationKey
                    ? 'bg-primary text-dark border-primary'
                    : 'bg-dark/5 text-dark border-border hover:border-primary'
                }`}
              >
                {loc.label}
              </Link>
            ))}
          </div>
          <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-muted">
            <span>Helpline: <a href="tel:+916261828036" className="text-dark underline">+91 6261828036</a> • Alternate: <a href="tel:+919755339783" className="text-dark underline">+91 9755339783</a></span>
            <Link to="/contact" className="text-primary font-black uppercase tracking-wider hover:underline">
              Contact Support →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
