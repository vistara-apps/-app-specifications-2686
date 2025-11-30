import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

interface GameControlsProps {
  currentBet: number;
  playerChips: number;
  onAction: (action: 'fold' | 'call' | 'raise', amount?: number) => void;
}

export function GameControls({ currentBet, playerChips, onAction }: GameControlsProps) {
  const [raiseAmount, setRaiseAmount] = useState(currentBet * 2);

  const handleRaiseChange = (delta: number) => {
    const newAmount = Math.max(currentBet + 10, Math.min(playerChips, raiseAmount + delta));
    setRaiseAmount(newAmount);
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-4 sm:p-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {/* Fold */}
        <button
          onClick={() => onAction('fold')}
          className="px-4 sm:px-6 py-3 sm:py-4 bg-error/20 border border-error/50 rounded-lg font-medium hover:bg-error/30 transition-colors text-sm sm:text-base"
        >
          Fold
        </button>

        {/* Call */}
        <button
          onClick={() => onAction('call')}
          className="px-4 sm:px-6 py-3 sm:py-4 bg-success/20 border border-success/50 rounded-lg font-medium hover:bg-success/30 transition-colors text-sm sm:text-base"
        >
          Call {currentBet} OKB
        </button>

        {/* Raise */}
        <button
          onClick={() => onAction('raise', raiseAmount)}
          className="px-4 sm:px-6 py-3 sm:py-4 bg-primary rounded-lg font-medium hover:bg-primary/90 transition-colors glow-primary text-sm sm:text-base"
        >
          Raise to {raiseAmount} OKB
        </button>
      </div>

      {/* Raise Amount Slider */}
      <div className="mt-4 sm:mt-6">
        <label className="block text-sm text-text-muted mb-2">Raise Amount</label>
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={() => handleRaiseChange(-50)}
            className="w-8 h-8 sm:w-10 sm:h-10 bg-surface border border-border rounded-lg flex items-center justify-center hover:border-primary transition-colors"
          >
            <Minus className="w-4 h-4" />
          </button>
          <input
            type="range"
            min={currentBet + 10}
            max={playerChips}
            step={10}
            value={raiseAmount}
            onChange={(e) => setRaiseAmount(Number(e.target.value))}
            className="flex-1 h-2 bg-border rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <button
            onClick={() => handleRaiseChange(50)}
            className="w-8 h-8 sm:w-10 sm:h-10 bg-surface border border-border rounded-lg flex items-center justify-center hover:border-primary transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <div className="flex justify-between text-xs text-text-muted mt-2">
          <span>Min: {currentBet + 10} OKB</span>
          <span>Max: {playerChips} OKB</span>
        </div>
      </div>
    </div>
  );
}