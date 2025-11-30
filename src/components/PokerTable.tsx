import { useState, useEffect } from 'react';
import { ArrowLeft, Share2, Trophy } from 'lucide-react';
import PlayerSeat from './PlayerSeat';
import ActionPanel from './ActionPanel';
import FarcasterShare from './FarcasterShare';

interface PokerTableProps {
  gameId: string;
  onLeave: () => void;
}

interface Player {
  id: string;
  address: string;
  chips: number;
  bet: number;
  cards: string[];
  status: 'active' | 'folded' | 'all-in';
  isDealer: boolean;
}

export default function PokerTable({ gameId, onLeave }: PokerTableProps) {
  const [pot, setPot] = useState(150);
  const [communityCards, setCommunityCards] = useState<string[]>(['A♠', 'K♥', 'Q♦']);
  const [currentTurn, setCurrentTurn] = useState(0);
  const [showShare, setShowShare] = useState(false);
  const [players, setPlayers] = useState<Player[]>([
    {
      id: '1',
      address: '0x1234...5678',
      chips: 1000,
      bet: 50,
      cards: ['A♠', 'K♠'],
      status: 'active',
      isDealer: false,
    },
    {
      id: '2',
      address: '0x8765...4321',
      chips: 850,
      bet: 50,
      cards: [],
      status: 'active',
      isDealer: true,
    },
    {
      id: '3',
      address: '0xabcd...efgh',
      chips: 1200,
      bet: 50,
      cards: [],
      status: 'active',
      isDealer: false,
    },
  ]);

  const handleAction = (action: 'fold' | 'call' | 'raise', amount?: number) => {
    console.log('Action:', action, amount);
    // Simulate turn progression
    setCurrentTurn((prev) => (prev + 1) % players.length);
    
    if (action === 'raise' && amount) {
      setPot(prev => prev + amount);
    }
  };

  return (
    <div className="relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <button
          onClick={onLeave}
          className="flex items-center gap-2 px-4 py-2 bg-surface border border-border rounded-lg hover:bg-surface/80 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm sm:text-base">Leave Table</span>
        </button>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-surface border border-border rounded-lg">
            <div className="text-xs text-text-muted">Pot</div>
            <div className="text-lg font-semibold">{pot} OKB</div>
          </div>
          <button
            onClick={() => setShowShare(true)}
            className="p-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all"
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Poker Table */}
      <div className="relative bg-gradient-to-br from-surface to-bg border-2 border-primary/30 rounded-3xl p-4 sm:p-8 mb-6 overflow-hidden">
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl glow-primary"></div>
        
        {/* Table Content */}
        <div className="relative">
          {/* Community Cards */}
          <div className="flex justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
            {communityCards.map((card, i) => (
              <div
                key={i}
                className="w-12 h-16 sm:w-16 sm:h-24 bg-white rounded-lg flex items-center justify-center text-xl sm:text-2xl font-bold shadow-lg card-glow animate-[fadeIn_0.3s_ease-in-out]"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {card}
              </div>
            ))}
            {[...Array(5 - communityCards.length)].map((_, i) => (
              <div
                key={`empty-${i}`}
                className="w-12 h-16 sm:w-16 sm:h-24 bg-surface/50 border-2 border-dashed border-border rounded-lg"
              ></div>
            ))}
          </div>

          {/* Pot Display */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="bg-accent/20 border-2 border-accent rounded-full px-6 sm:px-8 py-3 sm:py-4 glow-accent">
              <div className="text-center">
                <div className="text-xs sm:text-sm text-text-muted">POT</div>
                <div className="text-xl sm:text-2xl font-bold text-accent">{pot} OKB</div>
              </div>
            </div>
          </div>

          {/* Player Seats - Circular Layout */}
          <div className="relative h-[300px] sm:h-[400px]">
            {players.map((player, index) => {
              const angle = (index * (360 / players.length)) - 90;
              const radius = 120;
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius;
              
              return (
                <div
                  key={player.id}
                  className="absolute"
                  style={{
                    left: '50%',
                    top: '50%',
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                  }}
                >
                  <PlayerSeat
                    player={player}
                    isCurrentTurn={index === currentTurn}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Action Panel */}
      <ActionPanel onAction={handleAction} currentBet={50} playerChips={1000} />

      {/* Farcaster Share Modal */}
      {showShare && (
        <FarcasterShare
          gameId={gameId}
          pot={pot}
          onClose={() => setShowShare(false)}
        />
      )}
    </div>
  );
}