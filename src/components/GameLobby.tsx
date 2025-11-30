import { useState } from 'react';
import { Users, Coins, Clock, Play } from 'lucide-react';

interface Game {
  id: string;
  name: string;
  buyIn: string;
  players: number;
  maxPlayers: number;
  status: 'waiting' | 'in-progress';
  pot: string;
}

interface GameLobbyProps {
  onJoinGame: (gameId: string) => void;
}

export function GameLobby({ onJoinGame }: GameLobbyProps) {
  const [games] = useState<Game[]>([
    {
      id: '1',
      name: 'Beginner Table',
      buyIn: '0.1 OKB',
      players: 3,
      maxPlayers: 6,
      status: 'waiting',
      pot: '0.3 OKB',
    },
    {
      id: '2',
      name: 'High Rollers',
      buyIn: '1.0 OKB',
      players: 5,
      maxPlayers: 8,
      status: 'in-progress',
      pot: '5.0 OKB',
    },
    {
      id: '3',
      name: 'Quick Play',
      buyIn: '0.05 OKB',
      players: 2,
      maxPlayers: 4,
      status: 'waiting',
      pot: '0.1 OKB',
    },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-semibold">Game Lobby</h2>
          <p className="text-text-muted text-sm sm:text-base">Choose a table and start playing</p>
        </div>
        <button className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-primary to-accent rounded-lg font-medium hover:opacity-90 transition-opacity glow-primary">
          Create New Table
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {games.map((game) => (
          <div
            key={game.id}
            className="bg-surface border border-border rounded-lg p-4 sm:p-6 hover:border-primary/50 transition-colors"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
              <div>
                <h3 className="text-lg sm:text-xl font-semibold mb-1">{game.name}</h3>
                <div className="flex items-center gap-2 text-text-muted text-sm">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      game.status === 'waiting' ? 'bg-success' : 'bg-accent'
                    }`}
                  />
                  {game.status === 'waiting' ? 'Waiting for players' : 'In progress'}
                </div>
              </div>
              <div className="flex items-center gap-2 bg-bg px-3 py-1.5 rounded-md">
                <Coins className="w-4 h-4 text-accent" />
                <span className="font-medium">{game.buyIn}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-bg rounded-md p-3">
                <div className="flex items-center gap-2 text-text-muted text-sm mb-1">
                  <Users className="w-4 h-4" />
                  Players
                </div>
                <div className="text-lg font-semibold">
                  {game.players}/{game.maxPlayers}
                </div>
              </div>
              <div className="bg-bg rounded-md p-3">
                <div className="flex items-center gap-2 text-text-muted text-sm mb-1">
                  <Coins className="w-4 h-4" />
                  Pot
                </div>
                <div className="text-lg font-semibold">{game.pot}</div>
              </div>
            </div>

            <button
              onClick={() => onJoinGame(game.id)}
              disabled={game.status === 'in-progress'}
              className="w-full px-4 py-3 bg-primary rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4" />
              {game.status === 'waiting' ? 'Join Game' : 'Spectate'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}