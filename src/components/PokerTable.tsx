import { useState, useEffect } from 'react';
import { ArrowLeft, Coins } from 'lucide-react';
import { PlayerCard } from './PlayerCard';
import { GameControls } from './GameControls';
import { CommunityCards } from './CommunityCards';

interface Player {
  id: string;
  address: string;
  chips: number;
  bet: number;
  cards: string[];
  status: 'active' | 'folded' | 'all-in';
  isDealer: boolean;
  position: number;
}

interface PokerTableProps {
  gameId: string;
  onLeaveGame: () => void;
}

export function PokerTable({ gameId, onLeaveGame }: PokerTableProps) {
  const [players, setPlayers] = useState<Player[]>([
    {
      id: '1',
      address: '0x1234...5678',
      chips: 1000,
      bet: 0,
      cards: ['A♠', 'K♠'],
      status: 'active',
      isDealer: true,
      position: 0,
    },
    {
      id: '2',
      address: '0x8765...4321',
      chips: 850,
      bet: 50,
      cards: [],
      status: 'active',
      isDealer: false,
      position: 1,
    },
    {
      id: '3',
      address: '0xabcd...efgh',
      chips: 1200,
      bet: 50,
      cards: [],
      status: 'active',
      isDealer: false,
      position: 2,
    },
  ]);

  const [communityCards, setCommunityCards] = useState<string[]>(['A♥', 'K♦', 'Q♣']);
  const [pot, setPot] = useState(150);
  const [currentBet, setCurrentBet] = useState(50);

  const handleAction = (action: 'fold' | 'call' | 'raise', amount?: number) => {
    console.log(`Action: ${action}`, amount);
    // Simulate game logic
    if (action === 'raise' && amount) {
      setCurrentBet(amount);
      setPot(pot + amount);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <button
          onClick={onLeaveGame}
          className="flex items-center gap-2 text-text-muted hover:text-text transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Leave Table
        </button>
        <div className="flex items-center gap-3 bg-surface px-4 py-2 rounded-lg border border-border">
          <Coins className="w-5 h-5 text-accent" />
          <div>
            <div className="text-xs text-text-muted">Pot</div>
            <div className="text-lg font-semibold">{pot} OKB</div>
          </div>
        </div>
      </div>

      {/* Poker Table */}
      <div className="relative bg-gradient-to-br from-surface to-bg border-2 border-border rounded-2xl sm:rounded-3xl p-4 sm:p-8 min-h-[500px] sm:min-h-[600px]">
        {/* Table Felt */}
        <div className="absolute inset-4 sm:inset-8 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl sm:rounded-3xl border-4 border-primary/20 glow-primary">
          {/* Community Cards */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <CommunityCards cards={communityCards} />
          </div>

          {/* Pot Display */}
          <div className="absolute top-8 sm:top-12 left-1/2 transform -translate-x-1/2 bg-bg/90 px-4 sm:px-6 py-2 sm:py-3 rounded-full border border-accent/50 glow-accent">
            <div className="text-center">
              <div className="text-xs text-text-muted">Pot</div>
              <div className="text-lg sm:text-xl font-bold text-accent">{pot} OKB</div>
            </div>
          </div>

          {/* Players */}
          <div className="absolute inset-0">
            {players.map((player, index) => {
              const angle = (index * 360) / players.length;
              const radius = 35; // percentage
              const x = 50 + radius * Math.cos((angle * Math.PI) / 180);
              const y = 50 + radius * Math.sin((angle * Math.PI) / 180);

              return (
                <div
                  key={player.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                  }}
                >
                  <PlayerCard player={player} isCurrentPlayer={index === 0} />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Game Controls */}
      <GameControls
        currentBet={currentBet}
        playerChips={players[0].chips}
        onAction={handleAction}
      />
    </div>
  );
}