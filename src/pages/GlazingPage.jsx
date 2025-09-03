import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Zap, Award, Settings, CheckCircle } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const GlazingPage = () => {
  const { t } = useTranslation();

  const advantages = [
    {
      icon: Zap,
      title: t('glazing.advantages.energy.title'),
      description: t('glazing.advantages.energy.description')
    },
    {
      icon: Award,
      title: t('glazing.advantages.quality.title'),
      description: t('glazing.advantages.quality.description')
    },
    {
      icon: Settings,
      title: t('glazing.advantages.variety.title'),
      description: t('glazing.advantages.variety.description')
    }
  ];

  const products = [
    {
      title: 'Double Glazing',
      specs: ['24mm thickness', 'U-value: 1.4 W/m²K', 'Sound reduction: 32dB'],
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'
    },
    {
      title: 'Triple Glazing',
      specs: ['36mm thickness', 'U-value: 0.8 W/m²K', 'Sound reduction: 42dB'],
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800'
    },
    {
      title: 'Smart Glass',
      specs: ['Electrochromic technology', 'UV protection 99%', 'Energy saving up to 40%'],
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800'
    }
  ];

  return (
    <div className="pt-20">
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1545083036-b175dd155a1d?w=1920")',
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
            {t('glazing.hero.title')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl"
          >
            {t('glazing.hero.subtitle')}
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
              {t('glazing.factory')}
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
                    className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center"
                  >
                    <div className="w-14 h-14 bg-blue-600/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon size={28} className="text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300">{item.description}</p>
                  </motion.div>
                );
              })}
            </div>

            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-8 text-center">Our Products</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {products.map((product, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
                  >
                    <img 
                      src={product.image} 
                      alt={product.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-4">{product.title}</h3>
                      <ul className="space-y-2">
                        {product.specs.map((spec, i) => (
                          <li key={i} className="flex items-start space-x-2">
                            <CheckCircle size={16} className="text-blue-600 dark:text-blue-400 mt-0.5" />
                            <span className="text-sm text-gray-600 dark:text-gray-300">{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-blue-600 text-white p-8 rounded-2xl mb-16">
              <h2 className="text-3xl font-bold mb-6">Factory in Surabaya</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Production Capabilities</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start space-x-2">
                      <CheckCircle size={20} className="mt-0.5" />
                      <span>10,000 m² production facility</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle size={20} className="mt-0.5" />
                      <span>Automated cutting and assembly lines</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle size={20} className="mt-0.5" />
                      <span>Monthly capacity: 5,000 units</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle size={20} className="mt-0.5" />
                      <span>Custom sizes and configurations</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4">Quality Standards</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start space-x-2">
                      <CheckCircle size={20} className="mt-0.5" />
                      <span>CE certification</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle size={20} className="mt-0.5" />
                      <span>ISO 9001:2015 certified</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle size={20} className="mt-0.5" />
                      <span>European EN standards compliance</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle size={20} className="mt-0.5" />
                      <span>10-year warranty</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-16">
              <img 
                src="https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=800"
                alt="Factory production"
                className="w-full h-64 object-cover rounded-lg shadow-lg"
              />
              <img 
                src="https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800"
                alt="Glass manufacturing"
                className="w-full h-64 object-cover rounded-lg shadow-lg"
              />
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6 text-center">
                {t('glazing.cta')}
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GlazingPage;