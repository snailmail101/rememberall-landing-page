'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Ensure page loads at the top on mobile
    window.scrollTo(0, 0);
  }, []);

  const handleWaitlistClick = () => {
    // Scroll to waitlist form
    const formSection = document.getElementById('waitlist-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F3FAE1]">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-brand text-[#141B41]">rememberall</div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-[#141B41] font-medium hover:text-[#806D40] transition-colors">Features</a>
              <a href="#how-it-works" className="text-[#141B41] font-medium hover:text-[#806D40] transition-colors">How It Works</a>
              <a href="#about" className="text-[#141B41] font-medium hover:text-[#806D40] transition-colors">About</a>
              <button className="bg-[#DB5461] text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer">
                Coming Soon
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden flex flex-col gap-1"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="w-6 h-0.5 bg-[#141B41] rounded"></span>
              <span className="w-6 h-0.5 bg-[#141B41] rounded"></span>
              <span className="w-6 h-0.5 bg-[#141B41] rounded"></span>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 flex flex-col gap-4 pb-4">
              <a href="#features" className="text-[#141B41] font-medium">Features</a>
              <a href="#how-it-works" className="text-[#141B41] font-medium">How It Works</a>
              <a href="#about" className="text-[#141B41] font-medium">About</a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#8DA9C4] to-[#141B41] py-24 md:py-32">
        <div className="container mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="text-center md:text-left">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight text-white">
                The details you capture become the connections you keep.
              </h1>
              <p className="text-xl mb-4 opacity-95 text-white">
                Voice-first personal CRM that helps you capture and memorize the people who matter.
              </p>
              <p className="text-lg mb-8 opacity-90 text-white">
                Speak naturally about the people you meet. AI organizes it. You remember what matters.
              </p>
              <button
                onClick={handleWaitlistClick}
                className="bg-[#DB5461] text-white px-10 py-4 rounded-full text-lg font-bold hover:shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                Join the Waitlist
              </button>
              <p className="mt-4 text-white opacity-90 text-sm">
                Launching in the App Store in 8 weeks
              </p>
            </div>
            <div className="flex justify-center">
              <Image
                src="/rolodex.jpg"
                alt="Colorful rolodex representing contact management"
                width={600}
                height={600}
                className="w-full max-w-md rounded-2xl shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-[#141B41]">
            The problem with remembering people
          </h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center p-8">
              <div className="text-5xl mb-6">📝</div>
              <h3 className="text-2xl font-bold mb-4 text-[#141B41]">Taking notes feels like work</h3>
              <p className="text-[#806D40]">
                Typing details after meetings is friction-heavy and often gets skipped.
              </p>
            </div>
            <div className="text-center p-8">
              <div className="text-5xl mb-6">📱</div>
              <h3 className="text-2xl font-bold mb-4 text-[#141B41]">Contacts don&apos;t stick</h3>
              <p className="text-[#806D40]">
                Even when you save information, it doesn&apos;t become remembered knowledge.
              </p>
            </div>
            <div className="text-center p-8">
              <div className="text-5xl mb-6">🗂️</div>
              <h3 className="text-2xl font-bold mb-4 text-[#141B41]">CRMs focus on storage, not memory</h3>
              <p className="text-[#806D40]">
                Existing tools help you store data, but not actually remember people.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 bg-[#F3FAE1]">
        <div className="container mx-auto px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#141B41] text-center">
              Your personal memory assistant
            </h2>
            <p className="text-lg mb-8 text-[#806D40] text-center">
              Rememberall meets you in your natural moment. Walking to your car after a meeting? Just speak naturally about who you met. Our AI structures the information and helps you actually remember it through smart quizzes.
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <div className="w-6 h-6 bg-[#8DA9C4] text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">✓</div>
                <span className="text-[#141B41]">Voice-first capture in under 2 minutes</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-6 h-6 bg-[#8DA9C4] text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">✓</div>
                <span className="text-[#141B41]">AI automatically organizes details</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-6 h-6 bg-[#8DA9C4] text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">✓</div>
                <span className="text-[#141B41]">Spaced repetition to move info to long-term memory</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="container mx-auto px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-[#141B41]">
            How it works
          </h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-[#8DA9C4] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-2xl font-bold mb-4 text-[#141B41]">Speak naturally</h3>
              <p className="text-[#806D40]">
                Record a quick voice memo about someone you met. No typing, no friction. Just talk like you&apos;re telling a friend.
              </p>
            </div>
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-[#8DA9C4] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-2xl font-bold mb-4 text-[#141B41]">AI structures it</h3>
              <p className="text-[#806D40]">
                Our AI extracts the important details - names, personal info, professional context, and follow-ups - automatically.
              </p>
            </div>
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-[#8DA9C4] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-2xl font-bold mb-4 text-[#141B41]">Quiz yourself</h3>
              <p className="text-[#806D40]">
                Use spaced repetition quizzes to move information from stored to remembered. Actually know the people you meet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section id="about" className="py-20 bg-[#141B41]">
        <div className="container mx-auto px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-white">
            Built for relationship builders
          </h2>
          <p className="text-center text-white opacity-90 text-xl mb-12">
            Perfect for anyone who meets people regularly and wants to remember them:
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            {['Sales professionals', 'Founders', 'Recruiters', 'VCs', 'Community builders', 'Real estate agents', 'Financial advisors'].map((role) => (
              <span key={role} className="bg-[#8DA9C4] text-white px-6 py-3 rounded-full font-medium">
                {role}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features Detail */}
      <section id="features" className="py-20 bg-[#F3FAE1]">
        <div className="container mx-auto px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-[#141B41]">
            Everything you need
          </h2>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: '🎤', title: 'Voice Recording', desc: 'Capture details in under 2 minutes. No typing required. Perfect for on-the-go moments.' },
              { icon: '🤖', title: 'AI-Powered Parsing', desc: 'Automatically extracts names, details, context, and follow-ups from your natural speech.' },
              { icon: '📸', title: 'Photo Management', desc: 'Add photos to contacts to help you remember faces and make quizzes more effective.' },
              { icon: '🧠', title: 'Smart Quizzes', desc: 'Spaced repetition quizzes that adapt to your memory, ensuring you truly remember people.' },
              { icon: '🔍', title: 'Powerful Search', desc: 'Find anyone quickly by searching names and details across your entire network.' },
              { icon: '🔒', title: 'Privacy First', desc: 'Your recordings are transcribed and then deleted. We never store your audio long-term.' },
            ].map((feature) => (
              <div key={feature.title} className="text-center p-8">
                <div className="text-6xl mb-6">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-[#141B41]">{feature.title}</h3>
                <p className="text-[#806D40]">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist Form Section */}
      <section id="waitlist-form" className="py-24 bg-gradient-to-br from-[#8DA9C4] to-[#141B41]">
        <div className="container mx-auto px-8">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#141B41] text-center">
                Be among the first to remember better
              </h2>
              <p className="text-lg text-[#806D40] mb-8 text-center">
                Join the waitlist and get early access when we launch on the App Store.
              </p>

              {/* Mailchimp Embedded Form */}
              <form
                action="https://josiefiguresitout.us16.list-manage.com/subscribe/post?u=12118f5cf8a6abfbc8c5af4ed&amp;id=953a238898&amp;f_id=00c91ce1f0"
                method="post"
                id="mc-embedded-subscribe-form"
                name="mc-embedded-subscribe-form"
                className="validate"
                target="_blank"
              >
                <input
                  type="text"
                  name="FNAME"
                  id="mce-FNAME"
                  placeholder="First Name (optional)"
                  className="w-full px-4 py-3 border border-[#8DA9C4] rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-[#8DA9C4] text-[#141B41]"
                />

                <input
                  type="email"
                  name="EMAIL"
                  id="mce-EMAIL"
                  placeholder="Email Address *"
                  className="required email w-full px-4 py-3 border border-[#8DA9C4] rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-[#8DA9C4] text-[#141B41]"
                  required
                />

                {/* Mailchimp response divs */}
                <div id="mce-responses" className="clear foot">
                  <div className="response" id="mce-error-response" style={{ display: 'none' }}></div>
                  <div className="response" id="mce-success-response" style={{ display: 'none' }}></div>
                </div>

                {/* Honeypot field - real people should not fill this in */}
                <div style={{ position: 'absolute', left: '-5000px' }} aria-hidden="true">
                  <input
                    type="text"
                    name="b_12118f5cf8a6abfbc8c5af4ed_953a238898"
                    tabIndex={-1}
                    defaultValue=""
                  />
                </div>

                {/* Tags field */}
                <input type="hidden" name="tags" value="2238582" />

                <button
                  type="submit"
                  name="subscribe"
                  id="mc-embedded-subscribe"
                  className="w-full bg-[#DB5461] text-white px-6 py-4 rounded-full text-lg font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  Join Waitlist
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#141B41] py-16">
        <div className="container mx-auto px-8">
          <div className="mb-12">
            <div className="text-2xl font-brand text-white mb-4">rememberall</div>
            <p className="text-[#8DA9C4]">
              The details you capture become the connections you keep.
            </p>
          </div>
          <div className="border-t border-white/10 pt-8">
            <p className="text-white opacity-60 text-center">
              &copy; 2026 rememberall. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
