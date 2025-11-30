interface CommunityCardsProps {
  cards: string[];
}

export function CommunityCards({ cards }: CommunityCardsProps) {
  return (
    <div className="flex gap-2 sm:gap-3">
      {cards.map((card, index) => (
        <div
          key={index}
          className="w-12 h-16 sm:w-16 sm:h-24 bg-white rounded-md shadow-xl flex items-center justify-center text-black text-lg sm:text-2xl font-bold animate-[slideIn_0.3s_ease-out] border-2 border-gray-200"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          {card}
        </div>
      ))}
      {[...Array(5 - cards.length)].map((_, index) => (
        <div
          key={`empty-${index}`}
          className="w-12 h-16 sm:w-16 sm:h-24 bg-surface/50 border-2 border-dashed border-border rounded-md"
        />
      ))}
    </div>
  );
}