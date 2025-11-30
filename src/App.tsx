import { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { GameLobby } from './components/GameLobby';
import { PokerTable } from './components/PokerTable';
import { Achievements } from './components/Achievements';
import { FarcasterShare } from './components/FarcasterShare';
import { Trophy, Users, Share2 } from 'lucide-react';

type View = 'lobby' | 'game' | 'achievements';

function App() {
  const { isConnected } = useAccount();
  const [currentView, setCurrentView] = useState<View>('lobby');
  const [gameId, setGameId] = useState<string | null>(null);

  const handleJoinGame = (id: string) => {
    setGameId(id);
    setCurrentView('game');
  };

  const handleLeaveGame = () => {
    setGameId(null);
    setCurrentView('lobby');
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-border bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-primary to-accent glow-primary flex items-center justify-center">
                <Trophy className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-semibold">Farcaster Poker</h1>
                <p className="text-xs sm:text-sm text-text-muted">Provably Fair on X Layer</p>
              </div>
            </div>
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Navigation */}
      {isConnected && (
        <nav className="border-b border-border bg-surface/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex gap-2 sm:gap-4 overflow-x-auto">
              <button
                onClick={() => setCurrentView('lobby')}
                className={`px-4 sm:px-6 py-3 text-sm sm:text-base font-medium border-b-2 transition-colors whitespace-nowrap ${
                  currentView === 'lobby'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-muted hover:text-text'
                }`}
              >
                <Users className="w-4 h-4 inline mr-2" />
                Lobby
              </button>
              <button
                onClick={() => setCurrentView('achievements')}
                className={`px-4 sm:px-6 py-3 text-sm sm:text-base font-medium border-b-2 transition-colors whitespace-nowrap ${
                  currentView === 'achievements'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-muted hover:text-text'
                }`}
              >
                <Trophy className="w-4 h-4 inline mr-2" />
                Achievements
              </button>
            </div>
          </div>
        </nav>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {!isConnected ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-primary to-accent glow-primary flex items-center justify-center mb-6">
              <Trophy className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4">Welcome to Farcaster Poker</h2>
            <p className="text-text-muted mb-8 max-w-md text-sm sm:text-base">
              Play provably fair poker on X Layer with instant payouts and Farcaster social integration.
            </p>
            <ConnectButton />
          </div>
        ) : (
          <>
            {currentView === 'lobby' && <GameLobby onJoinGame={handleJoinGame} />}
            {currentView === 'game' && gameId && (
              <PokerTable gameId={gameId} onLeaveGame={handleLeaveGame} />
            )}
            {currentView === 'achievements' && <Achievements />}
          </>
        )}
      </main>

      {/* Farcaster Share Button */}
      {isConnected && <FarcasterShare />}
    </div>
  );
}

export default App;