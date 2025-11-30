import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

interface ActionPanelProps {
  onAction: (action: 'fold' | 'call' | 'raise', amount?: number) => void;
  currentBet: number;
  playerChips: number;
}

export default function ActionPanel({ onAction, currentBet, playerChips }: ActionPanelProps) {
  const [raiseAmount, setRaiseAmount] = useState(currentBet * 2);

  const handleRaise = () => {
    if (raiseAmount <= playerChips) {
      onAction('raise', raiseAmount);
    }
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-4 sm:p-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-4">
        <button
          onClick={() => onAction('fold')}
          className="py-3 bg-error/20 text-error border border-error/50 rounded-lg hover:bg-error/30 transition-all font-medium"
        >
          Fold
        </button>
        <button
          onClick={() => onAction('call')}
          className="py-3 bg-success/20 text-success border border-success/50 rounded-lg hover:bg-success/30 transition-all font-medium"
        >
          Call {currentBet}
        </button>
        <button
          onClick={handleRaise}
          className="py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all font-medium"
        >
          Raise
        </button>
      </div>

      {/* Raise Amount Slider */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-muted">Raise Amount</span>
          <span className="font-semibold">{raiseAmount} OKB</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setRaiseAmount(Math.max(currentBet, raiseAmount - 10))}
            className="p-2 bg-bg border border-border rounded-lg hover:bg-surface transition-all"
          >
            <Minus className="w-4 h-4" />
          </button>
          <input
            type="range"
            min={currentBet}
            max={playerChips}
            step="10"
            value={raiseAmount}
            onChange={(e) => setRaiseAmount(Number(e.target.value))}
            className="flex-1 h-2 bg-bg rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <button
            onClick={() => setRaiseAmount(Math.min(playerChips, raiseAmount + 10))}
            className="p-2 bg-bg border border-border rounded-lg hover:bg-surface transition-all"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setRaiseAmount(currentBet * 2)}
            className="px-3 py-1 text-xs bg-bg border border-border rounded hover:bg-surface transition-all"
          >
            2x
          </button>
          <button
            onClick={() => setRaiseAmount(currentBet * 3)}
            className="px-3 py-1 text-xs bg-bg border border-border rounded hover:bg-surface transition-all"
          >
            3x
          </button>
          <button
            onClick={() => setRaiseAmount(Math.floor(playerChips / 2))}
            className="px-3 py-1 text-xs bg-bg border border-border rounded hover:bg-surface transition-all"
          >
            Half Pot
          </button>
          <button
            onClick={() => setRaiseAmount(playerChips)}
            className="px-3 py-1 text-xs bg-bg border border-border rounded hover:bg-surface transition-all"
          >
            All In
          </button>
        </div>
      </div>
    </div>
  );
}