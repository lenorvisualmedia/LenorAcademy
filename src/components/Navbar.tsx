import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Sparkles, Home, Info, Award, LayoutGrid, ChevronDown, BookOpen } from 'lucide-react';
import { ACADEMY_INFO } from '../data/academyData';
import { COURSE_ROUTES } from '../data/courseRoutes';
import { PillNav } from './PillNav';
import { PillButton } from './PillButton';
import { KineticMobileMenu } from './KineticMobileMenu';

interface NavbarProps {
  onOpenEnrol: () => void;
  onOpenBrochure?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnrol, onOpenBrochure }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [coursesMenuOpen, setCoursesMenuOpen] = useState(false);
  const coursesDropdownRef = React.useRef<HTMLDivElement>(null);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const isAdminPage = location.pathname.startsWith('/admin');
  const isCoursePage = location.pathname.startsWith('/courses/');
  
  // On home page, navbar stays completely hidden until the hero video has played (or skip clicked)
  const [heroCompleted, setHeroCompleted] = useState(() => !isHomePage);
  const [showNav, setShowNav] = useState(() => !isHomePage);

  useEffect(() => {
    if (!isHomePage) {
      setShowNav(true);
      setHeroCompleted(true);
      return;
    }

    // Always reset on Home page mount or navigation back to Home
    (window as any).__heroVideoCompleted = false;
    setHeroCompleted(false);
    setShowNav(false);

    const handleHeroDone = () => {
      (window as any).__heroVideoCompleted = true;
      setHeroCompleted(true);
      setShowNav(true);
    };

    const handleHeroReset = () => {
      (window as any).__heroVideoCompleted = false;
      setHeroCompleted(false);
      setShowNav(false);
    };

    window.addEventListener('lenor-hero-completed', handleHeroDone);
    window.addEventListener('lenor-hero-reset', handleHeroReset);

    let ticking = false;
    const checkHeroScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const isDone = (window as any).__heroVideoCompleted;
          // Only show nav on home page if video completed or scrolled down past the hero viewport
          if (!isDone && window.scrollY < window.innerHeight * 0.7) {
            setShowNav(false);
            setHeroCompleted(false);
          } else {
            setShowNav(true);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', checkHeroScroll, { passive: true });

    return () => {
      window.removeEventListener('lenor-hero-completed', handleHeroDone);
      window.removeEventListener('lenor-hero-reset', handleHeroReset);
      window.removeEventListener('scroll', checkHeroScroll);
    };
  }, [isHomePage, location.key]);

  // Close mobile drawer and courses dropdown on route navigation
  useEffect(() => {
    setMobileMenuOpen(false);
    setCoursesMenuOpen(false);
  }, [location.pathname]);

  // Close mobile drawer and courses dropdown on Escape key or outside click
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setCoursesMenuOpen(false);
      }
    };
    const handleOutsideClick = (e: MouseEvent) => {
      if (coursesDropdownRef.current && !coursesDropdownRef.current.contains(e.target as Node)) {
        setCoursesMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const courseNavItems = [
    { label: 'Media Master Programme (MMP)', duration: '1 Year', href: `/courses/${COURSE_ROUTES[0].slug}` },
    { label: 'Visual Media Production (VMP)', duration: '6 Months', href: `/courses/${COURSE_ROUTES[1].slug}` },
    { label: 'Media Design & Editing', duration: '6 Months', href: `/courses/${COURSE_ROUTES[2].slug}` },
    { label: 'Graphic Designing Course', duration: '3 Months', href: `/courses/${COURSE_ROUTES[3].slug}` },
    { label: 'Video Editing Course', duration: '3 Months', href: `/courses/${COURSE_ROUTES[4].slug}` },
    { label: 'Photography Course', duration: '2 Months', href: `/courses/${COURSE_ROUTES[5].slug}` },
    { label: 'Videography Crash Course', duration: '6 Days', href: `/courses/${COURSE_ROUTES[6].slug}` },
    { label: 'Drone Pilot Course', duration: '5 Days', href: `/courses/${COURSE_ROUTES[7].slug}` },
  ];

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Facilities', href: '/facilities' },
    { label: 'Placement', href: '/placement' },
    { label: 'Events', href: '/events' },
    { label: 'Blog', href: '/blog' },
    { label: 'Campaigns', href: '/campaigns' },
    { label: 'Success Stories', href: '/success-stories' },
    { label: 'Careers', href: '/careers' },
  ];

  const isNavVisible = !isHomePage || heroCompleted;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
        isAdminPage
          ? 'h-12 flex items-center bg-black/95 backdrop-blur-md border-b border-white/5 opacity-100 translate-y-0 pointer-events-auto'
          : `py-2.5 pt-[max(0.625rem,env(safe-area-inset-top))] ${
              !isNavVisible
                ? 'opacity-0 pointer-events-none -translate-y-full'
                : (showNav || mobileMenuOpen)
                  ? 'opacity-100 translate-y-0 pointer-events-auto bg-black/95 backdrop-blur-md shadow-2xl'
                  : 'opacity-100 translate-y-0 pointer-events-auto bg-transparent shadow-none'
            }`
      }`}
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 py-1 flex items-center justify-between gap-4">
        {/* Brand Logo in Top-Left — always visible */}
        <Link 
          to="/" 
          className="flex items-center gap-2.5 font-extrabold text-[13px] tracking-[0.05em] text-white hover:opacity-90 transition-opacity shrink-0"
        >
          <img 
            src="/assets/brand/lenor-logo-mark.webp" 
            alt="Lenor Academy Logo" 
            className="h-6 w-auto object-contain brightness-105 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/assets/brand/Lenor_OG_Logo_Master_File.webp';
            }}
          />
          <span className="tracking-[0.06em] font-black uppercase text-sm sm:text-base text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            {ACADEMY_INFO.name}
          </span>
        </Link>

        {!isAdminPage && (
          <>
            {/* Desktop Navigation Links — PillNav + Courses Dropdown */}
            <div
              className={`hidden lg:flex items-center justify-center gap-2 transition-all duration-500 ${
                showNav
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 -translate-y-2 pointer-events-none'
              }`}
            >
              <PillNav
                items={navLinks}
                activeHref={location.pathname}
                linkComponent={Link}
                theme="dark"
                size="sm"
                itemStyle="plain"
                hoverEffect="fill"
                indicator="dot"
                surface="solid"
                barColor="rgba(24, 24, 28, 0.75)"
                highlightColor="#ffffff"
                intro={false}
              />

              <div
                ref={coursesDropdownRef}
                className="relative"
                onMouseEnter={() => setCoursesMenuOpen(true)}
                onMouseLeave={() => setCoursesMenuOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setCoursesMenuOpen((prev) => !prev)}
                  aria-expanded={coursesMenuOpen}
                  aria-haspopup="true"
                  className={`h-9 px-3.5 rounded-full text-xs font-medium tracking-wide flex items-center gap-1.5 transition-all duration-200 cursor-pointer ${
                    isCoursePage || coursesMenuOpen
                      ? 'bg-white text-black font-semibold shadow-sm'
                      : 'bg-[rgba(24,24,28,0.75)] text-[rgba(244,244,245,0.78)] hover:text-white hover:bg-[rgba(36,36,42,0.9)]'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Courses</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      coursesMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {coursesMenuOpen && (
                  <div className="absolute right-0 top-full pt-2 w-72 z-50">
                    <div className="rounded-2xl bg-[#0e0e12]/95 backdrop-blur-xl border border-white/10 shadow-[0_18px_50px_rgba(0,0,0,0.75)] p-2">
                      <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">
                        All Programmes
                      </div>
                      <ul className="space-y-0.5 list-none p-0 m-0">
                        {courseNavItems.map((course) => {
                          const active = location.pathname === course.href;
                          return (
                            <li key={course.href}>
                              <Link
                                to={course.href}
                                onClick={() => setCoursesMenuOpen(false)}
                                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs transition-colors ${
                                  active
                                    ? 'bg-white text-black font-bold'
                                    : 'text-neutral-200 hover:bg-white/10 hover:text-white'
                                }`}
                              >
                                <span className="truncate">{course.label}</span>
                                <span
                                  className={`text-[10px] shrink-0 px-1.5 py-0.5 rounded-full ${
                                    active
                                      ? 'bg-black/10 text-black'
                                      : 'bg-white/5 text-neutral-400'
                                  }`}
                                >
                                  {course.duration}
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Actions (Brochure & Enrol) — appear after hero scroll animation */}
            <div
              className={`hidden sm:flex items-center gap-3 transition-all duration-500 shrink-0 ${
                showNav
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 -translate-y-2 pointer-events-none'
              }`}
            >
              {onOpenBrochure && (
                <button
                  onClick={onOpenBrochure}
                  className="text-[11px] font-bold tracking-wider uppercase text-neutral-400 hover:text-white px-3 py-2 transition-colors flex items-center gap-1"
                >
                  Brochure
                </button>
              )}
              <button
                onClick={onOpenEnrol}
                className="inline-flex items-center justify-center gap-1.5 px-4 h-9 rounded-full bg-white text-black font-extrabold text-[11px] tracking-wider uppercase hover:bg-neutral-200 transition-all duration-300 shadow-md hover:scale-105 active:scale-95"
              >
                <Sparkles className="w-3.5 h-3.5 text-black" />
                <span>Enrol Now</span>
              </button>
            </div>

            {/* Mobile top-right Menu pill — labeled so it is never missed */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white hover:bg-white/20 transition-all duration-300 focus:outline-none active:scale-95 cursor-pointer ${
                showNav || mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
              }`}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span className="text-[11px] font-extrabold uppercase tracking-wider">
                {mobileMenuOpen ? 'Close' : 'Menu'}
              </span>
            </button>
          </>
        )}
      </div>

      {/* Floating Bottom App-Style Dock for Mobile */}
      {!isAdminPage && typeof document !== 'undefined' && createPortal(
        <nav
          aria-label="Mobile quick navigation"
          className={`lg:hidden fixed bottom-0 left-0 right-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 pointer-events-none transition-all duration-500 ${
            isNavVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="pointer-events-auto max-w-md mx-auto rounded-2xl bg-neutral-950/95 backdrop-blur-xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.75)] px-2 py-1.5 grid grid-cols-5 items-center gap-1">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition-colors ${
                location.pathname === '/' && !mobileMenuOpen
                  ? 'text-white bg-white/10 font-bold'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Home className="w-4 h-4" />
              <span className="text-[10px] mt-0.5 tracking-tight">Home</span>
            </Link>

            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition-colors ${
                location.pathname === '/about' && !mobileMenuOpen
                  ? 'text-white bg-white/10 font-bold'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Info className="w-4 h-4" />
              <span className="text-[10px] mt-0.5 tracking-tight">About</span>
            </Link>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEnrol();
              }}
              className="flex flex-col items-center justify-center py-1.5 rounded-xl bg-white text-black font-black shadow-md active:scale-95 transition-transform cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-black" />
              <span className="text-[10px] mt-0.5 uppercase tracking-wider">Enrol</span>
            </button>

            <Link
              to="/placement"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition-colors ${
                location.pathname === '/placement' && !mobileMenuOpen
                  ? 'text-white bg-white/10 font-bold'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Award className="w-4 h-4" />
              <span className="text-[10px] mt-0.5 tracking-tight">Placed</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition-colors cursor-pointer ${
                mobileMenuOpen
                  ? 'text-amber-300 bg-amber-500/15 font-bold'
                  : 'text-neutral-400 hover:text-white'
              }`}
              aria-label="Open all pages menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <LayoutGrid className="w-4 h-4" />}
              <span className="text-[10px] mt-0.5 tracking-tight">
                {mobileMenuOpen ? 'Close' : 'More'}
              </span>
            </button>
          </div>
        </nav>,
        document.body
      )}

      {/* Kinetic Full-Screen Animated Mobile Navigation Drawer */}
      {!isAdminPage && (
        <KineticMobileMenu
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          navLinks={navLinks}
          courseLinks={courseNavItems}
          onOpenEnrol={onOpenEnrol}
          onOpenBrochure={onOpenBrochure}
          currentPath={location.pathname}
        />
      )}
    </header>
  );
};

