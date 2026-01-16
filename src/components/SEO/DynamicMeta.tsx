'use client';

// In Next.js App Router, metadata is typically handled at the page level
// using generateMetadata or the metadata export.
// This component is kept for compatibility but may be replaced with
// Next.js native metadata handling in the future.

interface DynamicMetaProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  mealName?: string;
  prepTime?: number;
  difficulty?: string;
}

// Generate SEO-optimized title with meal idea keywords
const generateTitle = (mealName?: string) => {
  if (mealName) {
    return `${mealName} - Quick Meal Idea | AI Meal Recommendation`;
  }
  return "Meal Ideas Generator | Quick Meal Ideas & AI Meal Recommendations";
};

// Generate SEO-optimized description with target keywords
const generateDescription = (mealName?: string, prepTime?: number, difficulty?: string) => {
  if (mealName) {
    const timeText = prepTime ? `Ready in ${prepTime} minutes.` : '';
    const difficultyText = difficulty ? `${difficulty} difficulty.` : '';
    return `${mealName} - a perfect meal idea for today. ${timeText} ${difficultyText} Get more quick meal ideas and healthy meal prep ideas with our AI meal recommendation tool.`.trim();
  }
  return "Need meal ideas? Get instant AI-powered meal recommendations based on your mood, ingredients & time. Quick meal ideas, healthy meal prep ideas, chicken meal ideas - one perfect answer, no decision fatigue.";
};

export const DynamicMeta = ({
  title,
  mealName,
  prepTime,
  difficulty,
}: DynamicMetaProps) => {
  // In Next.js App Router, we use document.title for client-side updates
  // This is a simplified approach - full SEO is handled by page-level metadata
  const finalTitle = title || generateTitle(mealName);

  if (typeof document !== 'undefined') {
    document.title = finalTitle;
  }

  // Note: For proper SEO, use generateMetadata in your page.tsx
  // This component only updates the visible title for UX purposes
  return null;
};
