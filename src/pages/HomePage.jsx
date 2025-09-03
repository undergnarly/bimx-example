import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Building, Factory, Microscope, Award, Users } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const HomePage = () => {
  const { t } = useTranslation();

  const advantages = [
    { icon: Building, key: 'concrete' },
    { icon: Factory, key: 'glazing' },
    { icon: Microscope, key: 'geodesy' },
    { icon: Award, key: 'standards' },
    { icon: Users, key: 'engineering' }
  ];

  const services = [
    { path: '/', key: 'turnkey' },
    { path: '/piles', key: 'piles' },
    { path: '/glazing', key: 'glazing' },
    { path: '/', key: 'geodesy' },
    { path: '/', key: 'design' }
  ];

  const projects = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
      title: 'Modern Villa Seminyak',
      year: '2023',
      location: 'Seminyak, Bali'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      title: 'Luxury Resort Ubud',
      year: '2023',
      location: 'Ubud, Bali'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
      title: 'Beach House Canggu',
      year: '2022',
      location: 'Canggu, Bali'
    }
  ];

  return (
    <div className="pt-20">
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920")',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="container mx-auto px-4 z-10 text-white text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            {t('hero.title')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto"
          >
            {t('hero.subtitle')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link 
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
            >
              {t('hero.cta')}
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-6">{t('about.title')}</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              {t('about.description')}
            </p>
            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400" 
                  alt="Founder"
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold mb-2">Mikhail Barinov</h3>
                <p className="text-gray-600 dark:text-gray-300">{t('about.founder')}</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400" 
                  alt="Team"
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold mb-2">50+ Professionals</h3>
                <p className="text-gray-600 dark:text-gray-300">{t('about.team')}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-800 dark:text-gray-100 text-center mb-12">
            {t('advantages.title')}
          </h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
            {advantages.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 bg-blue-600/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon size={40} className="text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="font-semibold mb-2">
                    {t(`advantages.items.${item.key}.title`)}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {t(`advantages.items.${item.key}.description`)}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-800 dark:text-gray-100 text-center mb-12">
            {t('services.title')}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={service.key}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <h3 className="text-xl font-semibold mb-3">
                  {t(`services.${service.key}.title`)}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {t(`services.${service.key}.description`)}
                </p>
                <Link 
                  to={service.path}
                  className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 font-medium"
                >
                  {t('projects.viewDetails')}
                  <ArrowRight size={16} className="ml-1" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-800 dark:text-gray-100 text-center mb-12">
            {t('projects.title')}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-xl mb-4">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {t('projects.location')}: {project.location}
                </p>
                <p className="text-gray-600 dark:text-gray-300">
                  {t('projects.year')}: {project.year}
                </p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link 
              to="/projects"
              className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              {t('projects.viewDetails')}
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-bimx-dark text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">{t('technologies.title')}</h2>
            <p className="text-xl text-gray-400">{t('technologies.subtitle')}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center">
                <Building size={32} />
              </div>
              <h3 className="text-2xl font-semibold">
                {t('technologies.concrete.title')}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {t('technologies.concrete.description')}
              </p>
              <ul className="space-y-2">
                {[1, 2, 3].map(i => (
                  <li key={i} className="flex items-center space-x-2">
                    <CheckCircle size={20} className="text-blue-600 dark:text-blue-400" />
                    <span className="text-gray-300">High-strength concrete B400+</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center">
                <Factory size={32} />
              </div>
              <h3 className="text-2xl font-semibold">
                {t('technologies.glazing.title')}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {t('technologies.glazing.description')}
              </p>
              <ul className="space-y-2">
                {[1, 2, 3].map(i => (
                  <li key={i} className="flex items-center space-x-2">
                    <CheckCircle size={20} className="text-blue-600 dark:text-blue-400" />
                    <span className="text-gray-300">CE certified production</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-800 dark:text-gray-100 text-center mb-12">
            {t('contact.title')}
          </h2>
          <div className="max-w-4xl mx-auto">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;