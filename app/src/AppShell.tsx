import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

import { BRAND } from './appContent';

type NavItem = { to: string; label: string };

const navItems: NavItem[] = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  useLocation();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-nav-root]')) return;
      setMenuOpen(false);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-black/95 backdrop-blur border-b border-[#3a3a3a] py-6">
        <div className="mx-auto max-w-[1200px] px-4 flex items-center justify-between" data-nav-root>
          <div className="flex items-center font-bold tracking-[2px] text-2xl">
            <span className="text-[#d4af37] uppercase font-serif">{BRAND.name}</span>
          </div>

          <button
            id="hamburger"
            aria-label="Open navigation"
            className={`md:hidden flex flex-col gap-1 ${menuOpen ? 'hamburger-active' : ''}`}
            onClick={() => setMenuOpen((s) => !s)}
          >
            <span className="w-[25px] h-[3px] bg-[#d4af37] rounded" />
            <span className="w-[25px] h-[3px] bg-[#d4af37] rounded" />
            <span className="w-[25px] h-[3px] bg-[#d4af37] rounded" />
          </button>

          <ul
            id="navMenu"
            className={`md:flex md:items-center md:gap-8 md:static md:flex-row absolute md:bg-transparent bg-[#1a1a1a] w-full left-0 transition-all border-t border-[#3a3a3a] md:border-t-0 ${menuOpen ? 'top-[70px]' : 'top-[-200%]'}`}
          >
            {navItems.map((item) => (
              <li key={item.to} className="text-center md:text-left py-6 md:py-0">
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `nav-link relative inline-block px-2 md:px-0 ${isActive ? 'text-[#d4af37]' : 'text-white'} md:text-[1rem]`
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {children}
    </div>
  );
}

