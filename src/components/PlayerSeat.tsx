import { User, Crown } from 'lucide-react';

interface Player {
  id: string;
  address: string;
  chips: number;
  bet: number;
  cards: string[];
  status: 'active' | 'folded' | 'all-in';
  isDealer: boolean;
}

interface PlayerSeatProps {
  player: Player;
  isCurrentTurn: boolean;
}

export default function PlayerSeat({ player, isCurrentTurn }: PlayerSeatProps) {
  return (
    <div className={`relative ${isCurrentTurn ? 'animate-pulse' : ''}`}>
      {/* Player Avatar */}
      <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mb-2 transition-all ${
        isCurrentTurn 
          ? 'bg-gradient-to-br from-primary to-accent glow-primary' 
          : player.status === 'folded'
          ? 'bg-surface/50 opacity-50'
          : 'bg-gradient-to-br from-surface to-bg border-2 border-border'
      }`}>
        <User className="w-8 h-8 sm:w-10 sm:h-10 text-text" />
        {player.isDealer && (
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
            <Crown className="w-3 h-3 text-white" />
          </div>
        )}
      </div>

      {/* Player Info */}
      <div className="bg-surface border border-border rounded-lg px-3 py-2 min-w-[120px] text-center">
        <div className="text-xs text-text-muted truncate mb-1">{player.address}</div>
        <div className="text-sm font-semibold">{player.chips} OKB</div>
        {player.bet > 0 && (
          <div className="text-xs text-accent mt-1">Bet: {player.bet}</div>
        )}
      </div>

      {/* Player Cards */}
      {player.cards.length > 0 && (
        <div className="flex gap-1 justify-center mt-2">
          {player.cards.map((card, i) => (
            <div
              key={i}
              className="w-8 h-12 sm:w-10 sm:h-14 bg-white rounded shadow-md flex items-center justify-center text-xs sm:text-sm font-bold"
            >
              {card}
            </div>
          ))}
        </div>
      )}

      {/* Turn Indicator */}
      {isCurrentTurn && (
        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 px-3 py-1 bg-primary text-white text-xs rounded-full">
          Your Turn
        </div>
      )}
    </div>
  );
}