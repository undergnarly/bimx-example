import React from 'react';
import { FileText, Download, Calendar, DollarSign, CheckCircle, Clock, Users, Globe } from 'lucide-react';

const TechnicalSpecificationPage = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <FileText className="w-16 h-16 text-blue-600 dark:text-blue-400" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            ТЕХНИЧЕСКОЕ ЗАДАНИЕ
          </h1>
          <h2 className="text-xl md:text-2xl text-blue-600 dark:text-blue-400 mb-6">
            Разработка корпоративного сайта BIMx
          </h2>
          
          {/* Key Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <DollarSign className="w-6 h-6 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">$1,100</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Стоимость проекта</div>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
              <Calendar className="w-6 h-6 text-green-600 dark:text-green-400 mx-auto mb-2" />
              <div className="text-lg font-bold text-green-600 dark:text-green-400">30 сент</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Дедлайн</div>
            </div>
            <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
              <Clock className="w-6 h-6 text-orange-600 dark:text-orange-400 mx-auto mb-2" />
              <div className="text-lg font-bold text-orange-600 dark:text-orange-400">17 дней</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Срок работ</div>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
              <Globe className="w-6 h-6 text-purple-600 dark:text-purple-400 mx-auto mb-2" />
              <div className="text-lg font-bold text-purple-600 dark:text-purple-400">3 языка</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">EN/ID/RU</div>
            </div>
          </div>

          {/* Download PDF Button */}
          <div className="mt-8">
            <a 
              href="/BIMx_Technical_Specification.pdf" 
              download
              className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
            >
              <Download className="w-5 h-5 mr-2" />
              Скачать PDF
            </a>
          </div>
        </div>

        {/* Company Info */}
        <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Заказчик</h3>
              <p className="text-gray-600 dark:text-gray-300">BIMx Construction Company</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Исполнитель</h3>
              <p className="text-gray-600 dark:text-gray-300">Web Development Team</p>
            </div>
          </div>
        </div>

        {/* Project Overview */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Общая информация о проекте</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">О компании</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                BIMx — инновационная строительная компания на острове Бали, специализирующаяся 
                на строительстве высококачественных объектов с применением европейских стандартов 
                качества и современных технологий.
              </p>

              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Целевая аудитория</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                  Частные клиенты, планирующие строительство на Бали
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                  Инвесторы в недвижимость
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                  Архитекторы и дизайнеры
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                  Корпоративные клиенты
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                  Международные партнеры
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Цели проекта</h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  Создание современного корпоративного сайта
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  Повышение узнаваемости бренда BIMx
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  Привлечение новых клиентов
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  Демонстрация портфолио и услуг
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  Генерация лидов через контактные формы
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Technical Platform */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Техническая платформа</h2>
          
          <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold text-blue-900 dark:text-blue-100 mb-4">
              Squarespace — Профессиональная платформа
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ul className="space-y-2">
                <li className="flex items-center text-blue-800 dark:text-blue-200">
                  <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                  Готовые адаптивные шаблоны
                </li>
                <li className="flex items-center text-blue-800 dark:text-blue-200">
                  <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                  Встроенная CMS
                </li>
                <li className="flex items-center text-blue-800 dark:text-blue-200">
                  <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                  SSL-сертификаты
                </li>
              </ul>
              <ul className="space-y-2">
                <li className="flex items-center text-blue-800 dark:text-blue-200">
                  <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                  Автообновления безопасности
                </li>
                <li className="flex items-center text-blue-800 dark:text-blue-200">
                  <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                  Хостинг и техподдержка 24/7
                </li>
                <li className="flex items-center text-blue-800 dark:text-blue-200">
                  <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                  SEO-оптимизация из коробки
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Site Structure */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Структура сайта</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">🏠 Главная страница</h4>
                <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                  <li>• Hero-секция с фоновым видео/фото</li>
                  <li>• О компании (краткий обзор)</li>
                  <li>• Ключевые преимущества (5 блоков)</li>
                  <li>• Обзор услуг</li>
                  <li>• Избранные проекты</li>
                  <li>• Технологии и инновации</li>
                  <li>• Контактная форма</li>
                  <li>• Отзывы клиентов</li>
                </ul>
              </div>

              <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">👥 О компании</h4>
                <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                  <li>• История компании</li>
                  <li>• Миссия и ценности</li>
                  <li>• Команда (фото и описания)</li>
                  <li>• Достижения и сертификаты</li>
                  <li>• Временная шкала развития</li>
                </ul>
              </div>

              <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">🔧 Услуги</h4>
                <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                  <li>• Сваи и фундаменты</li>
                  <li>• Стеклопакеты и остекление</li>
                  <li>• Проектирование</li>
                  <li>• Строительство под ключ</li>
                  <li>• Геодезические работы</li>
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">🏗️ Портфолио проектов</h4>
                <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                  <li>• Галерея завершенных проектов</li>
                  <li>• Фильтры по типу (жилые/коммерческие)</li>
                  <li>• Детальные страницы проектов</li>
                  <li>• Карта проектов на Бали</li>
                </ul>
              </div>

              <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">📞 Контакты</h4>
                <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                  <li>• Контактная информация</li>
                  <li>• Интерактивная карта</li>
                  <li>• Форма обратной связи</li>
                  <li>• Социальные сети</li>
                </ul>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">🌐 Многоязычность</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 text-sm rounded-full">🇺🇸 English</span>
                  <span className="px-3 py-1 bg-red-100 dark:bg-red-800 text-red-800 dark:text-red-200 text-sm rounded-full">🇮🇩 Indonesia</span>
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-800 text-green-800 dark:text-green-200 text-sm rounded-full">🇷🇺 Русский</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Work Stages */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Этапы работы</h2>
          
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm">
              <div className="flex-shrink-0 mb-4 sm:mb-0 sm:mr-6">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 dark:text-blue-400 font-bold">1</span>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Планирование и дизайн
                </h3>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2">
                  <span className="text-blue-600 dark:text-blue-400 font-medium">5 дней</span>
                  <div className="w-full sm:w-48 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2 sm:mt-0">
                    <div className="bg-blue-600 h-2 rounded-full" style={{width: '25%'}}></div>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Анализ требований, создание структуры сайта, выбор и настройка шаблона
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm">
              <div className="flex-shrink-0 mb-4 sm:mb-0 sm:mr-6">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                  <span className="text-green-600 dark:text-green-400 font-bold">2</span>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Контент и наполнение
                </h3>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2">
                  <span className="text-green-600 dark:text-green-400 font-medium">7 дней</span>
                  <div className="w-full sm:w-48 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2 sm:mt-0">
                    <div className="bg-green-600 h-2 rounded-full" style={{width: '41%'}}></div>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Подготовка контента, обработка изображений, настройка многоязычности
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm">
              <div className="flex-shrink-0 mb-4 sm:mb-0 sm:mr-6">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                  <span className="text-orange-600 dark:text-orange-400 font-bold">3</span>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Функционал и интеграции
                </h3>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2">
                  <span className="text-orange-600 dark:text-orange-400 font-medium">3 дня</span>
                  <div className="w-full sm:w-48 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2 sm:mt-0">
                    <div className="bg-orange-600 h-2 rounded-full" style={{width: '18%'}}></div>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Настройка форм, интеграция аналитики, SEO оптимизация, тестирование
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm">
              <div className="flex-shrink-0 mb-4 sm:mb-0 sm:mr-6">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                  <span className="text-purple-600 dark:text-purple-400 font-bold">4</span>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Запуск и настройка
                </h3>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2">
                  <span className="text-purple-600 dark:text-purple-400 font-medium">2 дня</span>
                  <div className="w-full sm:w-48 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2 sm:mt-0">
                    <div className="bg-purple-600 h-2 rounded-full" style={{width: '12%'}}></div>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Подключение домена, финальное тестирование, обучение, запуск
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Стоимость проекта</h2>
          
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-700 rounded-lg p-6 mb-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">$1,100</div>
              <div className="text-lg text-gray-700 dark:text-gray-300">Полный пакет «под ключ»</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                Скидка по пакету: <span className="line-through">$2,951</span> → <span className="text-green-600 font-semibold">$1,100</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">✅ Что включено</h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Современный адаптивный дизайн
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  6 основных страниц + портфолио
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Многоязычность (3 языка)
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  SEO оптимизация
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Интеграция аналитики
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Хостинг на 1 год
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Домен на 1 год
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Техподдержка 1 месяц
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">🎯 Гарантии</h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <li className="flex items-center">
                  <Clock className="w-4 h-4 text-blue-500 mr-2" />
                  Срок выполнения: 3-4 недели
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Гарантия на работу: 6 месяцев
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Бесплатные правки: 3 раунда
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Соответствие макетам: 100%
                </li>
              </ul>

              <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">Условия оплаты</h4>
                <ul className="space-y-1 text-sm text-green-700 dark:text-green-300">
                  <li>• 50% ($550) — предоплата при заключении договора</li>
                  <li>• 50% ($550) — после завершения работ</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Info */}
        <section className="mb-8">
          <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg text-center">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Готовы начать работу над вашим сайтом?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Свяжитесь с нами для обсуждения деталей проекта
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:info@bimx.com" 
                className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
              >
                Написать Email
              </a>
              <a 
                href="https://wa.me/your-whatsapp-number" 
                className="inline-flex items-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Footer Note */}
        <div className="text-center text-sm text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700 pt-6">
          <p>Данное техническое задание действительно до 3 октября 2024</p>
          <p className="mt-1">Подготовлено: 3 сентября 2024</p>
        </div>
      </div>
    </div>
  );
};

export default TechnicalSpecificationPage;