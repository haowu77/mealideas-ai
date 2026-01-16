import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What Should I Eat? - AI Meal Decider | MEAL.AI",
  description:
    "Can't decide what to eat? Let AI choose for you! Tell us your mood and get ONE perfect meal recommendation. No more decision paralysis, no more endless scrolling.",
  keywords: [
    "what should I eat",
    "what to eat today",
    "can't decide what to eat",
    "meal decider",
    "food picker",
    "what to eat for dinner",
  ],
  openGraph: {
    title: "What Should I Eat? - AI Meal Decider | MEAL.AI",
    description:
      "Can't decide what to eat? Let AI choose ONE perfect meal for you.",
    url: "https://mealideas.ai/what-to-eat",
  },
  alternates: {
    canonical: "https://mealideas.ai/what-to-eat",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Why can't I decide what to eat?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Decision fatigue is real! After making hundreds of decisions daily, your brain gets tired. Choosing from too many food options becomes overwhelming. That's why MEAL.AI gives you exactly ONE recommendation - eliminating the paradox of choice.",
      },
    },
    {
      "@type": "Question",
      name: "How does MEAL.AI decide what I should eat?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "MEAL.AI uses AI to analyze your mood, time of day, available ingredients, and dietary preferences. It then picks ONE perfect meal that matches your current state - no options to compare, no decisions to make.",
      },
    },
    {
      "@type": "Question",
      name: "Is MEAL.AI free to use?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! MEAL.AI is completely free. No signup required. Just tell us your mood and get your personalized meal recommendation instantly.",
      },
    },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "MEAL.AI",
  description: "AI-powered meal recommendation app that eliminates decision fatigue",
  url: "https://mealideas.ai",
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  featureList: [
    "AI-powered meal recommendations",
    "Mood-based suggestions",
    "Ingredient recognition",
    "Dietary preference filters",
    "No signup required",
  ],
};

export default function WhatToEatPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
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
              Decide For Me
            </Link>
          </div>
        </header>

        {/* Hero Section */}
        <section className="pt-32 pb-16 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-6">
              What Should I Eat?
            </h1>
            <p className="text-2xl text-gray-600 mb-4">
              Let AI decide. Seriously.
            </p>
            <p className="text-lg text-gray-500 mb-8 max-w-2xl mx-auto">
              You've asked "what should I eat?" a thousand times. Today, let
              someone else answer. Our AI analyzes your mood and gives you
              exactly ONE recommendation. No options. No scrolling. Just eat.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-full text-lg transition-all hover:scale-105 shadow-lg shadow-orange-500/30"
            >
              <span>🎯</span>
              <span>Decide What I Should Eat</span>
            </Link>
          </div>
        </section>

        {/* The Problem */}
        <section className="py-16 px-4 bg-white">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
              Sound Familiar?
            </h2>
            <p className="text-gray-600 text-center mb-12">
              The daily struggle of deciding what to eat...
            </p>

            <div className="space-y-4 max-w-2xl mx-auto">
              {[
                '"I\'m hungry but nothing sounds good"',
                '"We have food at home but I don\'t know what to make"',
                '"I\'ve been scrolling recipes for 30 minutes"',
                '"Let\'s just order takeout... again"',
                '"I\'m too tired to think about food"',
              ].map((quote, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl"
                >
                  <span className="text-2xl">😩</span>
                  <p className="text-gray-700 italic">{quote}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* The Science */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              The Science of Decision Fatigue
            </h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="bg-orange-100 rounded-2xl p-8">
                  <div className="text-5xl font-black text-orange-500 mb-2">
                    35,000
                  </div>
                  <p className="text-gray-700">
                    decisions the average adult makes per day
                  </p>
                </div>
                <div className="bg-gray-100 rounded-2xl p-8 mt-4">
                  <div className="text-5xl font-black text-gray-700 mb-2">
                    226
                  </div>
                  <p className="text-gray-700">of those are about food alone</p>
                </div>
              </div>
              <div className="space-y-4">
                <p className="text-gray-600">
                  <strong className="text-gray-900">Decision fatigue</strong> is
                  why you can't decide what to eat at the end of the day. Your
                  brain is exhausted from making decisions all day long.
                </p>
                <p className="text-gray-600">
                  The{" "}
                  <strong className="text-gray-900">paradox of choice</strong>{" "}
                  makes it worse. More options = more anxiety = harder to
                  decide.
                </p>
                <p className="text-gray-600">
                  <strong className="text-orange-500">The solution?</strong>{" "}
                  Remove the choice entirely. Let AI pick ONE meal for you.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 px-4 bg-white">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              How MEAL.AI Works
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  step: "1",
                  title: "Open MEAL.AI",
                  desc: "No signup needed",
                  emoji: "🌐",
                },
                {
                  step: "2",
                  title: "Share Your Mood",
                  desc: "Tired? Busy? Craving comfort?",
                  emoji: "😌",
                },
                {
                  step: "3",
                  title: "AI Decides",
                  desc: "One perfect recommendation",
                  emoji: "🤖",
                },
                {
                  step: "4",
                  title: "Just Eat",
                  desc: "Decision eliminated",
                  emoji: "🍽️",
                },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="text-4xl mb-4">{item.emoji}</div>
                  <div className="text-xs font-bold text-orange-500 mb-1">
                    STEP {item.step}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mood States */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              We Get Every Mood
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  emoji: "😴",
                  mood: "Exhausted",
                  desc: "Low effort meals only",
                },
                {
                  emoji: "🏃",
                  mood: "Busy",
                  desc: "Fast & no-fuss options",
                },
                {
                  emoji: "🤗",
                  mood: "Comfort",
                  desc: "Warm, cozy favorites",
                },
                {
                  emoji: "🎲",
                  mood: "Random",
                  desc: "Surprise me!",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl p-6 text-center shadow-sm"
                >
                  <div className="text-4xl mb-3">{item.emoji}</div>
                  <h3 className="font-bold text-gray-900 mb-1">{item.mood}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-4 bg-white">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqSchema.mainEntity.map((faq, i) => (
                <details
                  key={i}
                  className="bg-gray-50 rounded-xl p-6 group"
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

        {/* Final CTA */}
        <section className="py-20 px-4 bg-gradient-to-br from-orange-500 to-pink-500">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-black text-white mb-4">
              So... What Should You Eat?
            </h2>
            <p className="text-white/90 mb-8 text-xl">
              Stop asking. Start eating.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-white text-orange-500 font-bold px-10 py-5 rounded-full text-xl transition-all hover:scale-105 shadow-xl"
            >
              <span>🎯</span>
              <span>Tell Me What to Eat</span>
            </Link>
            <p className="text-white/70 mt-6 text-sm">
              Free forever. No signup required.
            </p>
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
              <Link href="/easy-dinner-ideas" className="hover:text-white">
                Easy Dinner Ideas
              </Link>
              <Link href="/quick-dinner-ideas" className="hover:text-white">
                Quick Dinner Ideas
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
