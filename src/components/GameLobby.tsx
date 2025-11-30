import { useState } from 'react';
import { Plus, Users, Coins, Clock } from 'lucide-react';

interface GameLobbyProps {
  onJoinGame: (gameId: string) => void;
}

interface Game {
  id: string;
  name: string;
  buyIn: string;
  players: number;
  maxPlayers: number;
  blinds: string;
  status: 'waiting' | 'starting' | 'in-progress';
}

export default function GameLobby({ onJoinGame }: GameLobbyProps) {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [games] = useState<Game[]>([
    {
      id: '1',
      name: 'Quick Play Table',
      buyIn: '0.01 OKB',
      players: 3,
      maxPlayers: 6,
      blinds: '0.001/0.002',
      status: 'waiting',
    },
    {
      id: '2',
      name: 'High Stakes',
      buyIn: '0.1 OKB',
      players: 5,
      maxPlayers: 9,
      blinds: '0.01/0.02',
      status: 'starting',
    },
    {
      id: '3',
      name: 'Beginners Table',
      buyIn: '0.005 OKB',
      players: 2,
      maxPlayers: 6,
      blinds: '0.0005/0.001',
      status: 'waiting',
    },
  ]);

  return (
    <div>
      {/* Create Game Button */}
      <div className="mb-6">
        <button
          onClick={() => setShowCreateModal(true)}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg hover:shadow-lg transition-all glow-primary"
        >
          <Plus className="w-5 h-5" />
          <span>Create New Game</span>
        </button>
      </div>

      {/* Games Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {games.map((game) => (
          <div
            key={game.id}
            className="bg-surface border border-border rounded-lg p-4 sm:p-6 hover:border-primary/50 transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold mb-1">{game.name}</h3>
                <div className="flex items-center gap-2 text-sm text-text-muted">
                  <Users className="w-4 h-4" />
                  <span>{game.players}/{game.maxPlayers} Players</span>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                game.status === 'waiting' ? 'bg-success/20 text-success' :
                game.status === 'starting' ? 'bg-accent/20 text-accent' :
                'bg-text-muted/20 text-text-muted'
              }`}>
                {game.status === 'waiting' ? 'Open' :
                 game.status === 'starting' ? 'Starting' : 'In Progress'}
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-muted flex items-center gap-2">
                  <Coins className="w-4 h-4" />
                  Buy-in
                </span>
                <span className="font-medium">{game.buyIn}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-muted flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Blinds
                </span>
                <span className="font-medium">{game.blinds} OKB</span>
              </div>
            </div>

            <button
              onClick={() => onJoinGame(game.id)}
              disabled={game.status === 'in-progress'}
              className="w-full py-2.5 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            >
              {game.status === 'in-progress' ? 'In Progress' : 'Join Game'}
            </button>
          </div>
        ))}
      </div>

      {/* Create Game Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-surface border border-border rounded-lg p-6 max-w-md w-full">
            <h2 className="text-xl font-semibold mb-4">Create New Game</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-text-muted mb-2">Game Name</label>
                <input
                  type="text"
                  placeholder="My Poker Table"
                  className="w-full px-4 py-2 bg-bg border border-border rounded-lg focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm text-text-muted mb-2">Buy-in (OKB)</label>
                <input
                  type="number"
                  placeholder="0.01"
                  step="0.001"
                  className="w-full px-4 py-2 bg-bg border border-border rounded-lg focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm text-text-muted mb-2">Max Players</label>
                <select className="w-full px-4 py-2 bg-bg border border-border rounded-lg focus:outline-none focus:border-primary">
                  <option value="6">6 Players</option>
                  <option value="9">9 Players</option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 py-2.5 bg-bg border border-border rounded-lg hover:bg-surface transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowCreateModal(false);
                    onJoinGame('new-game');
                  }}
                  className="flex-1 py-2.5 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all"
                >
                  Create Game
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}