import React from 'react';
import { Link } from 'react-router-dom';
import { FaCarSide, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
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
                href="tel:+916261828036"
                aria-label="Call SafarSetu Nimad Helpdesk"
                className="w-10 h-10 rounded-xl bg-dark/5 border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all"
              >
                <FaPhoneAlt />
              </a>
              <a
                href="https://wa.me/916261828036?text=Namaste%20SafarSetu%20Nimad!"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp SafarSetu Nimad"
                className="w-10 h-10 rounded-xl bg-dark/5 border border-border flex items-center justify-center text-muted hover:text-[#25D366] hover:border-[#25D366] transition-all"
              >
                <FaWhatsapp />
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
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-primary">{t('footer.newsletter')}</h4>
            <p className="text-muted text-sm mb-6">{t('footer.newsletter_desc')}</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder={t('footer.email_placeholder')}
                className="bg-dark/5 border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary w-full text-dark placeholder:text-muted/50"
              />
              <button className="bg-primary text-dark font-bold px-6 py-3 rounded-xl hover:scale-105 transition-all text-sm uppercase tracking-widest">
                {t('footer.join_btn')}
              </button>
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
