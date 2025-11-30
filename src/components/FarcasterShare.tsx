import { useState } from 'react';
import { Share2, X } from 'lucide-react';

export function FarcasterShare() {
  const [isOpen, setIsOpen] = useState(false);
  const [shareText, setShareText] = useState('');

  const handleShare = () => {
    console.log('Sharing to Farcaster:', shareText);
    // Simulate Farcaster API call
    alert('Shared to Farcaster! 🎉');
    setIsOpen(false);
    setShareText('');
  };

  return (
    <>
      {/* Floating Share Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center glow-primary hover:scale-110 transition-transform shadow-xl z-40"
      >
        <Share2 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </button>

      {/* Share Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-surface border border-border rounded-lg p-4 sm:p-6 max-w-md w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg sm:text-xl font-semibold">Share to Farcaster</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 flex items-center justify-center hover:bg-bg rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <textarea
              value={shareText}
              onChange={(e) => setShareText(e.target.value)}
              placeholder="Share your poker highlights..."
              className="w-full bg-bg border border-border rounded-lg p-3 text-sm sm:text-base mb-4 min-h-[120px] resize-none focus:outline-none focus:border-primary"
            />
            <div className="flex gap-3">
              <button
                onClick={() => setIsOpen(false)}
                className="flex-1 px-4 py-2 bg-bg border border-border rounded-lg hover:border-primary transition-colors text-sm sm:text-base"
              >
                Cancel
              </button>
              <button
                onClick={handleShare}
                disabled={!shareText.trim()}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-primary to-accent rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
              >
                Share
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}