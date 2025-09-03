import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, Home, Building2, ChevronRight } from 'lucide-react';

const ProjectsPage = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'Luxury Villa Seminyak',
      type: 'residential',
      location: 'Seminyak, Bali',
      year: '2023',
      area: '450 m²',
      description: 'Modern tropical villa with infinity pool and ocean views',
      images: [
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200'
      ]
    },
    {
      id: 2,
      title: 'Eco Resort Ubud',
      type: 'commercial',
      location: 'Ubud, Bali',
      year: '2023',
      area: '2,500 m²',
      description: 'Sustainable resort complex with 20 luxury villas',
      images: [
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200',
        'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1200'
      ]
    },
    {
      id: 3,
      title: 'Beach House Canggu',
      type: 'residential',
      location: 'Canggu, Bali',
      year: '2022',
      area: '320 m²',
      description: 'Contemporary beachfront property with private access',
      images: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200'
      ]
    },
    {
      id: 4,
      title: 'Boutique Hotel Sanur',
      type: 'commercial',
      location: 'Sanur, Bali',
      year: '2022',
      area: '1,800 m²',
      description: '30-room boutique hotel with spa and restaurant',
      images: [
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200',
        'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200'
      ]
    },
    {
      id: 5,
      title: 'Modern Villa Uluwatu',
      type: 'residential',
      location: 'Uluwatu, Bali',
      year: '2023',
      area: '550 m²',
      description: 'Cliffside villa with panoramic ocean views',
      images: [
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
        'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=1200'
      ]
    },
    {
      id: 6,
      title: 'Co-working Space Denpasar',
      type: 'commercial',
      location: 'Denpasar, Bali',
      year: '2023',
      area: '1,200 m²',
      description: 'Modern co-working facility with 100+ workstations',
      images: [
        'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200',
        'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200'
      ]
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.type === filter);

  return (
    <div className="pt-20">
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920")',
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
            className="text-4xl md:text-6xl font-bold"
          >
            {t('projects.title')}
          </motion.h1>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex justify-center mb-12">
            <div className="inline-flex rounded-lg bg-gray-100 dark:bg-gray-700 p-1">
              <button
                onClick={() => setFilter('all')}
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  filter === 'all' 
                    ? 'bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-sm' 
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:text-gray-100'
                }`}
              >
                {t('projects.filter.all')}
              </button>
              <button
                onClick={() => setFilter('residential')}
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  filter === 'residential' 
                    ? 'bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-sm' 
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:text-gray-100'
                }`}
              >
                {t('projects.filter.residential')}
              </button>
              <button
                onClick={() => setFilter('commercial')}
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  filter === 'commercial' 
                    ? 'bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-sm' 
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:text-gray-100'
                }`}
              >
                {t('projects.filter.commercial')}
              </button>
            </div>
          </div>

          <motion.div 
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="group cursor-pointer bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={project.images[0]} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        project.type === 'residential' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {project.type === 'residential' ? <Home size={14} className="inline mr-1" /> : <Building2 size={14} className="inline mr-1" />}
                        {project.type}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-blue-600 dark:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-3">{project.description}</p>
                    <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300">
                      <span className="flex items-center space-x-1">
                        <MapPin size={16} />
                        <span>{project.location}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Calendar size={16} />
                        <span>{project.year}</span>
                      </span>
                    </div>
                    <div className="mt-4 flex items-center text-blue-600 dark:text-blue-400 font-medium">
                      {t('projects.viewDetails')}
                      <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 z-40"
              onClick={() => setSelectedProject(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-4 md:inset-20 bg-white dark:bg-gray-800 rounded-2xl overflow-hidden z-50"
            >
              <div className="h-full overflow-y-auto">
                <div className="relative">
                  <img 
                    src={selectedProject.images[0]} 
                    alt={selectedProject.title}
                    className="w-full h-96 object-cover"
                  />
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
                  >
                    ×
                  </button>
                </div>
                <div className="p-8">
                  <h2 className="text-3xl font-bold mb-4">{selectedProject.title}</h2>
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">{selectedProject.description}</p>
                  <div className="grid md:grid-cols-3 gap-4 mb-6">
                    <div className="flex items-center space-x-2">
                      <MapPin className="text-blue-600 dark:text-blue-400" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{t('projects.location')}</p>
                        <p className="font-medium">{selectedProject.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="text-blue-600 dark:text-blue-400" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{t('projects.year')}</p>
                        <p className="font-medium">{selectedProject.year}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Home className="text-blue-600 dark:text-blue-400" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Area</p>
                        <p className="font-medium">{selectedProject.area}</p>
                      </div>
                    </div>
                  </div>
                  {selectedProject.images[1] && (
                    <img 
                      src={selectedProject.images[1]} 
                      alt={`${selectedProject.title} 2`}
                      className="w-full rounded-lg"
                    />
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectsPage;