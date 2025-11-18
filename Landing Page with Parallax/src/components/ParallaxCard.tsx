import { useEffect, useState, useRef } from 'react';
import { X } from 'lucide-react';

interface ParallaxCardProps {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  videoUrl: string;
  index: number;
  onDelete: (id: string) => void;
  isDeleting: boolean;
}

export function ParallaxCard({ id, title, description, imageUrl, videoUrl, index, onDelete, isDeleting }: ParallaxCardProps) {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);

      if (cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        // Check if card is in viewport
        if (rect.top < windowHeight * 0.8 && rect.bottom > 0) {
          setIsVisible(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    
    // Get actual mouse position relative to card for spotlight effect
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    setMousePosition({ x, y });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setMousePosition({ x: 0, y: 0 });
  };

  const isEven = index % 2 === 0;
  
  // Calculate parallax effect based on card position
  const cardTop = cardRef.current?.offsetTop || 0;
  const parallaxSpeed = 0.15;
  const parallaxOffset = (scrollY - cardTop + window.innerHeight) * parallaxSpeed;

  // 3D Parallax movement on hover with rotation
  const rotateX = mousePosition.y * 15;
  const rotateY = -mousePosition.x * 15;
  
  // Calculate mouse position in pixels for spotlight
  const mouseXPx = cardRef.current ? (mousePosition.x + 0.5) * cardRef.current.getBoundingClientRect().width : 0;
  const mouseYPx = cardRef.current ? (mousePosition.y + 0.5) * cardRef.current.getBoundingClientRect().height : 0;

  // Get trash icon position
  const getTrashIconPosition = () => {
    const trashIcon = document.getElementById('trash-icon') || document.getElementById('trash-icon-mobile');
    if (trashIcon && cardRef.current) {
      const trashRect = trashIcon.getBoundingClientRect();
      const cardRect = cardRef.current.getBoundingClientRect();
      
      return {
        x: trashRect.left + trashRect.width / 2 - cardRect.left,
        y: trashRect.top + trashRect.height / 2 - cardRect.top,
      };
    }
    return { x: 0, y: -500 };
  };

  const trashPosition = isDeleting ? getTrashIconPosition() : { x: 0, y: 0 };

  return (
    <div 
      ref={cardRef}
      className={`max-w-6xl mx-auto transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      }`}
      style={{ 
        perspective: '1000px',
        ...(isDeleting && {
          position: 'fixed',
          top: cardRef.current?.getBoundingClientRect().top,
          left: cardRef.current?.getBoundingClientRect().left,
          width: cardRef.current?.getBoundingClientRect().width,
          zIndex: 100,
        })
      }}
    >
      <div
        className="relative p-1 rounded-2xl"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          ...(isDeleting && {
            transition: 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
            transform: `translate(${trashPosition.x}px, ${trashPosition.y}px) scale(0.1) rotate(360deg)`,
            opacity: 0,
          })
        }}
      >
        {/* RGB animated border */}
        <div 
          className="absolute inset-0 rounded-2xl opacity-75"
          style={{
            background: 'linear-gradient(45deg, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff, #4b0082, #9400d3, #ff0000)',
            backgroundSize: '400% 400%',
            animation: 'rgbAnimation 3s linear infinite',
          }}
        />
        
        {/* Card content with 3D transform */}
        <div 
          className="relative bg-gray-950 rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 ease-out"
          style={{
            transform: isHovered 
              ? `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)` 
              : 'rotateX(0deg) rotateY(0deg) scale(1)',
            transformStyle: 'preserve-3d',
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
          }}
        >
          {/* Delete button - outside transform context */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(id);
            }}
            className="absolute top-4 right-4 z-50 p-2 bg-red-600/90 hover:bg-red-600 text-white rounded-full transition-all duration-200 hover:scale-110 shadow-lg"
            aria-label="Eliminar card"
          >
            <X size={20} />
          </button>

          {/* Mouse spotlight effect */}
          {isHovered && (
            <div 
              className="absolute inset-0 pointer-events-none opacity-60"
              style={{
                background: `radial-gradient(circle 200px at ${mouseXPx}px ${mouseYPx}px, rgba(59, 130, 246, 0.4), rgba(147, 51, 234, 0.2) 40%, transparent 70%)`,
                transition: 'opacity 0.3s ease-out',
              }}
            />
          )}

          {/* Background layer - deepest */}
          <div 
            className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-pink-900/20"
            style={{
              transform: isHovered 
                ? `translateZ(-50px) translate(${mousePosition.x * -30}px, ${mousePosition.y * -30}px)` 
                : 'translateZ(0px)',
              transition: 'transform 0.3s ease-out',
            }}
          />

          {/* Middle layer */}
          <div 
            className="absolute inset-0 bg-gradient-to-tl from-blue-600/10 via-transparent to-purple-600/10"
            style={{
              transform: isHovered 
                ? `translateZ(-25px) translate(${mousePosition.x * -15}px, ${mousePosition.y * -15}px)` 
                : 'translateZ(0px)',
              transition: 'transform 0.3s ease-out',
            }}
          />

          {/* Content layer */}
          <div className="relative p-8 md:p-12" style={{ transformStyle: 'preserve-3d' }}>
            <h3 
              className="text-white mb-4 transition-transform duration-300 ease-out"
              style={{
                transform: isHovered 
                  ? `translateZ(40px) translate(${mousePosition.x * 15}px, ${mousePosition.y * 15}px)` 
                  : 'translateZ(0px)',
              }}
            >
              {title}
            </h3>
            <p 
              className="text-gray-300 mb-6 transition-transform duration-300 ease-out"
              style={{
                transform: isHovered 
                  ? `translateZ(20px) translate(${mousePosition.x * 10}px, ${mousePosition.y * 10}px)` 
                  : 'translateZ(0px)',
              }}
            >
              {description}
            </p>
            <a
              href={videoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <button 
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all duration-200"
                style={{
                  transform: isHovered 
                    ? `translateZ(60px) translate(${mousePosition.x * 20}px, ${mousePosition.y * 20}px)` 
                    : 'translateZ(0px)',
                }}
              >
                Más información
              </button>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes rgbAnimation {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  );
}