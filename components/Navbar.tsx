'use client';

import { useState, useEffect, useCallback } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useSound } from './SoundContext';
import { useCart } from './CartContext';
import Image from 'next/image';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Story', href: '#story' },
  { label: 'Collection', href: '#collection' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { playHoverSound, playClickSound } = useSound();
  const { openCart, itemCount: cartItemCount } = useCart();
  const pathname = usePathname();
  const router = useRouter();

  // Setup Intersection Observer for active nav links
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    );

    // After a slight delay to ensure DOM is ready
    const timeout = setTimeout(() => {
      NAV_LINKS.forEach((link) => {
        const el = document.querySelector(link.href);
        if (el) observer.observe(el);
      });
    }, 500);

    return () => {
      clearTimeout(timeout);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Check initial scroll position
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const scrollToTop = useCallback(() => {
    if (pathname !== '/') {
      router.push('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setMenuOpen(false);
  }, [pathname, router]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      
      if (pathname !== '/') {
        router.push(`/${href}`);
        setMenuOpen(false);
        playClickSound();
        return;
      }

      const target = document.querySelector(href) as HTMLElement;
      if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
      playClickSound();
      setMenuOpen(false);
    },
    [playClickSound, pathname, router]
  );

  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => !prev);
  }, []);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          {/* Logo - Prepared for official mascot */}
          <button className="navbar-logo" onClick={scrollToTop} aria-label="Home">
            <div className="navbar-logo-image-wrapper">
              <Image 
                src="/mascot-placeholder.svg" 
                alt="Gugu Gaga Mascot" 
                width={40} 
                height={40} 
                className="navbar-logo-img"
              />
            </div>
            <div className="navbar-logo-text-stack">
              <span className="navbar-logo-main">Gugu Gaga</span>
              <span className="navbar-logo-sub">Penguin</span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <ul className="nav-links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`nav-link ${activeSection === link.href ? 'nav-link--active' : ''}`}
                  onClick={(e) => handleNavClick(e, link.href)}
                  onMouseEnter={playHoverSound}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Actions */}
          <div className="navbar-actions">
            {/* Cart Icon */}
            <button 
              className="navbar-cart" 
              aria-label="Shopping cart"
              onClick={openCart}
              onMouseEnter={playHoverSound}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              {cartItemCount > 0 && (
                <span className="cart-badge">{cartItemCount}</span>
              )}
            </button>

            {/* Shop Now CTA */}
            <a 
              href="#collection" 
              className="navbar-cta" 
              onClick={(e) => handleNavClick(e, '#collection')}
              onMouseEnter={playHoverSound}
            >
              Shop Now
            </a>

            {/* Hamburger Menu Toggle */}
            <button
              className={`navbar-hamburger ${menuOpen ? 'open' : ''}`}
              onClick={toggleMenu}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <span className="hamburger-line hamburger-line-1" />
              <span className="hamburger-line hamburger-line-2" />
              <span className="hamburger-line hamburger-line-3" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`mobile-menu-overlay ${menuOpen ? 'open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-menu-content">
          <ul className="mobile-nav-links">
            {NAV_LINKS.map((link, index) => (
              <li key={link.href} style={{ transitionDelay: `${index * 0.06 + 0.15}s` }}>
                <a
                  href={link.href}
                  className={`mobile-nav-link ${activeSection === link.href ? 'mobile-nav-link--active' : ''}`}
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#collection"
            className="mobile-menu-cta"
            onClick={(e) => handleNavClick(e, '#collection')}
          >
            Shop Now
          </a>
        </div>
      </div>
    </>
  );
}
