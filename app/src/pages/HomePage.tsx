import React from 'react';
import { BRAND } from '../appContent';

export function HomePage() {
  return (
    <main>
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a]">
        <div className="absolute inset-0 opacity-50" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(212,175,55,0.1) 0%, rgba(26,26,26,0.9) 100%)',
          }}
        />

        <div className="relative z-10 animate-[fadeInUp_1s_ease-out] px-4">
          <h1 className="font-serif text-[#d4af37] text-[5rem] md:text-[3.25rem] tracking-[3px] drop-shadow-[2px_2px_20px_rgba(212,175,55,0.3)]">
            {BRAND.name}
          </h1>
          <p className="text-[#b0b0b0] text-[1.5rem] md:text-[1.1rem] mb-16 font-light tracking-[1px]">
            Where Elegance Meets Culinary Excellence
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-6 bg-gradient-to-r from-[#d4af37] to-[#e5c158] text-[#1a1a1a] font-semibold rounded-md uppercase tracking-[1px] shadow-[0_10px_30px_rgba(212,175,55,0.2)] hover:translate-y-[-3px] hover:shadow-[0_15px_40px_rgba(212,175,55,0.3)] transition"
          >
            Reserve Your Table
          </a>
        </div>
      </section>

      <section className="py-24 bg-[#2a2a2a]">
        <div className="max-w-[1200px] mx-auto px-4">
          <h2 className="text-center relative text-[2.5rem] mb-16 text-[#d4af37] font-serif after:content-[''] after:absolute after:left-1/2 after:translate-x-[-50%] after:bottom-0 after:w-[100px] after:h-[2px] after:bg-gradient-to-r after:from-transparent after:via-[#d4af37] after:to-transparent">
            Our Signature Experience
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '🍽️', title: 'Premium Cuisine', text: 'Crafted by world-class chefs using the finest ingredients' },
              { icon: '🍇', title: 'Curated Wines', text: 'Exclusive selection from the world\'s finest vineyards' },
              { icon: '✨', title: 'Ambiance', text: 'Elegant atmosphere designed for unforgettable moments' },
              { icon: '👨‍🍳', title: 'Expertise', text: 'Trained staff dedicated to perfecting your experience' },
            ].map((f) => (
              <div
                key={f.title}
                className="text-center p-8 rounded-xl border border-[rgba(212,175,55,0.1)] bg-gradient-to-br from-[rgba(212,175,55,0.05)] to-[rgba(212,175,55,0.02)] hover:border-[#d4af37] hover:-translate-y-2 transition cursor-pointer"
              >
                <div className="text-5xl mb-4 inline-block">{f.icon}</div>
                <h3 className="text-[#d4af37] text-[1.5rem] mb-4">{f.title}</h3>
                <p className="text-[#b0b0b0]">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#1a1a1a]">
        <div className="max-w-[1200px] mx-auto px-4">
          <h2 className="text-center text-[2.5rem] mb-16 text-[#d4af37] font-serif">
            Our Culinary Creations
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="relative overflow-hidden rounded-xl h-[300px] cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.3)]"
              >
                <img
                  src={
                    [
                      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop',
                      'https://images.unsplash.com/photo-1546668946-bfb92df1dd1f?w=500&h=500&fit=crop',
                      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop',
                      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&h=500&fit=crop',
                      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop',
                      'https://images.unsplash.com/photo-1495195134373-f1a38b00b324?w=500&h=500&fit=crop',
                    ][i - 1]
                  }
                  alt={`Dish ${i}`}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.1] hover:rotate-[1deg]"
                />
                <div className="absolute inset-0 bg-[rgba(212,175,55,0.2)] opacity-0 hover:opacity-100 transition backdrop-blur-[5px] flex items-center justify-center">
                  <p className="text-[#d4af37] text-[1.5rem] font-semibold text-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                    {[
                      'Pan-Seared Scallops',
                      'Prime Ribeye Steak',
                      'Lobster Bisque',
                      'Chocolate Soufflé',
                      'Truffle Pasta',
                      'Champagne Selection',
                    ][i - 1]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#2a2a2a]">
        <div className="max-w-[1200px] mx-auto px-4">
          <h2 className="text-center text-[2.5rem] mb-16 text-[#d4af37] font-serif">Guest Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { stars: '★★★★★', text: '"An absolutely magnificent dining experience. Every detail was perfected, from the ambiance to the exquisite flavors."', author: 'Sarah Mitchell' },
              { stars: '★★★★★', text: '"Lumière redefined my expectations for fine dining. The chefs are true artists and the service is impeccable."', author: 'James Richardson' },
              { stars: '★★★★★', text: '"A culinary journey like no other. The wine pairing was exceptional and every course was a masterpiece."', author: 'Emma Laurent' },
            ].map((t, idx) => (
              <div
                key={idx}
                className="p-8 rounded-xl border-l-4 border-[#d4af37] bg-gradient-to-br from-[rgba(212,175,55,0.05)] to-[rgba(212,175,55,0.02)] transition hover:translate-x-2 hover:shadow-[0_10px_30px_rgba(212,175,55,0.1)] relative"
              >
                <div className="text-[#d4af37] text-[1.2rem] mb-4 tracking-[2px]">{t.stars}</div>
                <p className="italic text-white mb-4">{t.text}</p>
                <p className="text-[#d4af37] font-semibold">— {t.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-black/50 border-t border-[#3a3a3a] py-24 mt-24">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div>
              <h4 className="text-[#d4af37] text-[1.1rem] mb-2 font-semibold">{BRAND.name}</h4>
              <p className="text-[#b0b0b0] text-[0.9rem]">Experience luxury dining at its finest</p>
            </div>
            <div>
              <h4 className="text-[#d4af37] text-[1.1rem] mb-2 font-semibold">Hours</h4>
              <p className="text-[#b0b0b0] text-[0.9rem]">Lunch: 12:00 PM - 2:30 PM</p>
              <p className="text-[#b0b0b0] text-[0.9rem]">Dinner: 6:00 PM - 11:00 PM</p>
            </div>
            <div>
              <h4 className="text-[#d4af37] text-[1.1rem] mb-2 font-semibold">Contact</h4>
              <p className="text-[#b0b0b0] text-[0.9rem]">📞 {BRAND.phone}</p>
              <p className="text-[#b0b0b0] text-[0.9rem]">📧 {BRAND.email}</p>
            </div>
            <div>
              <h4 className="text-[#d4af37] text-[1.1rem] mb-2 font-semibold">Follow Us</h4>
              <div className="flex gap-4 flex-wrap">
                <a className="text-[#d4af37] hover:underline" href="/">Instagram</a>
                <a className="text-[#d4af37] hover:underline" href="/">Facebook</a>
                <a className="text-[#d4af37] hover:underline" href="/">Twitter</a>
              </div>
            </div>
          </div>
          <div className="text-center text-[#b0b0b0] text-[0.85rem] border-t border-[#3a3a3a] pt-8">
            <p>&copy; 2026 {BRAND.name}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

