'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import logo from '@/public/sage-kite-logo-transparent.png';
import { PLATFORMS } from '@/content/platforms';

/** The Platforms dropdown's id (aria-controls on its chevron button). */
export const PLATFORM_MENU_ID = 'nav-platforms';

/*
 * The four current specialisations, in the order shown in the homepage Platform cards
 * (components/home/PlatformCards.tsx). Filtered from PLATFORMS so names/slugs/labels
 * stay in one place. Only platforms with a `slug` (a published page) can appear.
 */
const SPECIALISATION_SLUGS = ['bloomerang', 'mindbody', 'dubsado', 'honeybook'] as const;

const SPECIALISATION_ROWS = SPECIALISATION_SLUGS.flatMap((slug) => {
  const p = PLATFORMS.find((x) => x.slug === slug);
  return p && p.slug ? [{ name: p.name, slug: p.slug, group: p.group }] : [];
});

/** Group labels come from PLATFORM_GROUPS; look up once. */
import { PLATFORM_GROUPS } from '@/content/platforms';
const groupFor = (id: string) => PLATFORM_GROUPS.find((g) => g.id === id);

/** Hover opens the dropdown only with a mouse, at the desktop layout (mobile menu is below 1041px). */
const canHoverOpen = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  window.matchMedia('(min-width: 1041px)').matches;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [platOpen, setPlatOpenState] = useState(false);
  const platOpenNow = useRef(false);
  const setPlatOpen = (next: boolean) => {
    platOpenNow.current = next;
    setPlatOpenState(next);
  };
  const platItem = useRef<HTMLLIElement>(null);
  const platButton = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedByHover = useRef(false);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const closePlatforms = () => {
    cancelClose();
    openedByHover.current = false;
    setPlatOpen(false);
  };
  const closeAll = () => {
    closePlatforms();
    setOpen(false);
  };

  useEffect(() => {
    closePlatforms();
  }, [pathname]);

  useEffect(() => {
    if (!platOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const focusInside = platItem.current?.contains(document.activeElement);
      closePlatforms();
      if (focusInside) platButton.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!platItem.current?.contains(e.target as Node)) closePlatforms();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [platOpen]);

  useEffect(() => cancelClose, []);

  const onPlatEnter = () => {
    if (!canHoverOpen()) return;
    cancelClose();
    if (!platOpenNow.current) {
      openedByHover.current = true;
      setPlatOpen(true);
    }
  };
  const onPlatLeave = () => {
    if (!openedByHover.current) return;
    cancelClose();
    closeTimer.current = setTimeout(closePlatforms, 150);
  };
  const onPlatToggle = () => {
    cancelClose();
    if (platOpenNow.current && openedByHover.current) {
      openedByHover.current = false;
      return;
    }
    openedByHover.current = false;
    setPlatOpen(!platOpenNow.current);
  };

  const platformRow = (p: { name: string; slug: string; group: string }) => {
    const href = `/platforms/${p.slug}`;
    const g = groupFor(p.group);
    const colour = g?.color ?? 'var(--sage)';
    const label = g?.navLabel ?? g?.label ?? '';
    return (
      <li key={p.slug}>
        <Link
          className="plat-row-link"
          href={href}
          onClick={closeAll}
          aria-current={pathname === href ? 'page' : undefined}
          style={{ '--c': colour } as CSSProperties}
        >
          <span className="plat-name">{p.name}</span>
          <span className="plat-ind">
            <span className="plat-dot" aria-hidden="true" />
            {label}
          </span>
        </Link>
      </li>
    );
  };

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="logo">
          <Image
            src={logo}
            alt="Sage Kite"
            title="Sage Kite"
            sizes="(max-width: 420px) 140px, 135px"
            loading="eager"
            style={{ aspectRatio: `${logo.width} / ${logo.height}` }}
          />
        </Link>

        <button
          className="menu-toggle"
          onClick={() => {
            if (open) closePlatforms();
            setOpen(!open);
          }}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
          <span>{open ? 'Close' : 'Menu'}</span>
        </button>

        <nav className={`nav ${open ? 'open' : ''}`}>
          <ul>
            {/* Platforms — first, per v5 */}
            <li
              ref={platItem}
              className="has-plat"
              onMouseEnter={onPlatEnter}
              onMouseLeave={onPlatLeave}
              onBlur={(e) => {
                const next = e.relatedTarget as Node | null;
                if (next && !platItem.current?.contains(next)) closePlatforms();
              }}
            >
              <div className="plat-row">
                <Link href="/platforms" onClick={closeAll}>Platforms</Link>
                <button
                  ref={platButton}
                  type="button"
                  className="plat-toggle"
                  aria-label="Show platform pages"
                  aria-expanded={platOpen}
                  aria-controls={PLATFORM_MENU_ID}
                  onClick={onPlatToggle}
                >
                  <ChevronDown size={16} aria-hidden="true" />
                </button>
              </div>
              <div id={PLATFORM_MENU_ID} className={`plat-menu${platOpen ? ' is-open' : ''}`}>
                <div className="plat-panel no-side">
                  <div className="plat-main">
                    <p className="plat-head">Our platforms</p>
                    <ul className="plat-list">{SPECIALISATION_ROWS.map(platformRow)}</ul>
                    <p className="plat-foot">
                      <Link href="/platforms" onClick={closeAll}>
                        All platforms <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </li>

            {/* Services */}
            <li><Link href="/services" onClick={() => setOpen(false)}>Services</Link></li>

            {/* Guides */}
            <li><Link href="/blog" onClick={() => setOpen(false)}>Guides</Link></li>

            {/* About */}
            <li><Link href="/about" onClick={() => setOpen(false)}>About</Link></li>

            {/* Mobile-only CTA */}
            <li className="mobile-only-btn">
              <Link href="/contact" className="btn btn-small" onClick={() => setOpen(false)}>
                Discuss Your Project
              </Link>
            </li>
          </ul>
        </nav>

        <div className="header-cta">
          <Link href="/contact" className="btn btn-small">Discuss Your Project</Link>
        </div>
      </div>
    </header>
  );
}