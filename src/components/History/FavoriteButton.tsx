'use client';

interface FavoriteButtonProps {
  isFavorite: boolean;
  onClick: () => void;
  size?: 'sm' | 'md' | 'lg';
}

export const FavoriteButton = ({
  isFavorite,
  onClick,
  size = 'md'
}: FavoriteButtonProps) => {
  const sizeClasses = {
    sm: 'w-8 h-8 text-base',
    md: 'w-10 h-10 text-xl',
    lg: 'px-6 py-6 text-2xl'
  };

  const baseClasses = size === 'lg'
    ? 'rounded-3xl'
    : 'rounded-full';

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`${sizeClasses[size]} ${baseClasses} flex items-center justify-center transition-all hover:scale-105 active:scale-95 ${
        isFavorite
          ? 'bg-red-50 text-red-500 border border-red-100 hover:bg-red-100'
          : 'bg-gray-50 text-gray-400 border border-gray-100 hover:bg-gray-100 hover:text-red-400'
      }`}
    >
      {isFavorite ? '❤️' : '🤍'}
    </button>
  );
};
