import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 dark:bg-gray-950 text-white dark:text-gray-100">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white dark:text-gray-100 font-bold text-xl">B</span>
              </div>
              <span className="text-2xl font-bold">BIMx</span>
            </div>
            <p className="text-gray-400 dark:text-gray-300 text-sm">
              {t('hero.subtitle')}
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t('nav.services')}</h3>
            <ul className="space-y-2 text-gray-400 dark:text-gray-300">
              <li>
                <Link to="/piles" className="hover:text-white dark:hover:text-gray-100 dark:text-gray-100 transition-colors">
                  {t('nav.piles')}
                </Link>
              </li>
              <li>
                <Link to="/glazing" className="hover:text-white dark:hover:text-gray-100 dark:text-gray-100 transition-colors">
                  {t('nav.glazing')}
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white dark:hover:text-gray-100 dark:text-gray-100 transition-colors">
                  {t('nav.projects')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t('nav.about')}</h3>
            <ul className="space-y-2 text-gray-400 dark:text-gray-300">
              <li>
                <Link to="/about" className="hover:text-white dark:hover:text-gray-100 dark:text-gray-100 transition-colors">
                  {t('about.title')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white dark:hover:text-gray-100 dark:text-gray-100 transition-colors">
                  {t('nav.contacts')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t('contact.title')}</h3>
            <ul className="space-y-2 text-gray-400 dark:text-gray-300">
              <li className="flex items-center space-x-2">
                <MapPin size={16} />
                <span>{t('contact.info.address')}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={16} />
                <a href="tel:+62123456789" className="hover:text-white dark:hover:text-gray-100 dark:text-gray-100 transition-colors">
                  +62 123 456 789
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={16} />
                <a href="mailto:info@bimx.com" className="hover:text-white dark:hover:text-gray-100 dark:text-gray-100 transition-colors">
                  info@bimx.com
                </a>
              </li>
            </ul>
            <div className="flex space-x-3 mt-4">
              <a href="#" className="hover:text-blue-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-blue-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-blue-600 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 dark:border-gray-700 mt-8 pt-8 text-center text-gray-400 dark:text-gray-300 text-sm">
          <p>© {currentYear} BIMx. {t('footer.rights')}</p>
          <div className="mt-2 space-x-4">
            <Link to="/privacy" className="hover:text-white dark:hover:text-gray-100 dark:text-gray-100 transition-colors">
              {t('footer.privacy')}
            </Link>
            <Link to="/terms" className="hover:text-white dark:hover:text-gray-100 dark:text-gray-100 transition-colors">
              {t('footer.terms')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;