import { X, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface FarcasterShareProps {
  gameId: string;
  pot: number;
  onClose: () => void;
}

export default function FarcasterShare({ gameId, pot, onClose }: FarcasterShareProps) {
  const [copied, setCopied] = useState(false);
  const shareUrl = `https://farcaster-poker.app/game/${gameId}`;
  const shareText = `🃏 Join me for poker on X Layer!\n\nCurrent pot: ${pot} OKB\nProvably fair • Instant payouts\n\n${shareUrl}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareToFarcaster = () => {
    // In production, this would integrate with Farcaster Hubs API
    const farcasterUrl = `https://warpcast.com/~/compose?text=${encodeURIComponent(shareText)}`;
    window.open(farcasterUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-surface border border-border rounded-lg p-6 max-w-md w-full">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Share to Farcaster</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-bg rounded-lg transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Preview */}
          <div className="bg-bg border border-border rounded-lg p-4">
            <div className="text-sm whitespace-pre-wrap">{shareText}</div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={handleCopy}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-bg border border-border rounded-lg hover:bg-surface transition-all"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-success" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy</span>
                </>
              )}
            </button>
            <button
              onClick={handleShareToFarcaster}
              className="flex-1 py-2.5 bg-gradient-to-r from-primary to-accent text-white rounded-lg hover:shadow-lg transition-all"
            >
              Share to Farcaster
            </button>
          </div>

          {/* Info */}
          <p className="text-xs text-text-muted text-center">
            Share this game with your Farcaster network to invite friends and grow the community!
          </p>
        </div>
      </div>
    </div>
  );
}