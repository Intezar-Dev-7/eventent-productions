import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  CalendarCheck,
  ChevronDown,
  Home,
  Info,
  LayoutGrid,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './SocialIcons';
import { PRIMARY_NAV_ITEMS, buildWhatsAppEnquiryUrl } from '../data/site';
import { SERVICE_CATEGORIES, getServicesByCategory } from '../data/services';

function isPointOverDarkSection(x: number, y: number): boolean {
  if (typeof document === 'undefined' || !document.elementsFromPoint) {
    return false;
  }
  const elements = document.elementsFromPoint(x, y);
  for (const el of elements) {
    if (
      el.closest('header') ||
      el.closest('nav[aria-label="Mobile navigation"]') ||
      el.hasAttribute('data-nav-chrome')
    ) {
      continue;
    }
    const flagged = el.closest('[data-nav-dark]');
    if (flagged) {
      return flagged.getAttribute('data-nav-dark') === 'true';
    }
    if (
      el.closest('footer') ||
      el.closest('section[class*="bg-[#0F2E27]"]')
    ) {
      return true;
    }
  }
  return false;
}

export function Navigation() {
  const location = useLocation();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [topOverDark, setTopOverDark] = useState(true);
  const [tabletMenuOverDark, setTabletMenuOverDark] = useState(true);
  const [bottomOverDark, setBottomOverDark] = useState(true);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [tabletMenuOpen, setTabletMenuOpen] = useState(false);
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const tabletMenuRef = useRef<HTMLDivElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const lastScrollYRef = useRef(0);

  const whatsappHref = buildWhatsAppEnquiryUrl();

  // Reset menus and reveal bar on route change
  useEffect(() => {
    setServicesOpen(false);
    setTabletMenuOpen(false);
    setHidden(false);
    lastScrollYRef.current = 0;

    const rafId = window.requestAnimationFrame(() => {
      const centerX = Math.round(window.innerWidth / 2);
      setTopOverDark(isPointOverDarkSection(centerX, 36));
      setTabletMenuOverDark(
        isPointOverDarkSection(centerX, Math.min(200, Math.round(window.innerHeight * 0.28)))
      );
      setBottomOverDark(
        isPointOverDarkSection(centerX, Math.max(0, window.innerHeight - 44))
      );
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [location.pathname]);

  // Compact top bar, update transparent contrast tone, and hide/reveal all headers on scroll
  useEffect(() => {
    lastScrollYRef.current = Math.max(0, window.scrollY);
    let ticking = false;

    const updateFromScroll = () => {
      ticking = false;
      const currentY = Math.max(0, window.scrollY);
      const nextScrolled = currentY > 36;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      const centerX = Math.round(window.innerWidth / 2);
      const nextTopDark = isPointOverDarkSection(centerX, 36);
      const nextTabletMenuDark = isPointOverDarkSection(
        centerX,
        Math.min(200, Math.round(window.innerHeight * 0.28))
      );
      const nextBottomDark = isPointOverDarkSection(
        centerX,
        Math.max(0, window.innerHeight - 44)
      );
      setTopOverDark((prev) => (prev === nextTopDark ? prev : nextTopDark));
      setTabletMenuOverDark((prev) =>
        prev === nextTabletMenuDark ? prev : nextTabletMenuDark
      );
      setBottomOverDark((prev) => (prev === nextBottomDark ? prev : nextBottomDark));

      const delta = currentY - lastScrollYRef.current;

      if (currentY <= 48) {
        setHidden((prev) => (prev ? false : prev));
        lastScrollYRef.current = currentY;
        return;
      }

      if (delta > 8) {
        setHidden((prev) => (prev ? prev : true));
        setServicesOpen((prev) => (prev ? false : prev));
        setTabletMenuOpen((prev) => (prev ? false : prev));
        lastScrollYRef.current = currentY;
      } else if (delta < -6) {
        setHidden((prev) => (prev ? false : prev));
        lastScrollYRef.current = currentY;
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close desktop dropdown & tablet menu on outside click or Escape
  useEffect(() => {
    const handlePointer = (e: MouseEvent) => {
      const target = e.target as Node;
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        setServicesOpen(false);
      }
      if (tabletMenuRef.current && !tabletMenuRef.current.contains(target)) {
        setTabletMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setTabletMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointer);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handlePointer);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  // Detect virtual keyboard on mobile so floating bottom bar stays out of the way
  useEffect(() => {
    let baseHeight = window.innerHeight;
    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        if (window.innerWidth < 768) {
          setKeyboardOpen(true);
        }
      }
    };
    const onFocusOut = () => {
      window.setTimeout(() => {
        const active = document.activeElement;
        const stillEditing =
          active &&
          (active.tagName === 'INPUT' ||
            active.tagName === 'TEXTAREA' ||
            active.tagName === 'SELECT');
        if (!stillEditing) {
          setKeyboardOpen(false);
        }
      }, 120);
    };
    const onViewportResize = () => {
      if (!window.visualViewport || window.innerWidth >= 768) {
        setKeyboardOpen(false);
        return;
      }
      const diff = baseHeight - window.visualViewport.height;
      setKeyboardOpen(diff > 150);
    };
    const onOrientation = () => {
      baseHeight = window.innerHeight;
    };

    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    window.visualViewport?.addEventListener('resize', onViewportResize);
    window.addEventListener('orientationchange', onOrientation);
    return () => {
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
      window.visualViewport?.removeEventListener('resize', onViewportResize);
      window.removeEventListener('orientationchange', onOrientation);
    };
  }, []);

  const isRouteActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  const MOBILE_TABS = [
    { key: 'about', label: 'About', shortLabel: 'About', to: '/about', icon: Info },
    { key: 'services', label: 'Services', shortLabel: 'Services', to: '/services', icon: LayoutGrid },
    { key: 'home', label: 'Home', shortLabel: 'Home', to: '/', icon: Home },
    { key: 'contact', label: 'Contact', shortLabel: 'Contact', to: '/contact', icon: Phone },
    {
      key: 'plan',
      label: 'Plan Event',
      shortLabel: 'Plan',
      to: '/plan',
      icon: CalendarCheck,
      ariaLabel: 'Plan Your Event',
    },
  ] as const;

  const mobileTabKey = (() => {
    if (isRouteActive('/about')) return 'about';
    if (isRouteActive('/services')) return 'services';
    if (location.pathname === '/') return 'home';
    if (isRouteActive('/contact')) return 'contact';
    if (isRouteActive('/plan')) return 'plan';
    return null;
  })();

  const activeMobileTabIndex = mobileTabKey
    ? MOBILE_TABS.findIndex((tab) => tab.key === mobileTabKey)
    : -1;

  const handleDropdownEnter = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setServicesOpen(true);
  };

  const handleDropdownLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setServicesOpen(false);
    }, 160);
  };

  const linkColorClass = (active: boolean) => {
    if (topOverDark) {
      return active
        ? 'text-[#FAF8F4] font-semibold'
        : 'text-[#FAF8F4]/90 hover:text-[#E8D5B5]';
    }
    return active
      ? 'text-[#0F2E27] font-semibold'
      : 'text-[#1E1E1C] hover:text-[#0F2E27]';
  };

  const mobileTabClass = (active: boolean) => {
    if (bottomOverDark) {
      return active ? 'text-[#FAF8F4]' : 'text-[#FAF8F4]/72';
    }
    return active ? 'text-[#0F2E27]' : 'text-[#3A3833]';
  };

  return (
    <>
      {/* MOBILE TOP BRAND PILL (< 768px) */}
      <div
        data-nav-chrome="true"
        className={`md:hidden fixed top-3 left-3 z-30 pointer-events-none transition-[translate,opacity] duration-250 ease-out ${
          hidden ? '-translate-y-[160%] opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <Link
          to="/"
          aria-label="Eventent Productions Home"
          tabIndex={hidden ? -1 : undefined}
          className={`glass-nav inline-flex items-center rounded-full px-3.5 py-1.5 ${
            hidden ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
        >
          <BrandLogo compact tone={topOverDark ? 'light' : 'dark'} />
        </Link>
      </div>

      {/* DESKTOP TOP FLOATING GLASS BAR (>= 1200px) */}
      <header
        aria-hidden={hidden}
        className={`nav-desktop-header fixed top-4 left-0 right-0 z-40 justify-center px-4 pointer-events-none transition-[translate,opacity] duration-250 ease-out ${
          hidden ? '-translate-y-[150%] opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <div
          className={`glass-nav flex items-center justify-between gap-4 xl:gap-6 rounded-full transition-[padding] duration-200 max-w-[calc(100vw-32px)] ${
            scrolled ? 'px-5 py-1.5' : 'px-6 py-2.5'
          } ${hidden ? 'pointer-events-none' : 'pointer-events-auto'}`}
        >
          <Link
            to="/"
            aria-label="Eventent Productions Home"
            className="shrink-0 py-1 pr-1"
          >
            <BrandLogo compact={scrolled} tone={topOverDark ? 'light' : 'dark'} />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-3.5 xl:gap-5 text-[13.5px] font-medium"
          >
            {/* Services Dropdown Trigger */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={handleDropdownEnter}
              onMouseLeave={handleDropdownLeave}
            >
              <div className="flex items-center gap-1">
                <Link
                  to="/services"
                  className={`whitespace-nowrap shrink-0 py-1.5 link-underline transition-colors ${linkColorClass(
                    isRouteActive('/services')
                  )}`}
                >
                  Services
                </Link>
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  aria-label="Toggle services menu"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  className={`p-1 rounded-full transition-colors cursor-pointer ${
                    topOverDark
                      ? 'text-[#FAF8F4]/80 hover:text-[#FAF8F4]'
                      : 'text-[#5C5952] hover:text-[#0F2E27]'
                  }`}
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      servicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="glass-dropdown absolute left-0 top-full mt-3 w-[680px] rounded-2xl p-6 shadow-xl"
                  >
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E5E0D8]">
                      <span className="font-serif text-base text-[#1E1E1C]">
                        Event Services in Goa
                      </span>
                      <Link
                        to="/services"
                        className="text-xs font-medium text-[#0F2E27] hover:underline whitespace-nowrap"
                      >
                        View all 10 services
                      </Link>
                    </div>
                    <div className="grid grid-cols-3 gap-5">
                      {SERVICE_CATEGORIES.map((category) => (
                        <div key={category.name}>
                          <p className="text-xs font-semibold tracking-wide text-[#5C5952] mb-2.5">
                            {category.name}
                          </p>
                          <ul className="space-y-1.5">
                            {getServicesByCategory(category.name).map((svc) => (
                              <li key={svc.slug}>
                                <Link
                                  to={`/services/${svc.slug}`}
                                  className={`block py-1 text-[13px] leading-snug transition-colors ${
                                    location.pathname === `/services/${svc.slug}`
                                      ? 'text-[#0F2E27] font-semibold'
                                      : 'text-[#1E1E1C] hover:text-[#0F2E27]'
                                  }`}
                                >
                                  {svc.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {PRIMARY_NAV_ITEMS.filter((item) => item.to !== '/services').map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`whitespace-nowrap shrink-0 py-1.5 link-underline transition-colors ${linkColorClass(
                  isRouteActive(item.to)
                )}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 rounded-full bg-[#0F2E27] px-4 py-2 text-[13px] font-medium text-[#FAF8F4] hover:bg-[#173B33] active:scale-[0.98] transition-all min-h-[40px] border border-[#B8935A]/45"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Enquire on WhatsApp</span>
          </a>
        </div>
      </header>

      {/* TABLET TOP FLOATING GLASS BAR + TRANSPARENT MENU (768px to 1199px) */}
      <header
        aria-hidden={hidden}
        className={`nav-tablet-header fixed top-4 left-4 right-4 z-40 justify-center pointer-events-none transition-[translate,opacity] duration-250 ease-out ${
          hidden ? '-translate-y-[150%] opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <div
          ref={tabletMenuRef}
          className={`relative w-full max-w-5xl ${
            hidden ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
        >
          <div
            className={`glass-nav flex w-full items-center justify-between gap-3 rounded-full transition-[padding] duration-200 ${
              scrolled ? 'px-4 py-1.5' : 'px-5 py-2'
            }`}
          >
            <Link
              to="/"
              onClick={() => setTabletMenuOpen(false)}
              aria-label="Eventent Productions Home"
              className="shrink-0 py-1 pr-1"
            >
              <BrandLogo compact tone={topOverDark ? 'light' : 'dark'} />
            </Link>

            <button
              type="button"
              onClick={() => setTabletMenuOpen((prev) => !prev)}
              aria-expanded={tabletMenuOpen}
              aria-controls="tablet-navigation-menu"
              aria-label={tabletMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium min-h-[42px] transition-colors cursor-pointer border ${
                topOverDark
                  ? 'border-[#FAF8F4]/25 bg-[#FAF8F4]/10 text-[#FAF8F4] hover:bg-[#FAF8F4]/18'
                  : 'border-[#0F2E27]/20 bg-[#0F2E27]/8 text-[#0F2E27] hover:bg-[#0F2E27]/14'
              }`}
            >
              {tabletMenuOpen ? (
                <X className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>{tabletMenuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>

          <AnimatePresence>
            {tabletMenuOpen && (
              <motion.nav
                id="tablet-navigation-menu"
                aria-label="Tablet navigation menu"
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.985 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="glass-nav mt-3 rounded-3xl p-5 sm:p-6"
              >
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[{ label: 'Home', to: '/' }, ...PRIMARY_NAV_ITEMS].map((item) => {
                    const active = isRouteActive(item.to);
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setTabletMenuOpen(false)}
                        className={`flex items-center justify-between gap-2 rounded-2xl px-4 py-3 text-sm font-medium min-h-[46px] transition-colors border ${
                          tabletMenuOverDark
                            ? active
                              ? 'bg-[#FAF8F4]/22 border-[#B8935A]/60 text-[#FAF8F4]'
                              : 'bg-[#FAF8F4]/6 border-[#FAF8F4]/12 text-[#FAF8F4]/92 hover:bg-[#FAF8F4]/14'
                            : active
                              ? 'bg-[#0F2E27]/14 border-[#B8935A]/60 text-[#0F2E27]'
                              : 'bg-[#FAF8F4]/25 border-[#1E1E1C]/10 text-[#1E1E1C] hover:bg-[#0F2E27]/8 hover:text-[#0F2E27]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-65 shrink-0" aria-hidden="true" />
                      </Link>
                    );
                  })}
                </div>

                <div
                  className={`mt-4 pt-4 border-t flex flex-wrap items-center justify-between gap-3 ${
                    tabletMenuOverDark ? 'border-[#FAF8F4]/18' : 'border-[#1E1E1C]/12'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    {SERVICE_CATEGORIES.map((category) => (
                      <Link
                        key={category.name}
                        to={`/services#${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                        onClick={() => setTabletMenuOpen(false)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors ${
                          tabletMenuOverDark
                            ? 'border-[#FAF8F4]/22 text-[#FAF8F4]/88 hover:bg-[#FAF8F4]/12'
                            : 'border-[#0F2E27]/20 text-[#0F2E27]/85 hover:bg-[#0F2E27]/10'
                        }`}
                      >
                        {category.name}
                      </Link>
                    ))}
                  </div>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setTabletMenuOpen(false)}
                    className="whitespace-nowrap inline-flex items-center gap-2 rounded-full bg-[#0F2E27]/90 px-4 py-2 text-[13px] font-medium text-[#FAF8F4] hover:bg-[#0F2E27] transition-colors min-h-[42px] border border-[#B8935A]/55"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* MOBILE FLOATING BOTTOM BAR (< 768px) */}
      {!keyboardOpen && (
        <nav
          aria-label="Mobile navigation"
          aria-hidden={hidden}
          className={`md:hidden fixed left-3 right-3 mx-auto max-w-[380px] z-40 transition-[translate,opacity] duration-250 ease-out ${
            hidden
              ? 'translate-y-[160%] opacity-0 pointer-events-none'
              : 'translate-y-0 opacity-100 pointer-events-auto'
          }`}
          style={{
            bottom: 'calc(10px + env(safe-area-inset-bottom, 0px))',
          }}
        >
          <div className="glass-nav rounded-full h-[50px] p-1 relative">
            <div className="relative grid grid-cols-5 h-full items-center">
              {/* Smooth spring-gliding active capsule across the 5 tabs */}
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={{
                  x: `${Math.max(0, activeMobileTabIndex) * 100}%`,
                  opacity: activeMobileTabIndex >= 0 ? 1 : 0,
                  scale: activeMobileTabIndex >= 0 ? 1 : 0.9,
                }}
                transition={
                  prefersReduced
                    ? { duration: 0.01 }
                    : { type: 'spring', stiffness: 360, damping: 28, mass: 0.85 }
                }
                className="pointer-events-none absolute inset-y-0 left-0 w-1/5 px-0.5 will-change-transform"
              >
                <div
                  className={`h-full w-full rounded-full border transition-colors duration-300 ${
                    bottomOverDark
                      ? 'bg-[#FAF8F4]/24 border-[#B8935A]/65 shadow-[0_2px_14px_rgba(184,147,90,0.22)]'
                      : 'bg-[#0F2E27]/14 border-[#B8935A]/55 shadow-[0_2px_12px_rgba(15,46,39,0.12)]'
                  }`}
                >
                  <span className="mx-auto mt-0.5 block h-[2px] w-4 rounded-full bg-[#B8935A]" />
                </div>
              </motion.div>

              {MOBILE_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = mobileTabKey === tab.key;
                const isPlan = tab.key === 'plan';
                return (
                  <Link
                    key={tab.key}
                    to={tab.to}
                    aria-label={'ariaLabel' in tab ? tab.ariaLabel : undefined}
                    className={`relative z-10 flex flex-col items-center justify-center h-[42px] rounded-full transition-colors duration-200 active:scale-[0.92] ${
                      isPlan ? 'text-[9.5px] min-[360px]:text-[10px]' : 'text-[10px]'
                    } ${mobileTabClass(isActive)}`}
                  >
                    <motion.span
                      initial={false}
                      animate={
                        prefersReduced
                          ? { y: 0, scale: 1 }
                          : { y: isActive ? -1 : 0, scale: isActive ? 1.1 : 1 }
                      }
                      transition={
                        prefersReduced
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 440, damping: 24 }
                      }
                      className="relative inline-flex items-center justify-center"
                    >
                      <Icon className="w-3.5 h-3.5" strokeWidth={isActive ? 2.1 : 1.75} aria-hidden="true" />
                    </motion.span>
                    {isPlan ? (
                      <>
                        <span
                          className={`mt-0.5 leading-none whitespace-nowrap hidden min-[360px]:inline transition-opacity duration-200 ${
                            isActive ? 'font-semibold opacity-100' : 'font-medium opacity-80'
                          }`}
                        >
                          {tab.label}
                        </span>
                        <span
                          className={`mt-0.5 leading-none whitespace-nowrap min-[360px]:hidden transition-opacity duration-200 ${
                            isActive ? 'font-semibold opacity-100' : 'font-medium opacity-80'
                          }`}
                        >
                          {tab.shortLabel}
                        </span>
                      </>
                    ) : (
                      <span
                        className={`mt-0.5 leading-none transition-opacity duration-200 ${
                          isActive ? 'font-semibold opacity-100' : 'font-medium opacity-80'
                        }`}
                      >
                        {tab.label}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        </nav>
      )}
    </>
  );
}
