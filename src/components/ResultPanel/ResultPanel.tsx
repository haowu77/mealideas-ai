'use client';

import { Recommendation } from '@/types';
import { InitialFeedback } from '@/types/history';
import { EmptyState } from './EmptyState';
import { LoadingState } from './LoadingState';
import { ResultDisplay } from './ResultDisplay';
import { DynamicMeta, RecipeSchema } from '../SEO';

interface ResultPanelProps {
  hasInitialResult: boolean;
  isLoading: boolean;
  isUpdating: boolean;
  isImageLoading?: boolean;
  result: Recommendation | null;
  onShare: () => void;
  onToggleFavorite?: () => void;
  isFavorite?: boolean;
  onFeedback?: (rating: InitialFeedback) => void;
  currentFeedback?: InitialFeedback;
}

export const ResultPanel = ({
  hasInitialResult,
  isLoading,
  isUpdating,
  isImageLoading,
  result,
  onShare,
  onToggleFavorite,
  isFavorite,
  onFeedback,
  currentFeedback,
}: ResultPanelProps) => {
  return (
    <div className="w-full md:w-1/2 lg:w-7/12 md:pl-4">
      <div className="relative min-h-[400px]">
        {/* Empty State - before first result */}
        {!hasInitialResult && !isLoading && <EmptyState />}

        {/* Loading State - first load */}
        {isLoading && <LoadingState fullSize />}

        {/* Result with optional update overlay */}
        {hasInitialResult && result && (
          <div className="relative">
            {/* Dynamic SEO meta tags for sharing - keyword optimized */}
            <DynamicMeta
              mealName={result.mealName}
              prepTime={result.prepTime}
              difficulty={result.difficulty}
              image={result.image || undefined}
            />
            <RecipeSchema recommendation={result} />

            {isUpdating && <LoadingState />}
            <ResultDisplay
              recommendation={result}
              isImageLoading={isImageLoading}
              onShare={onShare}
              onToggleFavorite={onToggleFavorite}
              isFavorite={isFavorite}
              onFeedback={onFeedback}
              currentFeedback={currentFeedback}
            />
          </div>
        )}
      </div>
    </div>
  );
};
