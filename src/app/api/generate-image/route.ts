import { NextRequest, NextResponse } from 'next/server';

const IMAGE_MODEL = 'gemini-2.5-flash-image';

// Language-specific styling hints for food photography
const languageHints: Record<string, string> = {
  zh: 'Chinese cuisine style, authentic presentation, traditional plating',
  ja: 'Japanese cuisine style, minimalist plating, traditional dishware',
  ko: 'Korean cuisine style, colorful presentation, traditional banchan setup',
  en: 'Western cuisine style, restaurant-quality plating',
  es: 'Spanish/Latin cuisine style, vibrant colors, rustic presentation',
  fr: 'French cuisine style, elegant plating, fine dining presentation',
  de: 'European cuisine style, hearty portions, traditional presentation'
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { mealName, ingredients, cuisine, language = 'en' } = body as {
      mealName: string;
      ingredients?: string[];
      cuisine?: string;
      language?: string;
    };

    const apiKey = process.env.DEERAPI_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

    const styleHint = languageHints[language] || languageHints.en;

    const prompt = `Generate a photorealistic, appetizing food photography image of ${mealName}.
Style: ${styleHint}
High-end food photography, natural lighting, garnished, plated beautifully on elegant dinnerware.`;

    const response = await fetch('https://api.deerapi.com/v1/images/generations', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: IMAGE_MODEL,
        prompt: prompt,
        n: 1,
        size: '1024x1024'
      })
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('Image generation error:', response.status, error.slice(0, 500));
      return NextResponse.json(
        { error: 'Failed to generate image', imageUrl: '' },
        { status: 200 } // Return 200 with empty image to not break the flow
      );
    }

    const data = await response.json();

    // OpenAI format: data[].url or data[].b64_json
    if (data.data && Array.isArray(data.data) && data.data.length > 0) {
      const imageData = data.data[0];
      if (imageData.url) {
        return NextResponse.json({ imageUrl: imageData.url });
      }
      if (imageData.b64_json) {
        return NextResponse.json({
          imageUrl: `data:image/png;base64,${imageData.b64_json}`
        });
      }
    }

    return NextResponse.json({ imageUrl: '' });
  } catch (error) {
    console.error('Image generation API error:', error);
    return NextResponse.json(
      { error: 'Internal server error', imageUrl: '' },
      { status: 200 }
    );
  }
}
