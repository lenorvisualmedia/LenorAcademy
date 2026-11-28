import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_ORIGIN = 'https://www.lenoracademy.com';

interface SeoMeta {
  title: string;
  description: string;
  noindex?: boolean;
}

export const ROUTE_SEO_META: Record<string, SeoMeta> = {
  '/': {
    title: 'Lenor Academy | Best Photography & Videography Institute in Kerala',
    description:
      'Learn Photography, Videography, Cinematography, Film Making and Video Editing at Lenor Academy, Kerala. Get hands-on training, industry guidance and career support at our Malappuram and Kochi campuses.',
  },
  '/about': {
    title: 'About Lenor Academy | Campuses, Mentors & Accreditations in Kerala',
    description:
      'Explore Lenor Academy campuses in Makkaraparamba (Malappuram) and Madavana (Kochi), NSDC & MESC accreditations, industry faculty mentors, and campus directions.',
  },
  '/facilities': {
    title: 'Campus Facilities, Cameras, Lenses & Studio Gear | Lenor Academy',
    description:
      'Train on 70+ mirrorless cameras, Nikkor Z & Sony E-Mount lenses, 180+ editing workstations, Godox studio lighting, and product lab rigs with zero equipment deposit.',
  },
  '/placement': {
    title: 'Student Placements & Career Outcomes | Lenor Academy Kerala',
    description:
      '100% placement assurance on flagship programmes. Discover placed Lenor Academy alumni working as photographers, cinematographers, editors, and designers across India & UAE.',
  },
  '/events': {
    title: 'Workshops, Film Camps & Campus Events | Lenor Academy',
    description:
      'Join photography masterclasses, cinematography bootcamps, open studio days, and campus festivals at Lenor Academy in Malappuram and Kochi.',
  },
  '/blog': {
    title: 'Studio Notes & Creative Media Guides (Blog) | Lenor Academy',
    description:
      'Read practical guides on lighting, camera settings, DaVinci Resolve grading, career paths, and portfolio building from Lenor Academy faculty.',
  },
  '/campaigns': {
    title: 'Admissions 2027 & Special Outreach Campaigns | Lenor Academy',
    description:
      'Apply for 2027 admissions, personality building camps, and open studio days at Lenor Academy Kerala.',
  },
  '/success-stories': {
    title: 'Student Success Stories & Video Testimonials | Lenor Academy',
    description:
      'Hear directly from Lenor Academy graduates about their hands-on training, studio shoots, and creative media careers.',
  },
  '/careers': {
    title: 'Faculty & Staff Careers | Join Lenor Academy Team',
    description:
      'Apply for photography, videography, editing, and graphic design faculty or staff openings at Lenor Academy. Email career@lenoracademy.com or call +91 88485 64021.',
  },
  '/admin': {
    title: 'Lenor Control Center | Admin',
    description: 'Lenor Academy internal content management portal.',
    noindex: true,
  },
};

const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

export const RouteSeo: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath =
      pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
    const meta = ROUTE_SEO_META[normalizedPath] || ROUTE_SEO_META['/'];
    const canonicalUrl = `${SITE_ORIGIN}${normalizedPath === '/' ? '/' : normalizedPath}`;

    document.title = meta.title;

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    upsertMeta('name', 'description', meta.description);
    upsertMeta(
      'name',
      'robots',
      meta.noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
    );
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
  }, [pathname]);

  return null;
};
