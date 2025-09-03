import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Award, Users, Target, Lightbulb, CheckCircle } from 'lucide-react';

const AboutPage = () => {
  const { t } = useTranslation();

  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We pursue excellence in every project, exceeding industry standards'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working closely with clients to bring their visions to life'
    },
    {
      icon: Target,
      title: 'Innovation',
      description: 'Embracing new technologies and methods for better results'
    },
    {
      icon: Lightbulb,
      title: 'Sustainability',
      description: 'Building with respect for Bali\'s environment and culture'
    }
  ];

  const milestones = [
    { year: '2018', event: 'BIMx founded by Mikhail Barinov' },
    { year: '2019', event: 'First major villa project completed' },
    { year: '2020', event: 'Concrete production facility established' },
    { year: '2021', event: 'Surabaya glass factory partnership' },
    { year: '2022', event: '50+ projects completed' },
    { year: '2023', event: 'Expanded to commercial construction' }
  ];

  const team = [
    {
      name: 'Mikhail Barinov',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
      bio: '15+ years in construction industry'
    },
    {
      name: 'Sarah Chen',
      role: 'Chief Architect',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
      bio: 'Award-winning architect with tropical expertise'
    },
    {
      name: 'Ahmad Wijaya',
      role: 'Head of Engineering',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      bio: 'Structural engineer with 20+ years experience'
    },
    {
      name: 'Elena Petrova',
      role: 'Quality Control Director',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
      bio: 'European standards compliance expert'
    }
  ];

  return (
    <div className="pt-20">
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920")',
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
            {t('about.title')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            Building the Future of Bali with European Excellence
          </motion.p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                {t('about.description')}
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center"
                  >
                    <div className="w-16 h-16 bg-blue-600/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon size={32} className="text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{value.description}</p>
                  </motion.div>
                );
              })}
            </div>

            <div className="mb-20">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-12 text-center">Our Journey</h2>
              <div className="relative">
                <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-blue-600/20" />
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-center mb-8 ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    <div className={`w-full md:w-1/2 ${
                      index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'
                    }`}>
                      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg">
                        <span className="text-blue-600 dark:text-blue-400 font-bold">{milestone.year}</span>
                        <p className="text-gray-600 dark:text-gray-300 mt-1">{milestone.event}</p>
                      </div>
                    </div>
                    <div className="w-4 h-4 bg-blue-600 rounded-full absolute left-1/2 transform -translate-x-1/2" />
                    <div className="hidden md:block md:w-1/2" />
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-12 text-center">Leadership Team</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {team.map((member, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center"
                  >
                    <img 
                      src={member.image}
                      alt={member.name}
                      className="w-32 h-32 rounded-full mx-auto mb-4 object-cover shadow-lg"
                    />
                    <h3 className="text-lg font-semibold">{member.name}</h3>
                    <p className="text-blue-600 dark:text-blue-400 text-sm mb-2">{member.role}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{member.bio}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-20 bg-gray-800 text-white p-12 rounded-2xl text-center">
              <h2 className="text-3xl font-bold mb-8">Why Choose BIMx?</h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div>
                  <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">100+</div>
                  <p>Projects Completed</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">50+</div>
                  <p>Expert Team Members</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">100%</div>
                  <p>Client Satisfaction</p>
                </div>
              </div>
              <ul className="mt-8 space-y-2 max-w-2xl mx-auto text-left">
                <li className="flex items-start space-x-2">
                  <CheckCircle size={20} className="text-blue-600 dark:text-blue-400 mt-0.5" />
                  <span>European quality standards in tropical construction</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle size={20} className="text-blue-600 dark:text-blue-400 mt-0.5" />
                  <span>In-house production facilities for quality control</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle size={20} className="text-blue-600 dark:text-blue-400 mt-0.5" />
                  <span>Complete construction cycle management</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle size={20} className="text-blue-600 dark:text-blue-400 mt-0.5" />
                  <span>Transparent pricing and project timelines</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;