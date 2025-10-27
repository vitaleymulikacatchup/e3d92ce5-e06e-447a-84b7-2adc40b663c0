import React from 'react';
import { Calendar, Clock } from 'lucide-react';

const NewsSection = () => {
  const latestNews = [
    {
      id: 1,
      category: 'ОСТАННІ НОВИНИ',
      title: '27 ЖОВТНЯ ПО ЗАПОРІЗЬКІЙ ОБЛАСТІ ДІЯТИМУТЬ ГПВ',
      date: '27 Жовтня 2025',
      excerpt: 'Відповідно до команди НЕК "Укренерго", з метою стабілізації ситуації в Об\'єднаній енергосистемі, 27 жовтня з 10:30 до 24:00 по Запорізькій області будуть застосовані графіки погодинних відключень (ГПВ).'
    }
  ];

  const actualNews = [
    {
      id: 1,
      title: 'Реєстр електропостачальників',
      excerpt: 'Реєстр електропостачальників, які приєдналися до умов публічного договору електропостачальника про надання послуг у розподілу електроенергії...',
      link: 'Читати далі'
    },
    {
      id: 2,
      title: 'Перелік типів лічильників, рекомендованих до встановлення ПАТ «Запоріжжяобленерго», та їх технічні характеристики',
      excerpt: 'У відповідності до Кодексу комерційного обліку електричної енергії, затвердженого Постановою НКРЕ від 14.03.2018 № ...',
      link: 'Читати далі'
    },
    {
      id: 3,
      title: 'До уваги споживачів за об\'єктами, розташованими на територіях, де ведуться бойові дії, або тимчасово окупованих російською федерацією',
      excerpt: 'з 24.02.2022 проти України здійснюється військова агресія російської федерації, у зв\'язку з чим 24.02.2022 Указом ...',
      link: 'Читати далі'
    },
    {
      id: 4,
      title: 'ПАТ «Запоріжжяобленерго» інформує щодо розгляду звернень (листів) споживачів (заявників) з метою врегулювання договірних відносин в період дії правового режиму воєнного стану',
      excerpt: 'з 24.02.2022 проти України здійснюється військова агресія російської федерації, у зв\'язку з чим 24.02.2022 Указом ...',
      link: 'Читати далі'
    }
  ];

  const scheduleData = [
    { time: '1.1: 21:00 - 24:00', status: 'не вимикається' },
    { time: '1.2: 21:00 - 24:00', status: 'не вимикається' },
    { time: '2.1: 10:30 - 14:00', status: 'не вимикається' },
    { time: '2.2: 10:30 - 14:00', status: 'не вимикається' },
    { time: '3.1: не вимикається', status: '' },
    { time: '3.2: не вимикається', status: '' },
    { time: '4.1: 14:00 - 17:30', status: '' },
    { time: '4.2: 14:00 - 17:30', status: '' },
    { time: '5.1: не вимикається', status: '' },
    { time: '5.2: не вимикається', status: '' },
    { time: '6.1: 17:30 - 21:00', status: '' },
    { time: '6.2: 17:30 - 21:00', status: '' }
  ];

  return (
    <main className="bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Latest News */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center mb-4">
                <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium">
                  📰 ОСТАННІ НОВИНИ
                </span>
              </div>
              
              {latestNews.map(news => (
                <article key={news.id} className="news-card">
                  <h2 className="text-xl font-bold text-gray-900 mb-3">
                    {news.title}
                  </h2>
                  
                  <div className="flex items-center text-gray-500 text-sm mb-4">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>{news.date}</span>
                  </div>
                  
                  <div className="mb-6">
                    <div className="bg-blue-50 p-4 rounded-lg mb-4">
                      <h3 className="font-bold text-blue-900 mb-2">
                        Діятиме графік погодинних відключень
                      </h3>
                      <div className="text-sm text-blue-800">
                        <div className="grid grid-cols-2 gap-2">
                          {scheduleData.map((item, index) => (
                            <div key={index} className="text-xs">
                              {item.time}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 text-sm leading-relaxed mb-4">
                    {news.excerpt}
                  </p>
                  
                  <div className="text-sm text-blue-600">
                    <a href="#" className="hover:underline">
                      Перелік адрес для кожної з черг-середніх адрес для кожної з черг:
                    </a>
                    <br />
                    <a href="#" className="hover:underline">
                      Дізнатися свою чергу за адресою (для м. Запоріжжя):
                    </a>
                  </div>
                  
                  <p className="text-xs text-gray-500 mt-4">
                    За наказом НЕК "Укренерго" графіки аварійних відключень по Запорізькій області скасовано.
                  </p>
                </article>
              ))}
            </div>
          </div>
          
          {/* Actual News */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center mb-6">
                <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium">
                  📰 АКТУАЛЬНІ НОВИНИ
                </span>
              </div>
              
              <div className="space-y-6">
                {actualNews.map(news => (
                  <article key={news.id} className="news-card border-b border-gray-200 pb-6 last:border-b-0">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 hover:text-blue-600 cursor-pointer">
                      {news.title}
                    </h3>
                    
                    <p className="text-gray-700 text-sm leading-relaxed mb-3">
                      {news.excerpt}
                    </p>
                    
                    <a href="#" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                      {news.link}
                    </a>
                  </article>
                ))}
              </div>
              
              <div className="text-center mt-8">
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Переглянути всі новини
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default NewsSection;