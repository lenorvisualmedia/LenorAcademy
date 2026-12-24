import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BLOG_POSTS } from '../data/academyData';
import { getCourseRouteBySlug } from '../data/courseRoutes';

const SITE_ORIGIN = 'https://www.lenoracademy.com';
const GA_MEASUREMENT_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim();

interface SeoMeta {
  title: string;
  description: string;
  keywords: string;
  noindex?: boolean;
}

export const ROUTE_SEO_META: Record<string, SeoMeta> = {
  '/': {
    title: 'Lenor Academy | Best Photography Institute in Kerala',
    description:
      'Photography Institute in Kerala offering Videography Course in Kerala, Video Editing Course in Kerala, Cinematography Course in Kerala & Visual Media Production at Malappuram and Kochi.',
    keywords:
      'Photography Institute in Kerala, Videography Course in Kerala, Video Editing Course in Kerala, Cinematography Course in Kerala, Visual Media Production Course, Media Production Institute in Kerala, Photography Training Institute, Lenor Academy, ലെനോർ അക്കാദമി',
  },
  '/malappuram': {
    title: 'Photography Institute in Malappuram | Lenor Academy Makkaraparamba',
    description:
      'Best Photography Institute in Malappuram offering Videography Course, Video Editing Course, Cinematography, Diploma in Photography & Multimedia Courses in Makkaraparamba.',
    keywords:
      'Photography Institute in Malappuram, Best Photography Institute in Malappuram, Videography Course in Malappuram, Video Editing Course in Malappuram, Cinematography Course in Malappuram, Media Academy in Malappuram, Diploma in Photography Malappuram, ഫോട്ടോഗ്രാഫി ഇൻസ്റ്റിറ്റ്യൂട്ട് മലപ്പുറം, ലെനോർ അക്കാദമി മലപ്പുറം',
  },
  '/kochi': {
    title: 'Photography Course in Kochi | Best Photography Institute in Kochi — Lenor Academy',
    description:
      'Photography Institute in Kochi (Madavana, Panangad) offering Videography Course in Kochi, Video Editing Course in Kochi, Cinematography & Multimedia Courses with placement support.',
    keywords:
      'Photography Course in Kochi, Photography Institute in Kochi, Best Photography Institute in Kochi, Videography Course in Kochi, Video Editing Course in Kochi, Cinematography Course in Kochi, Media Production Institute in Kochi, Diploma in Photography Kochi, കൊച്ചിയിലെ ഫോട്ടോഗ്രാഫി അക്കാദമി, ലെനോർ അക്കാദമി കൊച്ചി',
  },
  '/about': {
    title: 'About Lenor Academy | Media Academy in Malappuram & Kochi, Kerala',
    description:
      'Lenor Academy is a government-empaneled NSDC & MESC creative media academy with campuses in Makkaraparamba (Malappuram) and Madavana (Kochi), 50+ faculty, and 3,000+ alumni.',
    keywords:
      'Lenor Academy, Lenor Academy Kerala, Lenor Media Academy, Lenor Photography Institute, Lenor Academy Reviews, ലെനോർ അക്കാദമി',
  },
  '/facilities': {
    title: 'Photography Training Institute Labs, Cameras & Studios | Lenor Academy',
    description:
      'Hands-on Camera Handling Training, DSLR Photography Course, Studio Photography Course, Gimbal Training & 180+ editing workstations at zero equipment deposit.',
    keywords:
      'Photography Training Institute, Camera Handling Training, DSLR Photography Course, Studio Photography Course, Gimbal Training Course, Digital Photography Course, പ്രൊഫഷണൽ ഫോട്ടോഗ്രാഫി കോഴ്സ്',
  },
  '/placement': {
    title: 'Photography Course with Placement & Career Opportunities | Lenor Academy',
    description:
      'Photography Course with Placement Assurance & Certificate. Explore Lenor Academy alumni working across Kerala, India, and Gulf media networks.',
    keywords:
      'Photography Course with Placement, Photography Course with Certificate, Photography Career Opportunities, How to Become a Professional Photographer, Lenor Academy Placements',
  },
  '/events': {
    title: 'Short Film, Product & Portrait Photography Workshops | Lenor Academy',
    description:
      'Practical workshops on Short Film Making Course, Product Photography Course, Portrait Photography Course, and outdoor cinematography camps.',
    keywords:
      'Short Film Making Course, Product Photography Course, Portrait Photography Course, Photography Workshops Kerala',
  },
  '/blog': {
    title: 'Premiere Pro, DaVinci Resolve & Color Grading Guides (Blog) | Lenor Academy',
    description:
      'Learn Premiere Pro Course tips, DaVinci Resolve Course workflows, Color Grading, Photo Editing, and Basic & Advanced Photography guides from Lenor faculty.',
    keywords:
      'Premiere Pro Course, DaVinci Resolve Course, Color Grading Course, Photo Editing Course, Basic Photography Course, Advanced Photography Course',
  },
  '/campaigns': {
    title: 'Photography Admission 2027 & Media Courses After 12th | Lenor Academy',
    description:
      'Photography Admission 2027 now open. Best Media Courses After 12th, Videography Course for Beginners, Photography Course Duration & Bajaj Finance EMI details.',
    keywords:
      'Photography Admission 2027, Lenor Academy Admission, Best Media Courses After 12th, Videography Course for Beginners, Photography Course Duration, ഫോട്ടോഗ്രാഫി അഡ്മിഷൻ 2027',
  },
  '/success-stories': {
    title: 'Lenor Academy Reviews, Wedding & Film Making Stories | Lenor Academy',
    description:
      'Watch real student video reviews and graduate stories in Film Making Course, Wedding Photography Course, and Wedding Videography Course at Lenor Academy.',
    keywords:
      'Lenor Academy Reviews, Film Making Course, Wedding Photography Course, Wedding Videography Course, Video Production Course',
  },
  '/careers': {
    title: 'Lenor Academy Contact & Faculty Careers | Join Our Teaching Team',
    description:
      'Apply for photography, videography, film editing, and graphic design teaching roles at Lenor Academy. Email career@lenoracademy.com or call +91 88485 64021.',
    keywords:
      'Lenor Academy Contact, Photography Faculty Jobs Kerala, Videography Trainer Openings',
  },
  '/admin': {
    title: 'Lenor Control Center | Admin',
    description: 'Lenor Academy internal content management portal.',
    keywords: '',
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

    let meta = ROUTE_SEO_META[normalizedPath];
    if (!meta && normalizedPath.startsWith('/courses/')) {
      const courseMeta = getCourseRouteBySlug(normalizedPath.replace('/courses/', ''));
      meta = {
        title: courseMeta.seoTitle,
        description: courseMeta.seoDescription,
        keywords: `${courseMeta.h1}, Lenor Academy, Kerala`,
      };
    } else if (!meta && normalizedPath.startsWith('/blog/')) {
      const slug = normalizedPath.replace('/blog/', '');
      const post = BLOG_POSTS.find((p) => p.id === slug);
      if (post) {
        meta = {
          title: `${post.title} | Lenor Academy Blog`,
          description: post.summary,
          keywords: `${post.category}, Lenor Academy Blog`,
        };
      }
    }
    if (!meta) meta = ROUTE_SEO_META['/'];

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
    if (meta.keywords) {
      upsertMeta('name', 'keywords', meta.keywords);
    }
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

    // Optional Google Analytics 4 (GA4) tracking when VITE_GA_MEASUREMENT_ID is configured
    if (GA_MEASUREMENT_ID && !meta.noindex) {
      const existingScript = document.getElementById('ga4-script');
      if (!existingScript) {
        const s = document.createElement('script');
        s.id = 'ga4-script';
        s.async = true;
        s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
        document.head.appendChild(s);

        (window as any).dataLayer = (window as any).dataLayer || [];
        (window as any).gtag = function gtag() {
          (window as any).dataLayer.push(arguments);
        };
        (window as any).gtag('js', new Date());
        (window as any).gtag('config', GA_MEASUREMENT_ID);
      } else if (typeof (window as any).gtag === 'function') {
        (window as any).gtag('config', GA_MEASUREMENT_ID, {
          page_path: normalizedPath,
          page_title: meta.title,
        });
      }
    }
  }, [pathname]);

  return null;
};
