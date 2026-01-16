import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Easy Dinner Ideas - Quick & Simple Meals | MEAL.AI",
  description:
    "Tired of deciding what to cook? Get personalized easy dinner ideas based on your mood and ingredients. No more endless scrolling - just one perfect meal recommendation.",
  keywords: [
    "easy dinner ideas",
    "simple dinner recipes",
    "quick dinner ideas",
    "weeknight dinners",
    "easy meals",
    "30 minute meals",
  ],
  openGraph: {
    title: "Easy Dinner Ideas - Quick & Simple Meals | MEAL.AI",
    description:
      "Get personalized easy dinner ideas based on your mood. No more decision fatigue.",
    url: "https://mealideas.ai/easy-dinner-ideas",
  },
  alternates: {
    canonical: "https://mealideas.ai/easy-dinner-ideas",
  },
};

// FAQ Schema for SEO
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What are some easy dinner ideas for tonight?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Some popular easy dinner ideas include: one-pan chicken and vegetables, pasta with garlic butter sauce, sheet pan fajitas, stir-fry with whatever vegetables you have, and simple rice bowls. MEAL.AI can recommend the perfect easy dinner based on your specific mood and available ingredients.",
      },
    },
    {
      "@type": "Question",
      name: "How can I decide what easy dinner to make?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Instead of scrolling through hundreds of recipes, use MEAL.AI to get ONE personalized recommendation. Simply tell us your mood (tired, busy, comfort-seeking) and any ingredients you have, and our AI picks the perfect easy dinner for you.",
      },
    },
    {
      "@type": "Question",
      name: "What makes a dinner recipe easy?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Easy dinner recipes typically have: 10 or fewer ingredients, 30 minutes or less prep and cook time, simple techniques that don't require special skills, and use common pantry staples. MEAL.AI filters for these criteria automatically.",
      },
    },
  ],
};

export default function EasyDinnerIdeasPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-pink-50">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">🍽️</span>
              <span className="font-black text-xl text-gray-900">MEAL.AI</span>
            </Link>
            <Link
              href="/"
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-4 py-2 rounded-full text-sm transition-colors"
            >
              Get My Meal Idea
            </Link>
          </div>
        </header>

        {/* Hero Section */}
        <section className="pt-32 pb-16 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
              Easy Dinner Ideas
              <span className="block text-orange-500 mt-2">
                Without the Decision Fatigue
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Stop scrolling through endless recipes. Tell us your mood, and
              our AI recommends exactly ONE perfect easy dinner. No options, no
              stress, just eat.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-full text-lg transition-all hover:scale-105 shadow-lg shadow-orange-500/30"
            >
              <span>Get My Easy Dinner Idea</span>
              <span>→</span>
            </Link>
          </div>
        </section>

        {/* Problem Section */}
        <section className="py-16 px-4 bg-white">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              The Problem with Finding Easy Dinner Ideas
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 bg-red-50 rounded-2xl">
                <div className="text-3xl mb-4">😵</div>
                <h3 className="font-bold text-gray-900 mb-2">
                  Too Many Options
                </h3>
                <p className="text-gray-600">
                  Pinterest shows 1000+ recipes. Your brain freezes. You order
                  takeout instead.
                </p>
              </div>
              <div className="p-6 bg-red-50 rounded-2xl">
                <div className="text-3xl mb-4">⏰</div>
                <h3 className="font-bold text-gray-900 mb-2">Time Wasted</h3>
                <p className="text-gray-600">
                  Average person spends 30+ minutes just deciding what to cook.
                  That's time you could be eating.
                </p>
              </div>
              <div className="p-6 bg-red-50 rounded-2xl">
                <div className="text-3xl mb-4">🤯</div>
                <h3 className="font-bold text-gray-900 mb-2">
                  Decision Fatigue
                </h3>
                <p className="text-gray-600">
                  After a long day, the last thing you need is another decision
                  to make.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              How MEAL.AI Solves This
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 bg-green-50 rounded-2xl text-center">
                <div className="text-4xl mb-4">1️⃣</div>
                <h3 className="font-bold text-gray-900 mb-2">
                  Tell Us Your Mood
                </h3>
                <p className="text-gray-600">
                  Tired? Busy? Craving comfort? We understand.
                </p>
              </div>
              <div className="p-6 bg-green-50 rounded-2xl text-center">
                <div className="text-4xl mb-4">🤖</div>
                <h3 className="font-bold text-gray-900 mb-2">AI Decides</h3>
                <p className="text-gray-600">
                  Our AI picks ONE perfect easy dinner for you.
                </p>
              </div>
              <div className="p-6 bg-green-50 rounded-2xl text-center">
                <div className="text-4xl mb-4">🍽️</div>
                <h3 className="font-bold text-gray-900 mb-2">Just Cook</h3>
                <p className="text-gray-600">
                  No more browsing. No more deciding. Just start cooking.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Easy Dinners */}
        <section className="py-16 px-4 bg-white">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Popular Easy Dinner Categories
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  emoji: "🍝",
                  title: "One-Pot Pastas",
                  desc: "Everything cooks in one pot. Minimal cleanup.",
                },
                {
                  emoji: "🥘",
                  title: "Sheet Pan Dinners",
                  desc: "Throw everything on a pan. Oven does the work.",
                },
                {
                  emoji: "🥗",
                  title: "15-Minute Bowls",
                  desc: "Quick assembly, maximum flavor, healthy too.",
                },
                {
                  emoji: "🍳",
                  title: "Breakfast for Dinner",
                  desc: "Eggs, pancakes, bacon. Quick and satisfying.",
                },
                {
                  emoji: "🌮",
                  title: "Taco Night",
                  desc: "Simple protein + toppings = happy family.",
                },
                {
                  emoji: "🍜",
                  title: "Quick Stir-Fry",
                  desc: "Use whatever veggies you have. Ready in 20 mins.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl"
                >
                  <span className="text-3xl">{item.emoji}</span>
                  <div>
                    <h3 className="font-bold text-gray-900">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqSchema.mainEntity.map((faq, i) => (
                <details
                  key={i}
                  className="bg-white rounded-xl p-6 shadow-sm group"
                >
                  <summary className="font-bold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                    {faq.name}
                    <span className="text-orange-500 group-open:rotate-180 transition-transform">
                      ▼
                    </span>
                  </summary>
                  <p className="mt-4 text-gray-600">
                    {faq.acceptedAnswer.text}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 bg-orange-500">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to End Decision Fatigue?
            </h2>
            <p className="text-orange-100 mb-8 text-lg">
              Get your personalized easy dinner idea in seconds. No signup
              required.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-white text-orange-500 font-bold px-8 py-4 rounded-full text-lg transition-all hover:scale-105 shadow-lg"
            >
              <span>Get My Easy Dinner Idea</span>
              <span>→</span>
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 bg-gray-900 text-gray-400">
          <div className="container mx-auto max-w-4xl text-center">
            <p className="text-sm">
              © {new Date().getFullYear()} MEAL.AI - AI-Powered Meal
              Recommendations
            </p>
            <div className="flex justify-center gap-4 mt-4 text-sm">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <Link href="/quick-dinner-ideas" className="hover:text-white">
                Quick Dinner Ideas
              </Link>
              <Link href="/what-to-eat" className="hover:text-white">
                What to Eat
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
