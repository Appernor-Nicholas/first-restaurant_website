import React from 'react';
import { BRAND } from '../appContent';

export function AboutPage() {
  return (
    <main>
      <section className="py-24 text-center bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border-b border-[#3a3a3a]">
        <h1 className="text-[#d4af37] font-serif text-5xl mb-4">About {BRAND.name}</h1>
        <p className="text-[#b0b0b0] text-[1.2rem]">A Legacy of Culinary Excellence</p>
      </section>

      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="text-center mb-24">
            <h2 className="text-center text-4xl font-serif text-[#d4af37] mb-8">Our Story</h2>
            <p className="text-[#b0b0b0] max-w-[800px] mx-auto leading-[1.8] mb-6">
              Ans reserve was founded in 2010 by Chef Philippe Laurent, a visionary culinary master who dreamed of creating
              a dining destination that would transcend the ordinary.
            </p>
            <p className="text-[#b0b0b0] max-w-[800px] mx-auto leading-[1.8]">
              Over the past decade, we have welcomed thousands of distinguished guests from around the world.
              Our commitment to perfection extends beyond the plate—it encompasses every detail of the dining experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
            <div className="p-8 rounded-xl border border-[rgba(212,175,55,0.1)] bg-gradient-to-br from-[rgba(212,175,55,0.05)] to-[rgba(212,175,55,0.02)] transition hover:border-[#d4af37] hover:-translate-y-1">
              <h3 className="text-[#d4af37] text-[1.5rem] mb-4 font-serif">🏆 Awards & Recognition</h3>
              <ul className="text-[#b0b0b0]">
                <li className="mb-2 pl-6 relative before:content-['✓'] before:absolute before:left-0 before:text-[#d4af37]">Michelin Star 2023-2026</li>
                <li className="mb-2 pl-6 relative before:content-['✓'] before:absolute before:left-0 before:text-[#d4af37]">Best Fine Dining Restaurant - Culinary Awards</li>
                <li className="mb-2 pl-6 relative before:content-['✓'] before:absolute before:left-0 before:text-[#d4af37]">Top 50 Restaurants Worldwide</li>
                <li className="pl-6 relative before:content-['✓'] before:absolute before:left-0 before:text-[#d4af37]">Wine Spectator Grand Award</li>
              </ul>
            </div>
            <div className="p-8 rounded-xl border border-[rgba(212,175,55,0.1)] bg-gradient-to-br from-[rgba(212,175,55,0.05)] to-[rgba(212,175,55,0.02)] transition hover:border-[#d4af37] hover:-translate-y-1">
              <h3 className="text-[#d4af37] text-[1.5rem] mb-4 font-serif">👨‍🍳 Our Team</h3>
              <p className="text-[#b0b0b0] text-[0.95rem] leading-[1.8]">
                Our kitchen is led by Chef Philippe Laurent, supported by a team of world-class sous chefs and culinary artisans.
              </p>
            </div>
            <div className="p-8 rounded-xl border border-[rgba(212,175,55,0.1)] bg-gradient-to-br from-[rgba(212,175,55,0.05)] to-[rgba(212,175,55,0.02)] transition hover:border-[#d4af37] hover:-translate-y-1">
              <h3 className="text-[#d4af37] text-[1.5rem] mb-4 font-serif">🌱 Philosophy</h3>
              <p className="text-[#b0b0b0] text-[0.95rem] leading-[1.8]">
                We source the finest ingredients from sustainable suppliers worldwide.
              </p>
            </div>
            <div className="p-8 rounded-xl border border-[rgba(212,175,55,0.1)] bg-gradient-to-br from-[rgba(212,175,55,0.05)] to-[rgba(212,175,55,0.02)] transition hover:border-[#d4af37] hover:-translate-y-1">
              <h3 className="text-[#d4af37] text-[1.5rem] mb-4 font-serif">✨ Ambiance</h3>
              <p className="text-[#b0b0b0] text-[0.95rem] leading-[1.8]">
                Our dining room features curated artwork, soft lighting, and intimate acoustics.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[rgba(212,175,55,0.1)] bg-gradient-to-br from-[rgba(212,175,55,0.05)] to-[rgba(212,175,55,0.02)] p-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <img
                  className="w-full rounded-xl shadow-[0_20px_40px_rgba(212,175,55,0.1)]"
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
                  alt="Chef Philippe Laurent"
                />
              </div>
              <div>
                <h2 className="text-center md:text-left text-4xl font-serif text-[#d4af37] mb-8">Chef Philippe Laurent</h2>
                <div className="text-[#b0b0b0] leading-[1.8]">
                  <p className="mb-4">
                    Chef Philippe Laurent is an internationally acclaimed culinary innovator with over 30 years of experience in fine dining.
                  </p>
                  <p>
                    His cooking philosophy centers on respect for ingredients, precision in execution, and the belief that great food should evoke emotion.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="py-24">
            <h2 className="text-center text-4xl font-serif text-[#d4af37] mb-16">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { icon: '🎯', title: 'Excellence', text: 'We pursue perfection in every aspect of our restaurant, from cuisine to service to ambiance.' },
                { icon: '🌿', title: 'Sustainability', text: 'Committed to ethical sourcing and environmental responsibility in all our operations.' },
                { icon: '❤️', title: 'Passion', text: 'We love what we do, and that passion translates into every dish we create.' },
                { icon: '👥', title: 'Hospitality', text: 'Your comfort and satisfaction are our highest priorities. We treat every guest like family.' },
              ].map((v) => (
                <div key={v.title} className="text-center p-8 rounded-xl border border-[rgba(212,175,55,0.1)] bg-gradient-to-br from-[rgba(212,175,55,0.05)] to-[rgba(212,175,55,0.02)] transition hover:border-[#d4af37] hover:scale-[1.05] hover:shadow-[0_10px_30px_rgba(212,175,55,0.1)]">
                  <div className="text-[2.5rem] mb-4">{v.icon}</div>
                  <h3 className="text-[#d4af37] text-[1.5rem] mb-4 font-serif">{v.title}</h3>
                  <p className="text-[#b0b0b0] text-[0.9rem]">{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

