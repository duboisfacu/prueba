import { X, RotateCcw } from 'lucide-react';

interface Card {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  videoUrl: string;
}

interface TrashModalProps {
  isOpen: boolean;
  onClose: () => void;
  deletedCards: Card[];
  onRestore: (id: string) => void;
}

export function TrashModal({ isOpen, onClose, deletedCards, onRestore }: TrashModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-gray-900 rounded-2xl shadow-2xl max-w-4xl w-full mx-4 max-h-[80vh] overflow-hidden border border-gray-700">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="text-white">Papelera de Cards</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(80vh-88px)]">
          {deletedCards.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <p>No hay cards eliminadas</p>
            </div>
          ) : (
            <div className="space-y-4">
              {deletedCards.map((card) => (
                <div
                  key={card.id}
                  className="bg-gray-800 rounded-xl p-6 flex items-start justify-between gap-4 hover:bg-gray-750 transition-colors"
                >
                  <div className="flex-1">
                    <h3 className="text-white mb-2">{card.title}</h3>
                    <p className="text-gray-400 text-sm">{card.description}</p>
                  </div>
                  <button
                    onClick={() => onRestore(card.id)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex-shrink-0"
                  >
                    <RotateCcw size={16} />
                    Restaurar
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
