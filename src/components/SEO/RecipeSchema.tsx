'use client';

import { Recommendation } from '@/types';

interface RecipeSchemaProps {
  recommendation: Recommendation;
}

export const RecipeSchema = ({ recommendation }: RecipeSchemaProps) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recommendation.mealName,
    description: recommendation.reason || recommendation.emotionalDescription,
    image: recommendation.image || "https://mealideas.ai/og-image.png",
    prepTime: recommendation.prepTime ? `PT${recommendation.prepTime}M` : undefined,
    recipeYield: recommendation.servings ? `${recommendation.servings} servings` : undefined,
    nutrition: recommendation.calories ? {
      "@type": "NutritionInformation",
      calories: `${recommendation.calories} calories`
    } : undefined,
    recipeIngredient: recommendation.ingredients,
    recipeInstructions: (recommendation.emotionalSteps || recommendation.steps)?.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      text: step
    })),
    recipeCuisine: recommendation.cuisine,
  };

  // Remove undefined values
  const cleanSchema = JSON.parse(JSON.stringify(schema));

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(cleanSchema) }}
    />
  );
};
