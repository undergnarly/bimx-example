import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { CheckCircle, Shield, Clock, Award } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const PilesPage = () => {
  const { t } = useTranslation();

  const advantages = [
    {
      icon: CheckCircle,
      title: t('piles.advantages.strength.title'),
      description: t('piles.advantages.strength.description')
    },
    {
      icon: Shield,
      title: t('piles.advantages.durability.title'),
      description: t('piles.advantages.durability.description')
    },
    {
      icon: Clock,
      title: t('piles.advantages.guarantee.title'),
      description: t('piles.advantages.guarantee.description')
    }
  ];

  const images = [
    'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800',
    'https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=800',
    'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800',
    'https://images.unsplash.com/photo-1587582423116-ec07293f0395?w=800'
  ];

  return (
    <div className="pt-20">
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920")',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <div className="container mx-auto px-4 z-10 text-white text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            {t('piles.hero.title')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl"
          >
            {t('piles.hero.subtitle')}
          </motion.p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-12 text-center"
            >
              {t('piles.description')}
            </motion.p>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {advantages.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg"
                  >
                    <div className="w-14 h-14 bg-blue-600/10 rounded-full flex items-center justify-center mb-4">
                      <Icon size={28} className="text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300">{item.description}</p>
                  </motion.div>
                );
              })}
            </div>

            <div className="bg-gray-800 text-white p-8 rounded-2xl mb-16">
              <h2 className="text-3xl font-bold mb-6">Production Technology</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-3">Reinforced Concrete B400+</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start space-x-2">
                      <CheckCircle size={20} className="text-blue-600 dark:text-blue-400 mt-0.5" />
                      <span>High-strength steel reinforcement</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle size={20} className="text-blue-600 dark:text-blue-400 mt-0.5" />
                      <span>Specialized concrete mix for tropical climate</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle size={20} className="text-blue-600 dark:text-blue-400 mt-0.5" />
                      <span>Vibration compaction technology</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">Quality Control</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start space-x-2">
                      <CheckCircle size={20} className="text-blue-600 dark:text-blue-400 mt-0.5" />
                      <span>Laboratory testing of each batch</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle size={20} className="text-blue-600 dark:text-blue-400 mt-0.5" />
                      <span>Load testing up to 150 tons</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle size={20} className="text-blue-600 dark:text-blue-400 mt-0.5" />
                      <span>European quality standards</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-8 text-center">Production Gallery</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {images.map((image, index) => (
                  <motion.img
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    src={image}
                    alt={`Pile production ${index + 1}`}
                    className="w-full h-64 object-cover rounded-lg shadow-lg"
                  />
                ))}
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6 text-center">
                {t('piles.cta')}
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PilesPage;