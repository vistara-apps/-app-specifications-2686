import { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import GameLobby from './components/GameLobby';
import PokerTable from './components/PokerTable';
import { Gamepad2, Users, Trophy } from 'lucide-react';

function App() {
  const { isConnected } = useAccount();
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'lobby' | 'active' | 'tournaments'>('lobby');

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-border bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-primary">
                <Gamepad2 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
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

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {!isConnected ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-primary mb-6">
              <Gamepad2 className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold mb-3">Welcome to Farcaster Poker</h2>
            <p className="text-text-muted mb-6 max-w-md text-sm sm:text-base">
              Connect your wallet to start playing provably fair poker on X Layer with instant payouts and Farcaster integration.
            </p>
            <ConnectButton />
          </div>
        ) : activeGame ? (
          <PokerTable gameId={activeGame} onLeave={() => setActiveGame(null)} />
        ) : (
          <>
            {/* Navigation Tabs */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
              <button
                onClick={() => setActiveTab('lobby')}
                className={`flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-lg transition-all whitespace-nowrap ${
                  activeTab === 'lobby'
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-surface text-text-muted hover:bg-surface/80'
                }`}
              >
                <Users className="w-4 h-4" />
                <span className="text-sm sm:text-base">Game Lobby</span>
              </button>
              <button
                onClick={() => setActiveTab('active')}
                className={`flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-lg transition-all whitespace-nowrap ${
                  activeTab === 'active'
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-surface text-text-muted hover:bg-surface/80'
                }`}
              >
                <Gamepad2 className="w-4 h-4" />
                <span className="text-sm sm:text-base">Active Games</span>
              </button>
              <button
                onClick={() => setActiveTab('tournaments')}
                className={`flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-lg transition-all whitespace-nowrap ${
                  activeTab === 'tournaments'
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-surface text-text-muted hover:bg-surface/80'
                }`}
              >
                <Trophy className="w-4 h-4" />
                <span className="text-sm sm:text-base">Tournaments</span>
              </button>
            </div>

            {/* Content */}
            {activeTab === 'lobby' && <GameLobby onJoinGame={setActiveGame} />}
            {activeTab === 'active' && (
              <div className="text-center py-12 sm:py-20">
                <Gamepad2 className="w-12 h-12 sm:w-16 sm:h-16 text-text-muted mx-auto mb-4" />
                <p className="text-text-muted text-sm sm:text-base">No active games</p>
              </div>
            )}
            {activeTab === 'tournaments' && (
              <div className="text-center py-12 sm:py-20">
                <Trophy className="w-12 h-12 sm:w-16 sm:h-16 text-text-muted mx-auto mb-4" />
                <p className="text-text-muted text-sm sm:text-base">Tournaments coming soon</p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;