import { Trophy, Award, Star, Crown } from 'lucide-react';

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: 'trophy' | 'award' | 'star' | 'crown';
  unlocked: boolean;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export function Achievements() {
  const achievements: Achievement[] = [
    {
      id: '1',
      name: 'First Win',
      description: 'Win your first poker game',
      icon: 'trophy',
      unlocked: true,
      rarity: 'common',
    },
    {
      id: '2',
      name: 'Royal Flush',
      description: 'Get a royal flush',
      icon: 'crown',
      unlocked: false,
      rarity: 'legendary',
    },
    {
      id: '3',
      name: 'High Roller',
      description: 'Win a game with 10+ OKB buy-in',
      icon: 'star',
      unlocked: true,
      rarity: 'rare',
    },
    {
      id: '4',
      name: 'Tournament Champion',
      description: 'Win a tournament',
      icon: 'award',
      unlocked: false,
      rarity: 'epic',
    },
  ];

  const getIcon = (icon: string) => {
    switch (icon) {
      case 'trophy':
        return Trophy;
      case 'award':
        return Award;
      case 'star':
        return Star;
      case 'crown':
        return Crown;
      default:
        return Trophy;
    }
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common':
        return 'from-gray-500 to-gray-600';
      case 'rare':
        return 'from-blue-500 to-blue-600';
      case 'epic':
        return 'from-purple-500 to-purple-600';
      case 'legendary':
        return 'from-accent to-primary';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-semibold mb-2">Achievements</h2>
        <p className="text-text-muted text-sm sm:text-base">
          Unlock achievements and mint them as NFTs on X Layer
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {achievements.map((achievement) => {
          const Icon = getIcon(achievement.icon);
          return (
            <div
              key={achievement.id}
              className={`bg-surface border rounded-lg p-4 sm:p-6 transition-all ${
                achievement.unlocked
                  ? 'border-primary glow-primary'
                  : 'border-border opacity-60'
              }`}
            >
              <div
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br ${getRarityColor(
                  achievement.rarity
                )} flex items-center justify-center mb-4 mx-auto ${
                  achievement.unlocked ? 'glow-primary' : ''
                }`}
              >
                <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-center mb-2">
                {achievement.name}
              </h3>
              <p className="text-text-muted text-center text-xs sm:text-sm mb-4">
                {achievement.description}
              </p>
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    achievement.rarity === 'legendary'
                      ? 'bg-gradient-to-r from-accent to-primary text-white'
                      : achievement.rarity === 'epic'
                      ? 'bg-purple-500/20 text-purple-400'
                      : achievement.rarity === 'rare'
                      ? 'bg-blue-500/20 text-blue-400'
                      : 'bg-gray-500/20 text-gray-400'
                  }`}
                >
                  {achievement.rarity.toUpperCase()}
                </span>
                {achievement.unlocked && (
                  <button className="text-xs px-3 py-1 bg-primary rounded-full hover:bg-primary/90 transition-colors">
                    Mint NFT
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}