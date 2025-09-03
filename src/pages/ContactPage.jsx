import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageSquare, Facebook, Instagram, Linkedin } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const ContactPage = () => {
  const { t } = useTranslation();

  const contactInfo = [
    {
      icon: Phone,
      title: t('contact.info.phone'),
      content: '+62 123 456 789',
      link: 'tel:+62123456789'
    },
    {
      icon: Mail,
      title: t('contact.info.email'),
      content: 'info@bimx.com',
      link: 'mailto:info@bimx.com'
    },
    {
      icon: MapPin,
      title: t('contact.info.address'),
      content: 'Jl. Sunset Road No. 123, Seminyak, Bali 80361',
      link: 'https://maps.google.com'
    },
    {
      icon: Clock,
      title: t('contact.info.hours'),
      content: t('contact.info.hoursValue'),
      link: null
    }
  ];

  return (
    <div className="pt-20">
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1920")',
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
            {t('contact.title')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl"
          >
            Let's Build Something Amazing Together
          </motion.p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-8">Get In Touch</h2>
                <ContactForm />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-8">Contact Information</h2>
                <div className="space-y-6 mb-8">
                  {contactInfo.map((info, index) => {
                    const Icon = info.icon;
                    return (
                      <div key={index} className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-bimx-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon size={24} className="text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-1">{info.title}</h3>
                          {info.link ? (
                            <a 
                              href={info.link}
                              className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:text-blue-400 transition-colors"
                            >
                              {info.content}
                            </a>
                          ) : (
                            <p className="text-gray-600 dark:text-gray-300">{info.content}</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-xl mb-8">
                  <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-4">Follow Us</h3>
                  <div className="flex space-x-4">
                    <a 
                      href="#"
                      className="w-10 h-10 bg-white dark:bg-gray-800 rounded-lg flex items-center justify-center shadow hover:shadow-lg hover:scale-110 transition-all"
                    >
                      <Facebook size={20} className="text-blue-600 dark:text-blue-400" />
                    </a>
                    <a 
                      href="#"
                      className="w-10 h-10 bg-white dark:bg-gray-800 rounded-lg flex items-center justify-center shadow hover:shadow-lg hover:scale-110 transition-all"
                    >
                      <Instagram size={20} className="text-blue-600 dark:text-blue-400" />
                    </a>
                    <a 
                      href="#"
                      className="w-10 h-10 bg-white dark:bg-gray-800 rounded-lg flex items-center justify-center shadow hover:shadow-lg hover:scale-110 transition-all"
                    >
                      <Linkedin size={20} className="text-blue-600 dark:text-blue-400" />
                    </a>
                  </div>
                </div>

                <div className="bg-bimx-blue text-white p-6 rounded-xl">
                  <div className="flex items-center space-x-3 mb-3">
                    <MessageSquare size={24} />
                    <h3 className="font-semibold text-lg">WhatsApp Direct</h3>
                  </div>
                  <p className="mb-4">Get instant response via WhatsApp</p>
                  <a 
                    href="https://wa.me/62123456789"
                    className="inline-flex items-center px-6 py-3 bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 rounded-lg font-semibold hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-16"
            >
              <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-8">Our Location</h2>
              <div className="bg-gray-200 rounded-xl overflow-hidden h-96">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126214.40570778028!2d115.09283089665622!3d-8.672503576031652!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd2409b0e5e80db%3A0xe27334e8ccb9374a!2sSeminyak%2C%20Kuta%2C%20Badung%20Regency%2C%20Bali%2C%20Indonesia!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>

            <div className="mt-16 grid md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-gray-50 dark:bg-gray-700 p-6 rounded-xl text-center"
              >
                <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-2">Head Office</h3>
                <p className="text-gray-600 dark:text-gray-300">Seminyak, Bali</p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">Main operations center</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-gray-50 dark:bg-gray-700 p-6 rounded-xl text-center"
              >
                <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-2">Production Facility</h3>
                <p className="text-gray-600 dark:text-gray-300">Denpasar, Bali</p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">Concrete production plant</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-gray-50 dark:bg-gray-700 p-6 rounded-xl text-center"
              >
                <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-2">Glass Factory</h3>
                <p className="text-gray-600 dark:text-gray-300">Surabaya, East Java</p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">Glazing production partner</p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;