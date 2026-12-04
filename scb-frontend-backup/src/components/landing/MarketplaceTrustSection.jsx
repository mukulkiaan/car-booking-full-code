import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHandshake, FaMapMarkerAlt, FaCarSide, FaWhatsapp, FaArrowRight } from 'react-icons/fa';

const SERVICE_AREAS = [
  {
    name: 'Barwani',
    phrase: 'Car Rental in Barwani',
    desc: 'Local & outstation cars for Barwani, Rajpur, Anjad, Bawangaja & Indore drops.',
    path: '/car-rental-barwani',
  },
  {
    name: 'Khargone',
    phrase: 'Taxi Booking in Khargone',
    desc: 'Family, wedding & temple tour cars for Khargone, Maheshwar & Omkareshwar.',
    path: '/taxi-booking-khargone',
  },
  {
    name: 'Sendhwa',
    phrase: 'Car Booking in Sendhwa',
    desc: 'Highway-ready vehicles for Sendhwa, Niwali, Pansemal & intercity travel.',
    path: '/car-booking-sendhwa',
  },
  {
    name: 'Manawar',
    phrase: 'Car Booking in Manawar',
    desc: 'Cars for Manawar, Mandu, Dhar, family functions & outstation trips.',
    path: '/car-booking-manawar',
  },
];

const TRIP_USE_CASES = [
  { title: 'Family Trip Car Booking', desc: 'Comfortable Hatchbacks, Sedans & SUVs for safe family travel.' },
  { title: 'Wedding Car Booking in Nimad', desc: 'Clean vehicles for wedding guests, baraat & family events.' },
  { title: 'Religious Trips', desc: 'Convenient tours to Omkareshwar, Maheshwar, Bawangaja & Ujjain.' },
  { title: 'Outstation Car Booking', desc: 'Direct drops and round trips from Nimad to Indore, Bhopal & nearby cities.' },
];

export default function MarketplaceTrustSection() {
  return (
    <section className="py-16 md:py-24 bg-background relative px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-14">
        {/* How the Marketplace Works */}
        <div className="glass-card p-6 sm:p-10 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-primary font-bold uppercase tracking-[0.25em] text-xs flex items-center gap-2">
                <FaHandshake /> Transparent Local Marketplace
              </span>
              <h2 className="text-2xl sm:text-4xl font-black mt-3 tracking-tighter uppercase italic text-dark">
                Connecting Nimad Travelers with Independent Car Owners
              </h2>
              <p className="text-muted text-sm sm:text-base leading-relaxed mt-4">
                SafarSetu Nimad is a car booking marketplace built for the Nimad region of Madhya Pradesh. We connect customers directly with independent local car owners and drivers so you can enquire, confirm your vehicle, and travel with clarity.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/car-booking-nimad"
                  className="btn-primary px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest inline-flex items-center gap-2"
                >
                  Explore Nimad Car Booking <FaArrowRight />
                </Link>
                <a
                  href="https://wa.me/916261828036?text=Namaste%20SafarSetu%20Nimad!%20Mujhe%20gaadi%20booking%20ki%20jankari%20chahiye."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 text-[#1c9e4d] text-xs font-black uppercase tracking-widest inline-flex items-center gap-2 hover:bg-[#25D366] hover:text-white transition-all"
                >
                  <FaWhatsapp className="text-base" /> Enquire on WhatsApp
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {TRIP_USE_CASES.map((item, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-dark/5 border border-border">
                  <FaCarSide className="text-primary text-lg mb-2" />
                  <h3 className="font-bold text-sm text-dark mb-1">{item.title}</h3>
                  <p className="text-xs text-muted leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Verified Nimad Service Areas */}
        <div>
          <div className="text-center mb-10">
            <span className="text-primary font-bold uppercase tracking-[0.25em] text-xs">
              Verified Service Areas
            </span>
            <h2 className="text-2xl sm:text-4xl font-black mt-2 tracking-tighter uppercase italic text-dark">
              Car Booking Across Nimad, MP
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICE_AREAS.map((area, idx) => (
              <motion.div
                key={area.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06 }}
                viewport={{ once: true }}
                className="glass-card p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-widest mb-2">
                    <FaMapMarkerAlt /> {area.name}
                  </div>
                  <h3 className="text-lg font-black text-dark mb-2">{area.phrase}</h3>
                  <p className="text-xs text-muted leading-relaxed mb-5">{area.desc}</p>
                </div>
                <Link
                  to={area.path}
                  className="text-xs font-black uppercase tracking-wider text-primary hover:text-dark inline-flex items-center gap-1.5 transition-colors"
                >
                  View {area.name} Details <FaArrowRight size={10} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
