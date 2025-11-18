import { useEffect, useState } from 'react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { Header } from './components/Header';
import { ParallaxBanner } from './components/ParallaxBanner';
import { ParallaxCard } from './components/ParallaxCard';
import { TrashModal } from './components/TrashModal';

export default function App() {
  const [activeCards, setActiveCards] = useState([
    {
      id: '1',
      title: 'Diseño Innovador',
      description: 'Creamos interfaces intuitivas y atractivas que capturan la esencia de tu marca y conectan con tu audiencia.',
      imageUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    {
      id: '2',
      title: 'Desarrollo Web',
      description: 'Construimos aplicaciones web robustas y escalables utilizando las últimas tecnologías y mejores prácticas del mercado.',
      imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    {
      id: '3',
      title: 'Estrategia Digital',
      description: 'Desarrollamos estrategias personalizadas que maximizan tu presencia online y generan resultados medibles.',
      imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    {
      id: '4',
      title: 'Experiencia de Usuario',
      description: 'Diseñamos experiencias fluidas y memorables que mantienen a tus usuarios comprometidos y satisfechos.',
      imageUrl: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    {
      id: '5',
      title: 'Marketing Digital',
      description: 'Implementamos campañas efectivas que amplían tu alcance y convierten visitantes en clientes leales.',
      imageUrl: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=800',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    {
      id: '6',
      title: 'Analítica y Datos',
      description: 'Transformamos datos en insights accionables que impulsan decisiones inteligentes y mejoran el rendimiento.',
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    {
      id: '7',
      title: 'Soporte Continuo',
      description: 'Brindamos acompañamiento constante y mantenimiento proactivo para garantizar el éxito sostenido de tu proyecto.',
      imageUrl: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    }
  ]);

  const [deletedCards, setDeletedCards] = useState([]);
  const [isTrashOpen, setIsTrashOpen] = useState(false);
  const [deletingCardId, setDeletingCardId] = useState(null);

  const handleDeleteCard = (id) => {
    setDeletingCardId(id);
    const cardToDelete = activeCards.find(card => card.id === id);
    setDeletedCards([...deletedCards, cardToDelete]);
    setActiveCards(activeCards.filter(card => card.id !== id));
    setDeletingCardId(null);
  };

  const handleRestoreCard = (id) => {
    const cardToRestore = deletedCards.find(card => card.id === id);
    setActiveCards([...activeCards, cardToRestore]);
    setDeletedCards(deletedCards.filter(card => card.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <Header />
      <ParallaxBanner />
      
      <section className="relative z-10 bg-gray-950 px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-white mb-6">
            Transformamos Ideas en Realidad Digital
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto">
            Somos un equipo apasionado por la innovación y la excelencia. Creamos experiencias digitales 
            únicas que impulsan el crecimiento de tu negocio. Con tecnología de vanguardia y un enfoque 
            centrado en el usuario, convertimos tus visiones en soluciones tangibles y efectivas.
          </p>
        </div>
      </section>

      <section className="relative z-10 px-6 py-12 space-y-32">
        {activeCards.map((card, index) => (
          <ParallaxCard
            key={card.id}
            id={card.id}
            title={card.title}
            description={card.description}
            imageUrl={card.imageUrl}
            videoUrl={card.videoUrl}
            index={index}
            onDelete={handleDeleteCard}
            isDeleting={deletingCardId === card.id}
          />
        ))}
      </section>

      <TrashModal
        isOpen={isTrashOpen}
        onClose={() => setIsTrashOpen(false)}
        deletedCards={deletedCards}
        onRestore={handleRestoreCard}
      />

      <footer className="relative z-10 bg-gray-900 text-gray-400 py-12 text-center">
        <p>© 2025 Tu Empresa. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}