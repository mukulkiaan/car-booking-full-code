import React from 'react';
import { Link } from 'react-router-dom';
import { FaCarSide, FaInstagram, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-background pt-20 pb-10 border-t border-border px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <FaCarSide className="text-dark text-sm" />
              </div>
              <span className="text-lg font-bold tracking-tighter uppercase text-dark">
                Safar<span className="text-primary">Setu</span>
              </span>
            </div>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              {t('footer.desc')}
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/safarsetunimad/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow SafarSetu Nimad on Instagram"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-tr from-[#f09433]/15 via-[#dc2743]/15 to-[#bc1888]/15 border border-[#dc2743]/30 text-[#dc2743] hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white transition-all text-xs font-black tracking-wide shadow-sm"
              >
                <FaInstagram className="text-lg shrink-0" />
                <span>@safarsetunimad</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-primary">{t('footer.quick_links')}</h4>
            <ul className="space-y-4 text-sm text-muted">
              <li><Link to="/" className="hover:text-dark transition-colors">{t('nav.home')}</Link></li>
              <li><Link to="/about" className="hover:text-dark transition-colors">{t('nav.about')}</Link></li>
              <li><Link to="/contact" className="hover:text-dark transition-colors">{t('nav.contact')}</Link></li>
              <li><Link to="/book" className="hover:text-dark transition-colors">Book a Ride</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-primary">Nimad Service Areas</h4>
            <ul className="space-y-4 text-sm text-muted">
              <li><Link to="/car-booking-nimad" className="hover:text-dark transition-colors">Car Booking in Nimad</Link></li>
              <li><Link to="/car-rental-barwani" className="hover:text-dark transition-colors">Car Rental in Barwani</Link></li>
              <li><Link to="/taxi-booking-khargone" className="hover:text-dark transition-colors">Taxi Booking in Khargone</Link></li>
              <li><Link to="/car-booking-sendhwa" className="hover:text-dark transition-colors">Car Booking in Sendhwa</Link></li>
              <li><Link to="/car-booking-manawar" className="hover:text-dark transition-colors">Car Booking in Manawar</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-primary">Connect With Us</h4>
            <p className="text-muted text-sm mb-4">
              Follow our official Instagram or reach out directly for bookings in Nimad.
            </p>
            <div className="space-y-3">
              <a
                href="https://www.instagram.com/safarsetunimad/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] text-white font-black text-xs uppercase tracking-wider shadow-md hover:opacity-95 transition-all"
              >
                <FaInstagram className="text-base shrink-0" />
                <span>Instagram • safarsetunimad</span>
              </a>
              <div className="flex gap-2">
                <a
                  href="tel:+916261828036"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-dark/5 border border-border text-dark text-xs font-bold hover:border-primary transition-all"
                >
                  <FaPhoneAlt className="text-primary text-[11px]" /> 6261828036
                </a>
                <a
                  href="https://wa.me/916261828036?text=Namaste%20SafarSetu%20Nimad!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 text-[#1c9e4d] text-xs font-bold hover:bg-[#25D366] hover:text-white transition-all"
                >
                  <FaWhatsapp className="text-sm" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <p className="text-muted text-xs font-bold uppercase tracking-widest">
            {t('footer.copyright')}
          </p>
          <p className="text-muted text-xs font-bold uppercase tracking-widest">
            {t('footer.made_with')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
