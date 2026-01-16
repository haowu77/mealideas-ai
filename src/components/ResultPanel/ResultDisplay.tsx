'use client';

import { useTranslation } from '@/lib/i18n';
import { Recommendation } from '@/types';
import { EMOTIONAL_TAGS } from '@/lib/constants';
import { InitialFeedback } from '@/types/history';
import { FeedbackRating } from '../FeedbackRating';

interface ResultDisplayProps {
  recommendation: Recommendation;
  isImageLoading?: boolean;
  onShare: () => void;
  onToggleFavorite?: () => void;
  isFavorite?: boolean;
  onFeedback?: (rating: InitialFeedback) => void;
  currentFeedback?: InitialFeedback;
}

export const ResultDisplay = ({
  recommendation,
  isImageLoading,
  onShare,
  onToggleFavorite,
  isFavorite,
  onFeedback,
  currentFeedback,
}: ResultDisplayProps) => {
  const { t } = useTranslation('results');

  // Check if this is a lazy mode recommendation (has emotional tags)
  const hasEmotionalContent =
    recommendation.emotionalTags && recommendation.emotionalTags.length > 0;

  // Use emotional steps if available, otherwise fall back to regular steps
  const displaySteps = recommendation.emotionalSteps || recommendation.steps;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <p className="text-lg md:text-xl font-bold text-gray-400 mb-2 text-center tracking-tight uppercase">
        {t('resultCard.stopThinking')}
      </p>
      <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 text-center tracking-tight">
        {t('resultCard.yourMealIdea', 'Your Meal Idea')}
      </h1>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Hero Section - Image, Shimmer Loading, or Emoji Fallback */}
        {recommendation.image ? (
          <div className="h-48 md:h-64 relative">
            <img
              src={recommendation.image}
              alt={recommendation.mealName}
              className="w-full h-full object-cover"
              fetchPriority="high"
              decoding="async"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>
        ) : isImageLoading ? (
          <div className="h-48 md:h-64 relative bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden">
            {/* Shimmer animation */}
            <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex flex-col items-center gap-2 text-gray-400">
                <svg className="w-8 h-8 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-sm font-medium">{t('resultCard.generatingImage', 'AI generating image...')}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-28 flex items-center justify-center text-5xl bg-gradient-to-br from-orange-400 via-yellow-400 to-orange-500">
            🍳🥗🍝
          </div>
        )}

        <div className="p-6">
          {/* Tags - Emotional tags first if available, then functional tags */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {/* Emotional Tags (lazy mode) - displayed prominently */}
            {hasEmotionalContent &&
              recommendation.emotionalTags?.map((tagLabel, idx) => {
                const tagConfig = EMOTIONAL_TAGS.find((tag) => tag.label === tagLabel);
                return (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700"
                  >
                    {tagConfig?.emoji || '✨'} {tagLabel}
                  </span>
                );
              })}

            {/* Functional tags - only show if no emotional tags */}
            {!hasEmotionalContent && (
              <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-green-100 text-green-600">
                {t('resultCard.homeChef')}
              </span>
            )}

            {/* Keep cuisine only if no emotional tags */}
            {!hasEmotionalContent && recommendation.cuisine && (
              <span className="px-2.5 py-1 rounded-full bg-purple-50 text-purple-600 text-[10px] font-bold">
                {recommendation.cuisine}
              </span>
            )}

            {/* Always show prep time and difficulty */}
            {recommendation.prepTime && (
              <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold">
                {recommendation.prepTime} {t('resultCard.mins')}
              </span>
            )}
            {recommendation.difficulty && (
              <span
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                  recommendation.difficulty === 'Easy'
                    ? 'bg-green-50 text-green-600'
                    : recommendation.difficulty === 'Medium'
                      ? 'bg-yellow-50 text-yellow-600'
                      : 'bg-red-50 text-red-600'
                }`}
              >
                {recommendation.difficulty}
              </span>
            )}

            {/* Hide servings and calories in emotional mode - they break the vibe */}
            {!hasEmotionalContent && recommendation.servings && (
              <span className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 text-[10px] font-bold">
                {t('resultCard.servings', { count: recommendation.servings })}
              </span>
            )}
            {!hasEmotionalContent && recommendation.calories && (
              <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-600 text-[10px] font-bold">
                {recommendation.calories} {t('resultCard.cal')}
              </span>
            )}
          </div>

          {/* Meal Name */}
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-2 leading-tight tracking-tight">
            {recommendation.mealName}
          </h2>

          {/* Agent Voice - Emotional Acknowledgement */}
          {recommendation.agentVoice?.emotionalAcknowledgement && (
            <div className="mb-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border-l-4 border-purple-400">
              <p className="text-sm text-purple-900 font-medium leading-relaxed">
                💭 {recommendation.agentVoice.emotionalAcknowledgement}
              </p>
            </div>
          )}

          {/* Emotional Description (lazy mode) */}
          {hasEmotionalContent && recommendation.emotionalDescription && (
            <p className="text-base text-gray-600 font-medium mb-4 leading-relaxed">
              {recommendation.emotionalDescription}
            </p>
          )}

          {/* Context Reason (lazy mode) or Regular Reason */}
          <p className="text-base text-gray-500 font-medium italic mb-5 pl-3 border-l-3 border-orange-400">
            &quot;{hasEmotionalContent && recommendation.contextReason ? recommendation.contextReason : recommendation.reason}&quot;
          </p>

          {/* Agent Voice - Decision Process */}
          {recommendation.agentVoice?.decisionProcess && (
            <div className="mb-5 p-4 bg-orange-50 rounded-xl border-l-4 border-orange-400">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-black text-orange-600 uppercase tracking-wider">
                  🤔 {t('resultCard.whyIChoseThis')}
                </span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed font-medium">
                {recommendation.agentVoice.decisionProcess}
              </p>
            </div>
          )}

          {/* Agent Voice - Comparison Reasoning */}
          {recommendation.agentVoice?.comparisonReasoning &&
           recommendation.agentVoice.comparisonReasoning.length > 0 && (
            <div className="mb-6 p-4 bg-blue-50 rounded-xl border-l-4 border-blue-400">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-black text-blue-600 uppercase tracking-wider">
                  ⚡ {t('resultCard.whyThisBeatsAlternatives')}
                </span>
              </div>
              <ul className="space-y-2">
                {recommendation.agentVoice.comparisonReasoning.map((reason, idx) => {
                  const [advantage, ...comparisonParts] = reason.split(':');
                  const comparison = comparisonParts.join(':').trim();
                  return (
                    <li key={idx} className="flex gap-3 text-sm items-start">
                      <span className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-sm">
                        {idx + 1}
                      </span>
                      <div className="flex-1">
                        <span className="font-bold text-blue-700">{advantage}:</span>{' '}
                        <span className="text-gray-700">{comparison}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {/* Ingredients & Steps */}
          <div className="grid md:grid-cols-2 gap-4 mb-5">
            {/* Ingredients */}
            {recommendation.ingredients && recommendation.ingredients.length > 0 && (
              <div>
                <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                  {t('resultCard.ingredients')}
                </h4>
                <div className="bg-gray-50 rounded-xl p-3">
                  <ul className="space-y-1">
                    {recommendation.ingredients.map((ing, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                        <span className="text-orange-500 text-xs">•</span>
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Steps - use emotionalSteps if available */}
            {displaySteps && displaySteps.length > 0 && (
              <div id="cooking-steps">
                <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                  {hasEmotionalContent ? t('resultCard.yourJourney') : t('resultCard.steps')}
                </h4>
                <div className="space-y-2">
                  {displaySteps.map((step, idx) => (
                    <div
                      key={idx}
                      className={`flex gap-2 p-2 rounded-lg text-sm ${
                        hasEmotionalContent
                          ? 'bg-gradient-to-r from-purple-50 to-orange-50'
                          : 'bg-orange-50'
                      }`}
                    >
                      <span
                        className={`flex-shrink-0 w-5 h-5 text-white rounded-full flex items-center justify-center font-bold text-xs ${
                          hasEmotionalContent
                            ? 'bg-gradient-to-r from-purple-500 to-orange-500'
                            : 'bg-orange-500'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <p className="text-gray-700 leading-snug">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={() => {
                const stepsEl = document.getElementById('cooking-steps');
                if (stepsEl) {
                  stepsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  stepsEl.classList.add('ring-2', 'ring-orange-400', 'ring-offset-2');
                  setTimeout(() => stepsEl.classList.remove('ring-2', 'ring-orange-400', 'ring-offset-2'), 2000);
                }
              }}
              className="w-full py-4 bg-orange-500 text-white rounded-xl font-black text-lg hover:bg-orange-600 transition-all flex items-center justify-center gap-2 shadow-lg shadow-orange-200"
            >
              {t('resultCard.startCooking')}
            </button>

            <div className="flex gap-2">
              <button
                onClick={onShare}
                className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition-all flex items-center justify-center gap-2 text-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                {t('resultCard.shareButton')}
              </button>

              {onToggleFavorite && (
                <button
                  onClick={onToggleFavorite}
                  className={`py-3 px-4 rounded-xl font-bold transition-all flex items-center justify-center ${
                    isFavorite
                      ? 'bg-red-50 text-red-500 border border-red-100'
                      : 'bg-gray-100 text-gray-400 hover:text-red-400'
                  }`}
                >
                  {isFavorite ? '❤️' : '🤍'}
                </button>
              )}
            </div>
          </div>

          {/* Feedback Rating */}
          {onFeedback && (
            <div className="mt-4">
              <FeedbackRating
                onFeedback={onFeedback}
                currentRating={currentFeedback}
              />
            </div>
          )}

          {/* Agent Voice - Confidence Statement */}
          {recommendation.agentVoice?.confidenceStatement && (
            <div className="mt-6 p-5 bg-gradient-to-r from-orange-500 to-pink-500 rounded-2xl text-center shadow-lg">
              <p className="text-white font-black text-lg leading-relaxed">
                ✨ {recommendation.agentVoice.confidenceStatement}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 text-center text-gray-300 text-[10px] font-bold uppercase tracking-[0.3em]">
        {t('resultCard.decisionEliminated')}
      </div>
    </div>
  );
};
