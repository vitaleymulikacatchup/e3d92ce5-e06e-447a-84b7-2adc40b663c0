import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm">
      {/* Top bar */}
      <div className="bg-gray-50 py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <span className="text-zoe-blue">Передати показ</span>
            <span className="flex items-center text-gray-600">
              <Phone className="w-4 h-4 mr-1" />
              0-800-304-502
            </span>
            <span className="text-gray-600">Call-center</span>
          </div>
          <div className="flex items-center space-x-2">
            <img src="/images/ukraine-flag.png" alt="Ukraine" className="w-6 h-4" />
            <span className="bg-yellow-400 text-black px-2 py-1 rounded text-xs font-bold">
              Енергетика України
            </span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <button 
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <div className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-blue-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-lg">ЗОЕ</span>
              </div>
              <div className="text-blue-600">
                <div className="font-bold text-lg">ЗАПОРІЗЬКА</div>
                <div className="text-sm">ОБЛЕНЕРГО</div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className={`${isMenuOpen ? 'block' : 'hidden'} lg:block absolute lg:relative top-full left-0 w-full lg:w-auto bg-white lg:bg-transparent shadow-lg lg:shadow-none z-50`}>
            <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-8 p-4 lg:p-0">
              <a href="#" className="text-zoe-blue hover:text-blue-700 py-2 lg:py-0 text-lg font-medium">
                Населенню
              </a>
              <a href="#" className="text-zoe-red hover:text-red-700 py-2 lg:py-0 text-lg font-medium flex items-center">
                <span className="mr-2">📅</span>
                Графіки відключень
              </a>
              <a href="#" className="text-zoe-yellow hover:text-yellow-600 py-2 lg:py-0 text-lg font-medium">
                Підприємствам
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;