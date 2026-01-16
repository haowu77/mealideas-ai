import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Quick Dinner Ideas - 30 Minute Meals | MEAL.AI",
  description:
    "Need dinner fast? Get AI-powered quick dinner ideas ready in 30 minutes or less. Based on your mood and what's in your fridge. One recommendation, zero stress.",
  keywords: [
    "quick dinner ideas",
    "30 minute meals",
    "fast dinner recipes",
    "quick and easy dinner",
    "weeknight dinner ideas",
    "speedy meals",
  ],
  openGraph: {
    title: "Quick Dinner Ideas - 30 Minute Meals | MEAL.AI",
    description:
      "Get AI-powered quick dinner ideas ready in 30 minutes. No endless scrolling.",
    url: "https://mealideas.ai/quick-dinner-ideas",
  },
  alternates: {
    canonical: "https://mealideas.ai/quick-dinner-ideas",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What can I make for dinner in 30 minutes?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Quick 30-minute dinner options include: stir-fries, pasta dishes, tacos, grain bowls, omelettes, and pan-seared proteins with quick sides. MEAL.AI recommends the perfect quick dinner based on your specific ingredients and energy level.",
      },
    },
    {
      "@type": "Question",
      name: "How do I plan quick dinners for busy weeknights?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Skip the planning! Use MEAL.AI daily to get ONE personalized quick dinner recommendation. Just tell us your mood and what's in your fridge, and we'll pick the perfect speedy meal for tonight.",
      },
    },
    {
      "@type": "Question",
      name: "What are the fastest healthy dinners to make?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Fast healthy dinners include: salmon with vegetables (15 mins), chicken stir-fry (20 mins), quinoa bowls (15 mins), and sheet pan dinners (25 mins). MEAL.AI can filter for healthy options that match your time constraints.",
      },
    },
  ],
};

export default function QuickDinnerIdeasPage() {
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
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span>⚡</span>
              <span>Ready in 30 minutes or less</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
              Quick Dinner Ideas
              <span className="block text-orange-500 mt-2">
                For When Time Is Short
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              No time to browse recipes? Our AI picks ONE perfect quick dinner
              based on your mood and what's in your fridge. Dinner decided in
              seconds.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-full text-lg transition-all hover:scale-105 shadow-lg shadow-orange-500/30"
            >
              <span>⚡</span>
              <span>Get My Quick Dinner Idea</span>
            </Link>
          </div>
        </section>

        {/* Time Breakdown */}
        <section className="py-16 px-4 bg-white">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              How Fast Do You Need Dinner?
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 bg-green-50 rounded-2xl text-center border-2 border-green-200">
                <div className="text-4xl font-black text-green-600 mb-2">
                  15
                </div>
                <div className="text-sm text-green-600 font-medium mb-4">
                  MINUTES
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Lightning Fast</h3>
                <p className="text-gray-600 text-sm">
                  Stir-fries, salads, sandwiches, and omelets
                </p>
              </div>
              <div className="p-6 bg-yellow-50 rounded-2xl text-center border-2 border-yellow-200">
                <div className="text-4xl font-black text-yellow-600 mb-2">
                  20
                </div>
                <div className="text-sm text-yellow-600 font-medium mb-4">
                  MINUTES
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Quick & Easy</h3>
                <p className="text-gray-600 text-sm">
                  Pasta, rice bowls, tacos, and pan-seared proteins
                </p>
              </div>
              <div className="p-6 bg-orange-50 rounded-2xl text-center border-2 border-orange-200">
                <div className="text-4xl font-black text-orange-600 mb-2">
                  30
                </div>
                <div className="text-sm text-orange-600 font-medium mb-4">
                  MINUTES
                </div>
                <h3 className="font-bold text-gray-900 mb-2">
                  Still Speedy
                </h3>
                <p className="text-gray-600 text-sm">
                  Sheet pan dinners, baked dishes, and one-pot meals
                </p>
              </div>
            </div>
            <p className="text-center text-gray-500 mt-8">
              MEAL.AI considers your time constraints when recommending the
              perfect quick dinner.
            </p>
          </div>
        </section>

        {/* Why Quick Cooking Matters */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Why Quick Dinner Ideas Matter
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="text-2xl">💰</div>
                  <div>
                    <h3 className="font-bold text-gray-900">Save Money</h3>
                    <p className="text-gray-600">
                      Quick home cooking is 3-4x cheaper than takeout or
                      delivery.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-2xl">🥗</div>
                  <div>
                    <h3 className="font-bold text-gray-900">Eat Healthier</h3>
                    <p className="text-gray-600">
                      Control ingredients and portions. No hidden calories or
                      sodium.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-2xl">😌</div>
                  <div>
                    <h3 className="font-bold text-gray-900">Less Stress</h3>
                    <p className="text-gray-600">
                      Quick meals = more time for what matters to you.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-gray-900 rounded-2xl p-8 text-white">
                <h3 className="font-bold text-xl mb-4">The MEAL.AI Advantage</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-green-400">✓</span>
                    <span>AI picks ONE perfect quick meal for you</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-400">✓</span>
                    <span>Based on your mood and energy level</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-400">✓</span>
                    <span>Uses ingredients you already have</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-400">✓</span>
                    <span>No signup, no scrolling, no stress</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Dinner Categories */}
        <section className="py-16 px-4 bg-white">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Quick Dinner Categories
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { emoji: "🍳", title: "15-Min Proteins", time: "15 min" },
                { emoji: "🥡", title: "Quick Stir-Fry", time: "15 min" },
                { emoji: "🌯", title: "Wraps & Rolls", time: "10 min" },
                { emoji: "🍝", title: "Speedy Pasta", time: "20 min" },
                { emoji: "🥗", title: "Power Bowls", time: "15 min" },
                { emoji: "🌮", title: "Taco Tuesday", time: "20 min" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl"
                >
                  <span className="text-3xl">{item.emoji}</span>
                  <div>
                    <h3 className="font-bold text-gray-900">{item.title}</h3>
                    <span className="text-sm text-orange-500 font-medium">
                      {item.time}
                    </span>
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
              Dinner in 30 Minutes Starts Now
            </h2>
            <p className="text-orange-100 mb-8 text-lg">
              Stop wasting time deciding. Get your quick dinner recommendation
              in seconds.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-white text-orange-500 font-bold px-8 py-4 rounded-full text-lg transition-all hover:scale-105 shadow-lg"
            >
              <span>⚡</span>
              <span>Get My Quick Dinner Idea</span>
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
              <Link href="/easy-dinner-ideas" className="hover:text-white">
                Easy Dinner Ideas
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
