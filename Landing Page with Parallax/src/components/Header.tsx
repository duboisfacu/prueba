import { useState, useEffect } from 'react';
import { Menu, X, Trash2 } from 'lucide-react';

interface HeaderProps {
  onTrashClick: () => void;
  deletedCount: number;
}

export function Header({ onTrashClick, deletedCount }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-gray-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-white">
            <span className="text-2xl">TuMarca</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#inicio" className="text-gray-300 hover:text-white transition-colors">
              Inicio
            </a>
            <a href="#servicios" className="text-gray-300 hover:text-white transition-colors">
              Servicios
            </a>
            <a href="#nosotros" className="text-gray-300 hover:text-white transition-colors">
              Nosotros
            </a>
            <a href="#contacto" className="text-gray-300 hover:text-white transition-colors">
              Contacto
            </a>
            <button 
              onClick={onTrashClick}
              className="relative p-2 text-gray-300 hover:text-white transition-colors"
              id="trash-icon"
            >
              <Trash2 size={24} />
              {deletedCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {deletedCount}
                </span>
              )}
            </button>
            <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
              Comenzar
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={onTrashClick}
              className="relative p-2 text-white"
              id="trash-icon-mobile"
            >
              <Trash2 size={20} />
              {deletedCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {deletedCount}
                </span>
              )}
            </button>
            <button 
              className="text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <a href="#inicio" className="text-gray-300 hover:text-white transition-colors">
              Inicio
            </a>
            <a href="#servicios" className="text-gray-300 hover:text-white transition-colors">
              Servicios
            </a>
            <a href="#nosotros" className="text-gray-300 hover:text-white transition-colors">
              Nosotros
            </a>
            <a href="#contacto" className="text-gray-300 hover:text-white transition-colors">
              Contacto
            </a>
            <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors w-full">
              Comenzar
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}