import React from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer-gradient text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Contacts */}
          <div>
            <h3 className="text-xl font-bold text-zoe-blue mb-6">Контакти</h3>
            <div className="space-y-4 text-sm">
              <div>
                <p className="font-medium mb-2">Телефон: прийом показів (для побутових споживачів):</p>
                <p>(061)228-51-09, (061)702-05-50,</p>
                <p>(098)168-01-01; (050)119-91-69; (093)170-28-35</p>
              </div>
              
              <div className="flex items-start">
                <MapPin className="w-4 h-4 mr-2 mt-1 flex-shrink-0" />
                <div>
                  <p>Адреса: вул. Славгарів, 14, м. Запоріжжя,</p>
                  <p>69035; e-mail: kanc@zoe.com.ua</p>
                </div>
              </div>
              
              <div className="text-zoe-blue">
                <a href="#" className="hover:underline">
                  Особистий кабінет замовника послуг комерційного обліку
                </a>
              </div>
            </div>
          </div>
          
          {/* Mobile Apps & Services */}
          <div>
            <h3 className="text-center font-medium mb-4">Споживачі можуть подати скаргу до АТ</h3>
            <p className="text-center text-sm mb-4">
              "Запоріжжяобленерго" щодо якості послуг через мобільний додаток "Енергетика Онлайн"
            </p>
            
            <div className="flex justify-center space-x-4 mb-6">
              <img src="/images/google-play.png" alt="Google Play" className="h-10" />
              <img src="/images/app-store.png" alt="App Store" className="h-10" />
            </div>
            
            <div className="flex justify-center space-x-3 mb-6">
              <img src="/images/icon1.png" alt="Service 1" className="w-12 h-12" />
              <img src="/images/icon2.png" alt="Service 2" className="w-12 h-12" />
              <img src="/images/icon3.png" alt="Service 3" className="w-12 h-12" />
              <img src="/images/icon4.png" alt="Service 4" className="w-12 h-12" />
              <img src="/images/icon5.png" alt="Service 5" className="w-12 h-12" />
            </div>
            
            <div className="text-center">
              <img src="/images/qr-code.png" alt="QR Code" className="mx-auto w-24 h-24" />
            </div>
          </div>
          
          {/* Anti-corruption */}
          <div>
            <h3 className="text-xl font-bold text-zoe-blue mb-6">Антикорупційна Діяльність</h3>
            <div className="space-y-4 text-sm">
              <p className="font-medium">Шановні споживачі!</p>
              
              <p>
                В АТ "Запоріжжяобленерго" працює Лінія довіри з питань запобігання та протидії корупції
              </p>
              
              <div className="text-zoe-blue font-medium">
                <p>ТЕЛЕФОН: (050) 322-64-26</p>
                <p>
                  E-mail: 
                  <a href="mailto:stopcorrupt@zoe.com.ua" className="hover:underline">
                    stopcorrupt@zoe.com.ua
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Social Media */}
        <div className="border-t border-gray-600 mt-8 pt-8">
          <div className="text-center">
            <div className="bg-blue-600 inline-block px-6 py-2 rounded-lg mb-4">
              <span className="text-white font-medium">слідкуйте за нами на facebook</span>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-sm text-gray-300 mb-2">Передати покази:</p>
            <div className="flex justify-center">
              <Send className="w-6 h-6 text-zoe-blue" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;