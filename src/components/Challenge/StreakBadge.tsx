'use client';

// Simplified StreakBadge - Challenge feature will be implemented later
// For now, this is a placeholder that shows the challenge button

interface StreakBadgeProps {
  onClick?: () => void;
  className?: string;
}

export const StreakBadge = ({ onClick, className = '' }: StreakBadgeProps) => {
  // Challenge feature disabled for initial migration
  // Will be fully implemented in Phase 4

  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-bold transition-all bg-gray-100 text-gray-600 hover:bg-gray-200 ${className}`}
    >
      <span className="text-base">💪</span>
      <span>Challenge</span>
    </button>
  );
};
