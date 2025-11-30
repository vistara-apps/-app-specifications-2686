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

interface PlayerCardProps {
  player: Player;
  isCurrentPlayer: boolean;
}

export function PlayerCard({ player, isCurrentPlayer }: PlayerCardProps) {
  return (
    <div
      className={`relative bg-surface border-2 rounded-lg p-2 sm:p-3 min-w-[100px] sm:min-w-[140px] transition-all ${
        isCurrentPlayer
          ? 'border-primary glow-primary scale-105'
          : player.status === 'folded'
          ? 'border-border opacity-50'
          : 'border-border'
      }`}
    >
      {/* Dealer Button */}
      {player.isDealer && (
        <div className="absolute -top-2 -right-2 w-6 h-6 sm:w-8 sm:h-8 bg-accent rounded-full flex items-center justify-center glow-accent">
          <Crown className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
        </div>
      )}

      {/* Player Info */}
      <div className="flex items-center gap-2 mb-2">
        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-primary/20 rounded-full flex items-center justify-center">
          <User className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-xs sm:text-sm font-medium truncate">{player.address}</div>
          <div className="text-xs text-text-muted">{player.chips} OKB</div>
        </div>
      </div>

      {/* Cards */}
      {player.cards.length > 0 && (
        <div className="flex gap-1 mb-2">
          {player.cards.map((card, index) => (
            <div
              key={index}
              className="w-8 h-11 sm:w-10 sm:h-14 bg-white rounded text-black flex items-center justify-center text-xs sm:text-sm font-bold shadow-md"
            >
              {card}
            </div>
          ))}
        </div>
      )}

      {/* Current Bet */}
      {player.bet > 0 && (
        <div className="bg-accent/20 border border-accent/50 rounded px-2 py-1 text-xs text-center">
          Bet: {player.bet} OKB
        </div>
      )}

      {/* Status */}
      {player.status === 'folded' && (
        <div className="absolute inset-0 bg-bg/80 rounded-lg flex items-center justify-center">
          <span className="text-xs sm:text-sm font-medium text-text-muted">FOLDED</span>
        </div>
      )}
    </div>
  );
}