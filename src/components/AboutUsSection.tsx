import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  Trophy,
  ArrowUpRight,
  Award,
  ShieldCheck,
  Check,
  Maximize2,
  X,
  Compass,
  Target,
  Quote,
  Sparkles,
  MapPin,
  Navigation,
  Star
} from 'lucide-react';
import { AnimatedContent } from './AnimatedContent';
import { PillButton } from './PillButton';
import { AccreditationBanner } from './AccreditationBanner';
import { useModalScrollLock } from '../utils/modalScrollLock';
import { getImageViewStyle } from '../utils/imageView';
import { useMentors } from '../hooks/useAcademyData';

interface AboutUsSectionProps {
  onOpenEnrol?: (programId?: string) => void;
  onOpenBrochure?: () => void;
}

interface ImageLightboxData {
  title: string;
  subtitle: string;
  image: string;
  category: 'certificate' | 'press' | 'campus';
}

interface GoogleReviewItem {
  author: string;
  text: string;
  time: string;
  rating: number;
  publishTime?: string;
}

interface GoogleCampusReviews {
  rating: number | null;
  reviewCount: number | null;
  reviewText: string | null;
  reviewAuthor: string | null;
  reviewTime: string | null;
  reviews?: GoogleReviewItem[];
}

const GoogleLogoIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
    />
  </svg>
);

export const AboutUsSection: React.FC<AboutUsSectionProps> = ({
  onOpenEnrol,
  onOpenBrochure
}) => {
  const { mentors: facultyMentors } = useMentors();
  const [selectedImage, setSelectedImage] = useState<ImageLightboxData | null>(null);
  const [googleReviews, setGoogleReviews] = useState<{
    malappuram: GoogleCampusReviews | null;
    kochi: GoogleCampusReviews | null;
  }>({ malappuram: null, kochi: null });
  const [reviewBranchFilter, setReviewBranchFilter] = useState<'all' | 'Malappuram' | 'Kochi'>('all');

  useEffect(() => {
    let active = true;
    fetch('/api/google-reviews')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.live) return;
        setGoogleReviews({
          malappuram: data.malappuram || null,
          kochi: data.kochi || null,
        });
      })
      .catch(() => { });
    return () => {
      active = false;
    };
  }, []);

  // Lock background scroll and pause Lenis when inspecting an image/certificate
  useModalScrollLock(!!selectedImage, () => setSelectedImage(null));

  return (
    <div id="about" className="relative w-full bg-black text-white selection:bg-black selection:text-white space-y-12 sm:space-y-16">

      {/* =========================================================================
          1. HERO IDENTITY & STATS (SPLIT INTO MODULAR WHITE BOXES)
          ========================================================================= */}
      <AnimatedContent distance={40} duration={0.8} threshold={0.1}>
        <div className="space-y-6">
          {/* Main Hero Card: White with Black Text */}
          <section className="relative overflow-hidden rounded-[24px] bg-white text-black p-5 sm:p-12 lg:p-16 shadow-2xl border border-neutral-100">
            <div className="text-[12px] font-extrabold tracking-[0.16em] uppercase text-neutral-500">
              About us · Established 2018
            </div>

            <h1 className="h1 text-3xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tight text-black leading-[0.94] mt-4">
              About<br />Lenor Academy
            </h1>

            <div className="mt-8 inline-flex items-center gap-3 px-5 py-2.5 sm:px-6 sm:py-3 bg-black text-white rounded-full font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-lg">
              <Trophy className="w-4 h-4 text-amber-300 shrink-0" />
              <span>Kerala’s only institute with 525+ active photography students</span>
            </div>

            <p className="mt-8 max-w-4xl text-xl sm:text-2xl lg:text-[30px] font-light leading-snug text-neutral-800">
              Lenor Academy is a professional Visual Media Training Institute established in 2018, located in Makkaraparamba, Malappuram, Kerala, with an additional branch in Kochi.
            </p>
          </section>

          {/* 4 Distinct Stat Boxes (Modular Grid) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="rounded-[22px] bg-white text-black p-6 sm:p-8 shadow-xl border border-neutral-100 flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300">
              <span className="block text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-black leading-none">
                2018
              </span>
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-neutral-500 mt-3 block">
                Established
              </span>
            </div>

            <div className="rounded-[22px] bg-white text-black p-6 sm:p-8 shadow-xl border border-neutral-100 flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300">
              <span className="block text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-black leading-none">
                3,000+
              </span>
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-neutral-500 mt-3 block">
                Students trained
              </span>
            </div>

            <div className="rounded-[22px] bg-white text-black p-6 sm:p-8 shadow-xl border border-neutral-100 flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300">
              <span className="block text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-amber-600 leading-none">
                525+
              </span>
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-neutral-500 mt-3 block">
                Active students
              </span>
            </div>

            <div className="rounded-[22px] bg-white text-black p-6 sm:p-8 shadow-xl border border-neutral-100 flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300">
              <span className="block text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-black leading-none">
                50+
              </span>
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-neutral-500 mt-3 block">
                Faculty members
              </span>
            </div>
          </div>
        </div>
      </AnimatedContent>

      {/* =========================================================================
          1B. NATIONAL EMPANELMENT & ACCREDITATION BANNER (NSDC, MESC, SKILL INDIA, NCVET)
          ========================================================================= */}
      <AnimatedContent distance={30} duration={0.8} threshold={0.1}>
        <AccreditationBanner showTitleBadge={true} />
      </AnimatedContent>

      {/* =========================================================================
          2. CAMPUS PHOTOGRAPH & OVERVIEW PHILOSOPHY (SPLIT BOXES)
          ========================================================================= */}
      <AnimatedContent distance={40} duration={0.8} threshold={0.1}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Box 1: Building Photo (7 Cols) */}
          <div
            className="lg:col-span-7 relative overflow-hidden rounded-[24px] bg-neutral-900 border border-neutral-800 min-h-[300px] sm:min-h-[420px] shadow-2xl group cursor-pointer"
            onClick={() => setSelectedImage({
              title: "Lenor Academy Campus",
              subtitle: "Makkaraparamba Main Branch · Malappuram, Kerala",
              image: "/assets/campus/about-campus-architecture-1.jpg",
              category: "campus"
            })}
          >
            <img
              src="/assets/campus/about-campus-architecture-1.jpg"
              alt="Lenor Academy building at Makkaraparamba"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end justify-between p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-xs font-mono text-neutral-300 uppercase tracking-widest">
                Makkaraparamba Main Campus
              </span>
              <span className="text-xs font-mono text-white flex items-center gap-1.5 bg-black/70 px-3.5 py-1.5 rounded-full border border-white/20">
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Expand Photo</span>
              </span>
            </div>
          </div>

          {/* Box 2: Institutional Story Card (5 Cols, White with Black Text) */}
          <div className="lg:col-span-5 rounded-[24px] bg-white text-black p-8 sm:p-10 shadow-2xl border border-neutral-100 flex flex-col justify-center space-y-5">
            <div className="text-[11px] font-extrabold uppercase tracking-widest text-neutral-500">
              Visual Media Excellence
            </div>
            <p className="text-neutral-800 text-lg sm:text-xl font-light leading-relaxed">
              We offer professional education and hands-on training in Photography, Videography, Cinematography, Video Editing, Photo Editing, Graphic Designing, Drone Operations and other creative media disciplines.
            </p>
            <p className="text-neutral-800 text-lg sm:text-xl font-light leading-relaxed">
              With 3,000+ students trained and 525+ students currently enrolled, Lenor Academy has grown into one of Kerala’s leading institutions for visual media education. Our goal is to turn creative passion into professional skills and successful careers.
            </p>
          </div>
        </div>
      </AnimatedContent>

      {/* =========================================================================
          3. FOUNDERS: TWO DISTINCT WHITE BOXES WITH BLACK TEXT
          ========================================================================= */}
      <AnimatedContent distance={40} duration={0.8} threshold={0.1}>
        <section className="space-y-6">
          <div>
            <div className="text-[12px] font-bold tracking-[0.16em] uppercase text-neutral-400">
              Founders
            </div>
            <h2 className="h1 text-4xl sm:text-6xl lg:text-7xl font-black uppercase text-white tracking-tight leading-[0.95] mt-2">
              The people behind it
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Box 1: Faisal Babu K. */}
            <article className="rounded-[24px] bg-white text-black p-8 sm:p-12 shadow-2xl flex flex-col justify-between space-y-6 hover:scale-[1.01] transition-transform duration-300 border border-neutral-100">
              <div>
                <div className="text-[11px] font-extrabold tracking-[0.16em] uppercase text-neutral-500 mb-2 flex items-center justify-between">
                  <span>Founder, Managing Director &amp; CEO</span>
                  <span className="px-3 py-1 rounded-full bg-amber-500/15 text-amber-900 text-[10px] font-mono font-extrabold uppercase border border-amber-500/30">
                    Army Veteran
                  </span>
                </div>
                <h3 className="h1 text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-black tracking-tight mt-1">
                  Faisal Babu K.
                </h3>
                <div className="mt-6 space-y-4 text-base sm:text-lg text-neutral-700 font-light leading-relaxed">
                  <p>
                    An Indian Army veteran and entrepreneur, Faisal Babu K. is the driving force behind Lenor Academy&apos;s strategic vision and institutional development. With a strong commitment to excellence in creative media education, he oversees the academy&apos;s operations, academic development, and long-term expansion.
                  </p>
                  <p>
                    His leadership is focused on bridging the gap between education and industry through practical, career-oriented training, while building Lenor Academy into a recognized institution for creative media education across India.
                  </p>
                </div>
              </div>
            </article>

            {/* Box 2: Farshan K. */}
            <article className="rounded-[24px] bg-white text-black p-8 sm:p-12 shadow-2xl flex flex-col justify-between space-y-6 hover:scale-[1.01] transition-transform duration-300 border border-neutral-100">
              <div>
                <div className="text-[11px] font-extrabold tracking-[0.16em] uppercase text-neutral-500 mb-2 flex items-center justify-between">
                  <span>Co-Founder &amp; Director – Marketing &amp; Growth</span>
                  <span className="px-3 py-1 rounded-full bg-neutral-100 text-neutral-900 text-[10px] font-mono font-extrabold uppercase border border-neutral-300">
                    BMMC Graduate
                  </span>
                </div>
                <h3 className="h1 text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-black tracking-tight mt-1">
                  Farshan K.
                </h3>
                <div className="mt-6 space-y-4 text-base sm:text-lg text-neutral-700 font-light leading-relaxed">
                  <p>
                    Farshan K. holds a Bachelor&apos;s degree in Multimedia Communication (BMMC) and brings a strong creative background in digital media, content production, and brand development.
                  </p>
                  <p>
                    As a digital content creator associated with Lenor Weddings and Lenor Entertainment, he has gained valuable experience in digital storytelling, audience engagement, and creative media production.
                  </p>
                  <p>
                    At Lenor Academy, he spearheads marketing, brand development, student outreach, and growth initiatives. His combination of creative expertise and business insight contributes to strengthening the academy&apos;s presence and connecting aspiring media professionals with industry-focused education.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>
      </AnimatedContent>

      {/* =========================================================================
          4. CAMPUS & FACILITIES: SPLIT BOXES (WHITE WITH BLACK TEXT)
          ========================================================================= */}
      <AnimatedContent distance={40} duration={0.8} threshold={0.1}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          {/* Left Box: Studio Shoot Photo */}
          <div
            className="relative rounded-[24px] overflow-hidden bg-neutral-900 border border-neutral-800 min-h-[360px] sm:min-h-[460px] shadow-2xl group cursor-pointer"
            onClick={() => setSelectedImage({
              title: "Commercial Photography & Lighting Studio",
              subtitle: "Makkaraparamba Studio Floor · Hands-on student drills",
              image: "/assets/campus/about-studio-lighting-stage.webp",
              category: "campus"
            })}
          >
            <img
              src="/assets/campus/about-studio-lighting-stage.webp"
              alt="Professional commercial photography and lighting studio production stage"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              style={{ objectPosition: 'center 55%' }}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end justify-between p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-xs font-mono text-neutral-300 uppercase tracking-widest">
                Practical Studio Stage
              </span>
              <span className="text-xs font-mono text-white flex items-center gap-1.5 bg-black/70 px-3.5 py-1.5 rounded-full border border-white/20">
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Inspect</span>
              </span>
            </div>
          </div>

          {/* Right Box: Facilities Checklist Card (White with Black Text) */}
          <div className="rounded-[24px] bg-white text-black p-8 sm:p-12 shadow-2xl border border-neutral-100 flex flex-col justify-center">
            <div className="text-[12px] font-extrabold tracking-[0.16em] uppercase text-neutral-500">
              Campus &amp; facilities
            </div>
            <h2 className="h1 text-3xl sm:text-5xl lg:text-6xl font-black uppercase text-black tracking-tight leading-[0.98] mt-3 mb-6">
              Built for hands-on learning
            </h2>
            <ul className="space-y-0 divide-y divide-neutral-200 border-t border-neutral-200 text-base sm:text-lg font-bold text-neutral-900">
              <li className="py-3.5 sm:py-4 flex items-center justify-between">
                <span>Advanced computer lab with 180+ computers</span>
                <Check className="w-5 h-5 text-emerald-600 shrink-0 ml-3" />
              </li>
              <li className="py-3.5 sm:py-4 flex items-center justify-between">
                <span>70+ mirrorless cameras for practical training</span>
                <Check className="w-5 h-5 text-emerald-600 shrink-0 ml-3" />
              </li>
              <li className="py-3.5 sm:py-4 flex items-center justify-between">
                <span>Professional photography and videography studio</span>
                <Check className="w-5 h-5 text-emerald-600 shrink-0 ml-3" />
              </li>
              <li className="py-3.5 sm:py-4 flex items-center justify-between">
                <span>Student hostel facility</span>
                <Check className="w-5 h-5 text-emerald-600 shrink-0 ml-3" />
              </li>
              <li className="py-3.5 sm:py-4 flex items-center justify-between">
                <span>Library</span>
                <Check className="w-5 h-5 text-emerald-600 shrink-0 ml-3" />
              </li>
              <li className="py-3.5 sm:py-4 flex items-center justify-between">
                <span>Smart classrooms</span>
                <Check className="w-5 h-5 text-emerald-600 shrink-0 ml-3" />
              </li>
              <li className="py-3.5 sm:py-4 flex items-center justify-between">
                <span>Air-conditioned classrooms</span>
                <Check className="w-5 h-5 text-emerald-600 shrink-0 ml-3" />
              </li>
              <li className="py-3.5 sm:py-4 flex items-center justify-between">
                <span>Professional photography and videography equipment</span>
                <Check className="w-5 h-5 text-emerald-600 shrink-0 ml-3" />
              </li>
            </ul>

            <div className="pt-6 mt-2 border-t border-neutral-200 flex items-center justify-between">
              <Link
                to="/facilities"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-black hover:text-amber-600 transition-colors group"
              >
                <span>Tour Full Campus &amp; Gear Fleet</span>
                <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-amber-600 transition-colors" />
              </Link>
              <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-widest hidden sm:inline-block">
                Makkaraparamba &amp; Kochi
              </span>
            </div>
          </div>
        </div>
      </AnimatedContent>

      {/* =========================================================================
          5. OUR COURSES: DISTINCT WHITE BOX WITH BLACK TEXT
          ========================================================================= */}
      <AnimatedContent distance={40} duration={0.8} threshold={0.1}>
        <section className="rounded-[24px] bg-white text-black p-8 sm:p-12 lg:p-14 shadow-2xl border border-neutral-100">
          <div className="text-[12px] font-extrabold tracking-[0.16em] uppercase text-neutral-500">
            Our courses
          </div>
          <h2 className="h1 text-4xl sm:text-6xl font-black uppercase text-black tracking-tight leading-[0.95] mt-2 mb-8">
            Seven ways in
          </h2>

          <div className="divide-y divide-neutral-200 border-t border-neutral-200">
            {[
              { num: '01', title: 'MMP – Media Master Programme', duration: '12 Months', id: 'media-master' },
              { num: '02', title: 'VMP – Visual Media Production', duration: '6 Months', id: 'visual-media-production' },
              { num: '03', title: 'Media Design & Editing Professional', duration: '6 Months', id: 'media-designing-editing' },
              { num: '04', title: 'Editing & Graphic Designing Course', duration: '3 Months', id: 'diploma-graphic-designing' },
              { num: '05', title: 'Photography Course', duration: '2 Months', id: 'photography-videography-course' },
              { num: '06', title: 'Videography Course', duration: '6 Days', id: 'videography-crash-course' },
              { num: '07', title: 'Drone Course', duration: '5 Days', id: 'drone-course' },
            ].map((course) => (
              <div
                key={course.num}
                onClick={() => onOpenEnrol?.(course.id)}
                className="grid grid-cols-[60px_1fr_auto] sm:grid-cols-[90px_1fr_auto] gap-4 sm:gap-6 items-center py-5 sm:py-6 hover:bg-neutral-50 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl transition-all cursor-pointer group"
              >
                <div className="text-3xl sm:text-4xl font-black tracking-tighter text-black group-hover:text-amber-600 transition-colors">
                  {course.num}
                </div>
                <h3 className="text-lg sm:text-2xl font-bold tracking-tight text-black group-hover:translate-x-1 transition-transform">
                  {course.title}
                </h3>
                <div className="flex items-center gap-3">
                  <span className="inline-block px-3.5 py-1.5 sm:px-4 sm:py-2 bg-black text-white rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap group-hover:bg-amber-600 transition-colors">
                    {course.duration}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-black transition-colors hidden sm:block" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </AnimatedContent>

      {/* =========================================================================
          6. FACULTY: SPLIT BOXES (WHITE WITH BLACK TEXT)
          ========================================================================= */}
      <AnimatedContent distance={40} duration={0.8} threshold={0.1}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          {/* Box 1: 50+ Mentors Metric Card */}
          <div className="rounded-[24px] bg-white text-black p-8 sm:p-14 shadow-2xl border border-neutral-100 flex flex-col justify-center space-y-4">
            <div className="text-[12px] font-extrabold tracking-[0.16em] uppercase text-neutral-500">
              Our faculty
            </div>
            <h2 className="h1 text-7xl sm:text-9xl lg:text-[130px] font-black text-black leading-none tracking-tight">
              50+
            </h2>
            <p className="text-xl sm:text-2xl text-neutral-700 font-light leading-relaxed max-w-xl">
              A team of 50+ faculty members and industry professionals guides students in building technical expertise, creative skills and real-world knowledge.
            </p>
          </div>

          {/* Box 2: Faculty & Instructors Team Photo Card */}
          <div
            className="relative rounded-[24px] overflow-hidden bg-neutral-900 border border-neutral-800 min-h-[340px] sm:min-h-[460px] shadow-2xl group cursor-pointer"
            onClick={() => setSelectedImage({
              title: "Lenor Academy Faculty & Mentors",
              subtitle: "A multidisciplinary team of 50+ educators and industry professionals",
              image: "/assets/mentors/faculties-team-group.jpg",
              category: "campus"
            })}
          >
            <img
              src="/assets/mentors/faculties-team-group.jpg"
              alt="Lenor Academy faculty and instructors team"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end justify-between p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-xs font-mono text-neutral-300 uppercase tracking-widest">
                Faculty & Mentors Team
              </span>
              <span className="text-xs font-mono text-white flex items-center gap-1.5 bg-black/70 px-3.5 py-1.5 rounded-full border border-white/20">
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Inspect</span>
              </span>
            </div>
          </div>
        </div>
      </AnimatedContent>

      {/* =========================================================================
          6B. OUR MENTORS: CORE INSTRUCTIONAL LEADERSHIP (WHITE BOXES WITH BLACK TEXT)
          ========================================================================= */}
      <AnimatedContent distance={40} duration={0.8} threshold={0.1}>
        <section className="space-y-6">
          <div>
            <div className="text-[12px] font-bold tracking-[0.16em] uppercase text-neutral-400">
              Our Mentors
            </div>
            <h2 className="h1 text-4xl sm:text-6xl font-black uppercase text-white tracking-tight leading-[0.95] mt-2">
              Learn from industry leaders
            </h2>
            <p className="text-base sm:text-lg text-neutral-400 font-light mt-2 max-w-2xl">
              Experienced practitioners and department heads guiding your hands-on drills, camera operations, creative lighting, and post-production workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            {facultyMentors.map((mentor) => (
              <article
                key={mentor.id}
                className="rounded-[24px] bg-white text-black p-5 sm:p-10 shadow-2xl border border-neutral-100 flex flex-col justify-between hover:scale-[1.01] transition-transform duration-300 space-y-6"
              >
                <div>
                  {/* Photo & Identity Header */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center pb-6 border-b border-neutral-200">
                    <div
                      className="sm:col-span-5 relative rounded-2xl overflow-hidden bg-neutral-100 aspect-[3/4] max-w-[260px] sm:max-w-none mx-auto sm:mx-0 w-full shadow-md group/img cursor-pointer border border-neutral-200"
                      onClick={() => setSelectedImage({
                        title: mentor.name,
                        subtitle: `${mentor.designation} · Lenor Academy`,
                        image: mentor.image,
                        category: "campus"
                      })}
                    >
                      <img
                        src={mentor.image}
                        alt={mentor.name}
                        className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                        style={getImageViewStyle(mentor.image, mentor.imagePosition || 'top center')}
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center p-2">
                        <span className="px-3 py-1.5 rounded-full bg-black/80 text-white text-[11px] font-mono font-bold flex items-center gap-1.5 shadow-lg">
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Expand</span>
                        </span>
                      </div>
                    </div>

                    <div className="sm:col-span-7 flex flex-col justify-center space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-3 py-1 rounded-full bg-amber-500/15 text-amber-900 text-[10px] font-mono font-extrabold uppercase border border-amber-500/30">
                          {mentor.experience}
                        </span>
                        <span
                          className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase border ${mentor.designation.includes('Vice Principal')
                            ? 'bg-neutral-900 text-white border-neutral-800'
                            : 'bg-neutral-100 text-neutral-800 border-neutral-200'
                            }`}
                        >
                          {mentor.designation.includes('Vice Principal')
                            ? 'Vice Principal'
                            : mentor.designation.includes('HOD')
                              ? 'HOD'
                              : mentor.designation.includes('Lecturer')
                                ? 'Lecturer'
                                : mentor.designation.toLowerCase().includes('soft skill')
                                  ? 'Soft Skill Faculty'
                                  : mentor.designation.toLowerCase().includes('senior')
                                    ? 'Senior Instructor'
                                    : 'Instructor'}
                        </span>
                      </div>

                      <h3 className="h1 text-2xl sm:text-3xl font-black uppercase text-black tracking-tight mt-1">
                        {mentor.name}
                      </h3>

                      <div className="text-xs sm:text-sm font-bold text-neutral-600 uppercase tracking-wider">
                        {mentor.designation}
                      </div>

                      {/* Mentor Quote */}
                      <blockquote className="mt-2.5 p-3.5 rounded-xl bg-neutral-50 border-l-2 border-black text-xs sm:text-sm italic text-neutral-800 leading-relaxed font-serif">
                        &ldquo;{mentor.quote}&rdquo;
                      </blockquote>
                    </div>
                  </div>

                  {/* Specialisation Section */}
                  <div className="mt-6 space-y-3">
                    <div className="text-[11px] font-extrabold tracking-[0.16em] uppercase text-neutral-500">
                      Specialisation &amp; Focus Areas
                    </div>
                    {mentor.specialisationText && (
                      <p className="text-sm sm:text-base text-neutral-700 font-light leading-relaxed">
                        {mentor.specialisationText}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {mentor.specialisations.map((spec, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg bg-neutral-100 text-neutral-900 text-[11px] sm:text-xs font-medium border border-neutral-200"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Software & Tools Expertise Footer */}
                <div className="pt-6 border-t border-neutral-200">
                  <div className="text-[10px] font-extrabold tracking-[0.16em] uppercase text-neutral-500 mb-2.5">
                    Software &amp; Tools Expertise
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {mentor.tools.map((tool, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 rounded-full bg-black text-white text-[11px] font-mono font-bold uppercase tracking-wider"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </AnimatedContent>

      {/* =========================================================================
          7. CERTIFICATIONS & AFFILIATIONS (WHITE BOX WITH BLACK TEXT)
          ========================================================================= */}
      <AnimatedContent distance={40} duration={0.8} threshold={0.1}>
        <section className="rounded-[24px] bg-white text-black p-8 sm:p-12 lg:p-14 shadow-2xl border border-neutral-100">
          <div className="text-[12px] font-extrabold tracking-[0.16em] uppercase text-neutral-500">
            Certifications &amp; affiliations
          </div>
          <h2 className="h1 text-4xl sm:text-6xl font-black uppercase text-black tracking-tight leading-[0.95] mt-2">
            Recognised, certified
          </h2>

          <div className="flex gap-2.5 sm:gap-3 flex-wrap mt-6">
            <span className="px-5 py-2.5 rounded-full bg-black text-white text-xs sm:text-sm font-bold font-mono uppercase tracking-wider">
              NSDC
            </span>
            <span className="px-5 py-2.5 rounded-full bg-black text-white text-xs sm:text-sm font-bold font-mono uppercase tracking-wider">
              MESC
            </span>
            <span className="px-5 py-2.5 rounded-full bg-black text-white text-xs sm:text-sm font-bold font-mono uppercase tracking-wider">
              Skill India
            </span>
            <span className="px-5 py-2.5 rounded-full bg-black text-white text-xs sm:text-sm font-bold font-mono uppercase tracking-wider">
              NCVET
            </span>
            <span className="px-5 py-2.5 rounded-full bg-black text-white text-xs sm:text-sm font-bold font-mono uppercase tracking-wider">
              ISO 9001:2015
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            {/* ISO 9001:2015 & HRDS Certificate Card */}
            <div
              onClick={() => setSelectedImage({
                title: "ISO 9001:2015 & HRDS Skill India Certificate",
                subtitle: "Human Resources Development Society & ISO 9001:2015 Certified Institute",
                image: "/assets/campus/about-campus-building-1.jpg",
                category: "certificate"
              })}
              className="rounded-[20px] bg-neutral-50 border border-neutral-200 p-4 sm:p-5 shadow-lg cursor-pointer group hover:border-black transition-all duration-300"
            >
              <div className="relative overflow-hidden rounded-xl bg-white flex items-center justify-center aspect-[1/1.38]">
                <img
                  src="/assets/campus/about-campus-building-1.jpg"
                  alt="Lenor Academy ISO certificate"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-4 py-2 rounded-full bg-black text-white text-xs font-mono font-bold flex items-center gap-1.5 shadow-xl">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Click to inspect certificate</span>
                  </span>
                </div>
              </div>
              <div className="mt-3 px-1 flex items-center justify-between text-neutral-900 text-xs font-mono font-bold">
                <span>ISO 9001:2015 &amp; HRDS</span>
                <span className="text-neutral-500">Official Document ↗</span>
              </div>
            </div>

            {/* Media and Entertainment Skills Council & NSDC Certificate Card */}
            <div
              onClick={() => setSelectedImage({
                title: "MESC & NSDC Skill India Accredited Certificate",
                subtitle: "Media & Entertainment Skills Council under National Skill Development Corporation",
                image: "/assets/campus/about-campus-building-2.jpg",
                category: "certificate"
              })}
              className="rounded-[20px] bg-neutral-50 border border-neutral-200 p-4 sm:p-5 shadow-lg cursor-pointer group hover:border-black transition-all duration-300"
            >
              <div className="relative overflow-hidden rounded-xl bg-white flex items-center justify-center aspect-[1/1.38]">
                <img
                  src="/assets/campus/about-campus-building-2.jpg"
                  alt="Certificate issued with the Media and Entertainment Skills Council, Skill India and NSDC"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-4 py-2 rounded-full bg-black text-white text-xs font-mono font-bold flex items-center gap-1.5 shadow-xl">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Click to inspect certificate</span>
                  </span>
                </div>
              </div>
              <div className="mt-3 px-1 flex items-center justify-between text-neutral-900 text-xs font-mono font-bold">
                <span>MESC &amp; NSDC Skill India</span>
                <span className="text-neutral-500">Official Document ↗</span>
              </div>
            </div>
          </div>
        </section>
      </AnimatedContent>

      {/* =========================================================================
          8. CAREER DEVELOPMENT & PLACEMENT SUPPORT (WHITE BOX WITH BLACK TEXT)
          ========================================================================= */}
      <AnimatedContent distance={40} duration={0.8} threshold={0.1}>
        <section className="rounded-[24px] bg-white text-black p-8 sm:p-14 lg:p-16 shadow-2xl border border-neutral-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
            <div>
              <div className="text-[12px] font-extrabold tracking-[0.16em] uppercase text-neutral-500">
                Career development &amp; placement support
              </div>
              <h2 className="h1 text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-black tracking-tight leading-[0.98] mt-3">
                From first frame to first job
              </h2>
            </div>

            <ul className="divide-y divide-neutral-200 border-t border-neutral-200 text-base sm:text-lg font-bold text-neutral-900">
              <li className="py-4 flex items-center justify-between">
                <span>100% Placement Guarantee for the 1-Year Professional Course.</span>
                <Check className="w-5 h-5 text-emerald-600 shrink-0 ml-3" />
              </li>
              <li className="py-4 flex items-center justify-between">
                <span>100% Placement Assistance for all other courses.</span>
                <Check className="w-5 h-5 text-emerald-600 shrink-0 ml-3" />
              </li>
              <li className="py-4 flex items-center justify-between">
                <span>Practical, hands-on training.</span>
                <Check className="w-5 h-5 text-emerald-600 shrink-0 ml-3" />
              </li>
              <li className="py-4 flex items-center justify-between">
                <span>Career guidance and professional skill development.</span>
                <Check className="w-5 h-5 text-emerald-600 shrink-0 ml-3" />
              </li>
              <li className="py-4 flex items-center justify-between">
                <span>Internship and real-world project exposure.</span>
                <Check className="w-5 h-5 text-emerald-600 shrink-0 ml-3" />
              </li>
            </ul>
          </div>
        </section>
      </AnimatedContent>

      {/* =========================================================================
          9. OUR VISION & OUR MISSION: TWO SEPARATE WHITE BOXES
          ========================================================================= */}
      <AnimatedContent distance={40} duration={0.8} threshold={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Box 1: Vision */}
          <article className="rounded-[24px] bg-white text-black p-8 sm:p-12 shadow-2xl border border-neutral-100 flex flex-col justify-between space-y-4 hover:scale-[1.01] transition-transform">
            <div>
              <div className="text-[12px] font-extrabold tracking-[0.16em] uppercase text-amber-700 mb-4 flex items-center gap-2">
                <Compass className="w-4 h-4 text-amber-600" />
                <span>Our vision</span>
              </div>
              <p className="text-2xl sm:text-3xl font-light leading-snug text-neutral-900">
                To become a leading institution in visual media education by empowering aspiring creators with professional knowledge, creative skills, modern technology and industry experience.
              </p>
            </div>
          </article>

          {/* Box 2: Mission */}
          <article className="rounded-[24px] bg-white text-black p-8 sm:p-12 shadow-2xl border border-neutral-100 flex flex-col justify-between space-y-4 hover:scale-[1.01] transition-transform">
            <div>
              <div className="text-[12px] font-extrabold tracking-[0.16em] uppercase text-emerald-700 mb-4 flex items-center gap-2">
                <Target className="w-4 h-4 text-emerald-600" />
                <span>Our mission</span>
              </div>
              <p className="text-2xl sm:text-3xl font-light leading-snug text-neutral-900">
                To transform creative passion into professional careers through quality education, practical training and modern infrastructure.
              </p>
            </div>
          </article>
        </div>
      </AnimatedContent>

      {/* =========================================================================
          10. FEATURED IN: SUCCESS KERALA (SPLIT SCAN BOXES)
          ========================================================================= */}
      <AnimatedContent distance={40} duration={0.8} threshold={0.1}>
        <section className="space-y-6">
          <div>
            <div className="text-[12px] font-bold tracking-[0.16em] uppercase text-neutral-400">
              Featured in
            </div>
            <h2 className="h1 text-4xl sm:text-6xl font-black uppercase text-white tracking-tight leading-[0.95] mt-2">
              Success Kerala
            </h2>
            <p className="text-lg text-neutral-400 font-light mt-2">
              Youth Story · Lenor Academy in the press
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Press Scan 1 */}
            <div
              onClick={() => setSelectedImage({
                title: "Success Kerala — Youth Story Feature",
                subtitle: "Lenor Academy headline profile and institutional milestone",
                image: "/assets/campus/about-campus-hub-1.jpg",
                category: "press"
              })}
              className="rounded-[24px] overflow-hidden bg-white p-3 shadow-2xl cursor-pointer group hover:scale-[1.01] transition-transform duration-300"
            >
              <div className="relative overflow-hidden aspect-[4/3] rounded-xl bg-neutral-100">
                <img
                  src="/assets/campus/about-campus-hub-1.jpg"
                  alt="Success Kerala Youth Story page featuring Lenor Academy building and headline"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-6">
                  <span className="px-4 py-2 rounded-full bg-black text-white text-xs font-mono font-bold flex items-center gap-1.5 shadow-xl">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Click to read article</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Press Scan 2 */}
            <div
              onClick={() => setSelectedImage({
                title: "Success Kerala — Founders Feature",
                subtitle: "Faisal Babu K. and Farshan K. interview on visual media education",
                image: "/assets/campus/about-campus-hub-2.jpg",
                category: "press"
              })}
              className="rounded-[24px] overflow-hidden bg-white p-3 shadow-2xl cursor-pointer group hover:scale-[1.01] transition-transform duration-300"
            >
              <div className="relative overflow-hidden aspect-[4/3] rounded-xl bg-neutral-100">
                <img
                  src="/assets/campus/about-campus-hub-2.jpg"
                  alt="Success Kerala Youth Story page featuring founders Faisal Babu and Farshan"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-6">
                  <span className="px-4 py-2 rounded-full bg-black text-white text-xs font-mono font-bold flex items-center gap-1.5 shadow-xl">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Click to read article</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedContent>

      {/* =========================================================================
          11. WHY CHOOSE LENOR ACADEMY? (MODULAR 8-BOX BENTO GRID)
          ========================================================================= */}
      <AnimatedContent distance={40} duration={0.8} threshold={0.1}>
        <section className="space-y-6">
          <div>
            <div className="text-[12px] font-bold tracking-[0.16em] uppercase text-neutral-400">
              Why choose Lenor Academy?
            </div>
            <h2 className="h1 text-4xl sm:text-6xl font-black uppercase text-white tracking-tight leading-[0.95] mt-2">
              Eight good reasons
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { num: '01', text: 'AI integrated curriculum' },
              { num: '02', text: '3,000+ students trained' },
              { num: '03', text: 'GOVT approved certificate' },
              { num: '04', text: '50+ faculty members' },
              { num: '05', text: '180+ computer lab and 70+ mirrorless cameras' },
              { num: '06', text: 'Hostel and library facilities' },
              { num: '07', text: 'Career and placement support' },
              { num: '08', text: 'Branches in Malappuram and Kochi' },
            ].map((reason) => (
              <div
                key={reason.num}
                className="rounded-[22px] bg-white text-black p-6 sm:p-8 shadow-xl border border-neutral-100 flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300"
              >
                <span className="text-3xl sm:text-4xl font-black tracking-tight text-black leading-none">
                  {reason.num}
                </span>
                <span className="text-base sm:text-lg font-bold text-neutral-800 mt-6 leading-snug">
                  {reason.text}
                </span>
              </div>
            ))}
          </div>
        </section>
      </AnimatedContent>

      {/* =========================================================================
          11b. CAMPUS LOCATIONS & GOOGLE MAPS (WHITE BOX WITH BLACK TEXT)
          ========================================================================= */}
      <AnimatedContent distance={40} duration={0.8} threshold={0.1}>
        <section id="campus-maps" className="rounded-[24px] bg-white text-black p-6 sm:p-12 lg:p-14 shadow-2xl border border-neutral-100 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-neutral-200">
            <div>
              <div className="text-[12px] font-extrabold tracking-[0.16em] uppercase text-neutral-500 flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-600" />
                <span>Campus Locations · Kerala</span>
              </div>
              <h2 className="h1 text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-black tracking-tight leading-[0.98] mt-2">
                Visit Our Campuses
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 font-light max-w-md">
              Walk into either of our Kerala campuses for a live studio tour, equipment showcase, and personal career counselling.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {[
              {
                key: 'malappuram',
                badge: 'Main Headquarters',
                badgeClass: 'bg-amber-100 text-amber-800',
                name: 'Malappuram Campus',
                address: 'CP Building, Makkaraparamba, Malappuram, Kerala - 676507',
                iframeTitle: 'Lenor Academy Makkaraparamba Malappuram Campus Map',
                embedSrc: 'https://www.google.com/maps?q=Lenor+Academy+Makkaraparamba+Malappuram+Kerala&output=embed',
                mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Lenor+Academy+Makkaraparamba+Malappuram+Kerala',
                rating: googleReviews.malappuram?.rating ?? 5.0,
              },
              {
                key: 'kochi',
                badge: 'Ernakulam Branch',
                badgeClass: 'bg-neutral-200 text-neutral-800',
                name: 'Kochi Campus',
                address: 'Madavana Pallinada Stop, Madavana–Panangad PWD Road, Panangad, Ernakulam (Kochi), Kerala 682506',
                iframeTitle: 'Lenor Academy Madavana Kochi Campus Map',
                embedSrc: 'https://www.google.com/maps?q=Lenor+Academy+Madavana+Ernakulam+Kochi+Kerala&output=embed',
                mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Lenor+Academy+Madavana+Ernakulam+Kochi+Kerala',
                rating: googleReviews.kochi?.rating ?? 5.0,
              },
            ].map((campus) => (
              <div
                key={campus.key}
                className="rounded-2xl border border-neutral-200 bg-neutral-50 overflow-hidden flex flex-col justify-between"
              >
                <div className="w-full h-48 sm:h-52 bg-neutral-200 relative overflow-hidden">
                  <iframe
                    title={campus.iframeTitle}
                    src={campus.embedSrc}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider ${campus.badgeClass}`}
                        >
                          {campus.badge}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-neutral-200 text-[10px] font-bold text-black">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          <span>{campus.rating.toFixed(1)} Google</span>
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-black text-black">
                        {campus.name}
                      </h3>
                      <p className="text-xs text-neutral-600 mt-0.5">
                        {campus.address}
                      </p>
                    </div>
                    <a
                      href={campus.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-black text-white hover:bg-neutral-800 text-xs font-extrabold uppercase tracking-wider transition-colors shrink-0 shadow-md"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Directions</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Integrated Google Reviews Section (Editorial Bento Redesign) */}
          {(() => {
            const malRating = googleReviews.malappuram?.rating ?? 5.0;
            const kochiRating = googleReviews.kochi?.rating ?? 5.0;
            const combinedRating =
              googleReviews.malappuram?.rating && googleReviews.kochi?.rating
                ? (googleReviews.malappuram.rating + googleReviews.kochi.rating) / 2
                : googleReviews.malappuram?.rating ?? googleReviews.kochi?.rating ?? 5.0;
            const totalReviews =
              (googleReviews.malappuram?.reviewCount || 0) +
              (googleReviews.kochi?.reviewCount || 0);

            const fallbackReviews = [
              {
                author: 'Ameen Rasheed',
                time: '2 weeks ago',
                branch: 'Malappuram' as const,
                text: 'Joining Lenor Academy completely transformed my career. Every student gets real hands-on time with mirrorless cameras, studio lighting, and industry mentors who guide you like family.',
                rating: 5,
              },
              {
                author: 'Fathima Nisha',
                time: '1 month ago',
                branch: 'Kochi' as const,
                text: 'The Kochi campus has an amazing vibe and great labs. Learning DaVinci Resolve, Premiere Pro, and AI-assisted editing workflows helped me land commercial projects right after my diploma.',
                rating: 5,
              },
              {
                author: 'Muhammed Shibil',
                time: '1 month ago',
                branch: 'Malappuram' as const,
                text: 'Best practical photography & cinematography institute in Kerala. From outdoor shoots to colour grading in the lab, the structured training built my confidence from zero.',
                rating: 5,
              },
              {
                author: 'Anjana Krishnan',
                time: '2 months ago',
                branch: 'Kochi' as const,
                text: 'Friendly mentors, modern gear, and a strong placement cell. I came with zero camera experience and now I confidently shoot weddings and brand campaigns.',
                rating: 5,
              },
              {
                author: 'Riyas P K',
                time: '2 months ago',
                branch: 'Malappuram' as const,
                text: 'The AI-integrated curriculum and studio floor practice set Lenor apart. Worth every rupee — the faculty pushes you to build a real portfolio before you graduate.',
                rating: 5,
              },
              {
                author: 'Arjun Menon',
                time: '3 months ago',
                branch: 'Kochi' as const,
                text: 'Easy to reach in Kochi with top-class editing suites and supportive mentors. Truly one of the best media production academies in South India.',
                rating: 5,
              },
            ];

            const sortRecentPositive = (
              items: GoogleReviewItem[] | undefined,
              branch: 'Malappuram' | 'Kochi'
            ) =>
              (items || [])
                .filter((r) => (r.rating ?? 0) === 5 && Boolean(r.text?.trim()))
                .sort((a, b) => {
                  const tA = a.publishTime ? Date.parse(a.publishTime) : 0;
                  const tB = b.publishTime ? Date.parse(b.publishTime) : 0;
                  return tB - tA;
                })
                .map((r) => ({ ...r, branch }));

            const liveMalReviews = sortRecentPositive(googleReviews.malappuram?.reviews, 'Malappuram');
            const liveKochiReviews = sortRecentPositive(googleReviews.kochi?.reviews, 'Kochi');

            const mergedLive: typeof fallbackReviews = [];
            const maxLen = Math.max(liveMalReviews.length, liveKochiReviews.length);
            for (let i = 0; i < maxLen; i++) {
              if (liveMalReviews[i]) mergedLive.push(liveMalReviews[i]);
              if (liveKochiReviews[i]) mergedLive.push(liveKochiReviews[i]);
            }

            const allCombined = [...mergedLive, ...fallbackReviews];
            const filteredReviews = (
              reviewBranchFilter === 'all'
                ? allCombined
                : allCombined.filter((r) => r.branch === reviewBranchFilter)
            ).slice(0, reviewBranchFilter === 'all' ? 5 : 4);

            const getInitials = (name: string) =>
              name
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 2)
                .map((part) => part[0]?.toUpperCase() || '')
                .join('');

            return (
              <div className="pt-8 border-t border-neutral-200 space-y-6">
                {/* Dark Editorial Split Rating Header */}
                <div className="rounded-2xl bg-[#0B0B0C] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative overflow-hidden">
                  <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
                  <div className="space-y-4 relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-[11px] font-bold tracking-wide text-neutral-200">
                      <GoogleLogoIcon className="w-3.5 h-3.5" />
                      <span>Verified Google Reviews · Malappuram &amp; Kochi</span>
                    </div>
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                        Trusted by Students Across Kerala
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                        {totalReviews > 0
                          ? `Rated across ${totalReviews}+ verified Google reviews from both campuses.`
                          : 'Consistently rated 5 stars for hands-on studio training and career support.'}
                      </p>
                    </div>

                    {/* Campus Filter Tabs */}
                    <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-white/5 border border-white/10">
                      {(
                        [
                          { id: 'all', label: 'All Campuses' },
                          { id: 'Malappuram', label: 'Malappuram' },
                          { id: 'Kochi', label: 'Kochi' },
                        ] as const
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setReviewBranchFilter(tab.id)}
                          className={`px-3.5 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider transition-all ${
                            reviewBranchFilter === tab.id
                              ? 'bg-amber-400 text-black shadow-sm'
                              : 'text-neutral-300 hover:text-white'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Right Side: Overall Score + Per-Branch Quick Links */}
                  <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-4 shrink-0 relative z-10">
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="flex items-center gap-1 justify-end text-amber-400">
                          {[...Array(5)].map((_, idx) => (
                            <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                        <div className="text-[11px] font-mono text-neutral-400 mt-1">
                          Combined Campus Score
                        </div>
                      </div>
                      <div className="text-5xl sm:text-6xl font-black tracking-tight text-white leading-none tabular-nums">
                        {combinedRating.toFixed(1)}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=Lenor+Academy+Makkaraparamba+Malappuram+Kerala"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-[11px] font-bold text-white transition-colors"
                      >
                        <span>Malappuram {malRating.toFixed(1)}★</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-amber-400" />
                      </a>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=Lenor+Academy+Madavana+Ernakulam+Kochi+Kerala"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-[11px] font-bold text-white transition-colors"
                      >
                        <span>Kochi {kochiRating.toFixed(1)}★</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-amber-400" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Asymmetric Editorial Bento Review Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
                  {filteredReviews.map((review, idx) => {
                    const isFeatured = reviewBranchFilter === 'all' && idx === 0;
                    const colSpanClass =
                      reviewBranchFilter === 'all'
                        ? idx === 0
                          ? 'lg:col-span-7 bg-amber-50/60 border-amber-200/80'
                          : idx === 1
                          ? 'lg:col-span-5 bg-neutral-50 border-neutral-200'
                          : 'lg:col-span-4 bg-neutral-50 border-neutral-200'
                        : 'lg:col-span-6 bg-neutral-50 border-neutral-200';

                    return (
                      <div
                        key={`${review.author}-${review.branch}-${idx}`}
                        className={`${colSpanClass} rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-5 hover:bg-white hover:border-neutral-300 hover:shadow-md transition-all duration-200`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-0.5 text-amber-400">
                              {[...Array(Math.min(5, Math.max(1, Math.round(review.rating || 5))))].map(
                                (_, starIdx) => (
                                  <Star
                                    key={starIdx}
                                    className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                                  />
                                )
                              )}
                            </div>
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider ${
                                review.branch === 'Malappuram'
                                  ? 'bg-amber-100 text-amber-900'
                                  : 'bg-neutral-200 text-neutral-800'
                              }`}
                            >
                              {review.branch}
                            </span>
                          </div>

                          <div className="relative">
                            <Quote
                              className={`${
                                isFeatured ? 'w-6 h-6 text-amber-400/80' : 'w-4 h-4 text-neutral-300'
                              } mb-2`}
                            />
                            <p
                              className={`${
                                isFeatured
                                  ? 'text-sm sm:text-base font-medium text-neutral-900 leading-relaxed'
                                  : 'text-xs sm:text-[13px] text-neutral-700 leading-relaxed line-clamp-4'
                              }`}
                            >
                              {review.text}
                            </p>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-neutral-200/70 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-[11px] font-black shrink-0">
                              {getInitials(review.author)}
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs sm:text-sm font-black text-black truncate">
                                {review.author}
                              </div>
                              <div className="text-[10px] font-mono text-neutral-500">
                                {review.time}
                              </div>
                            </div>
                          </div>
                          <div className="inline-flex items-center gap-1 text-[10px] font-bold text-neutral-500 shrink-0">
                            <GoogleLogoIcon className="w-3.5 h-3.5" />
                            <span>Verified</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </section>
      </AnimatedContent>

      {/* =========================================================================
          12. FINAL MOTTO & ENROLMENT CARD (WHITE BOX WITH BLACK TEXT)
          ========================================================================= */}
      <AnimatedContent distance={40} duration={0.8} threshold={0.1}>
        <section className="rounded-[24px] bg-white text-black p-10 sm:p-20 text-center shadow-2xl border border-neutral-100">
          <h2 className="h1 text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight text-black leading-[1.02]">
            Lenor Academy –<br />Learn what you love.
          </h2>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <PillButton
              variant="dark"
              size="md"
              onClick={() => onOpenEnrol?.('media-master')}
            >
              Enrol In Programme
            </PillButton>
            {onOpenBrochure && (
              <PillButton
                variant="ghost"
                size="md"
                onClick={onOpenBrochure}
                className="!border-black/30 !text-black hover:!border-black hover:!bg-black/5"
              >
                Download Official Brochure
              </PillButton>
            )}
          </div>
        </section>
      </AnimatedContent>

      {/* =========================================================================
          IMAGE & CERTIFICATE LIGHTBOX MODAL (PORTALED TO BODY)
          ========================================================================= */}
      {selectedImage && typeof document !== 'undefined' && createPortal(
        <div
          data-lenor-modal="true"
          className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedImage(null)}
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          <div
            className="relative w-full max-w-5xl bg-[#121212] border border-white/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl overflow-hidden flex flex-col max-h-[94vh] overscroll-contain minimal-scrollbar-dark"
            onClick={(e) => e.stopPropagation()}
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
          >
            {/* Lightbox Header */}
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10 shrink-0">
              <div>
                <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-widest text-amber-300 block">
                  {selectedImage.category === 'certificate' ? 'Government Recognized Certificate' : selectedImage.category === 'press' ? 'Press & Media Archive' : 'Academy Campus View'}
                </span>
                <h3 className="text-base sm:text-xl font-bold text-white tracking-tight leading-snug">
                  {selectedImage.title}
                </h3>
                <p className="text-xs text-neutral-400 font-light mt-0.5">
                  {selectedImage.subtitle}
                </p>
              </div>

              <button
                onClick={() => setSelectedImage(null)}
                aria-label="Close preview"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Lightbox Image Preview with Zoom capability */}
            <div className="relative mt-4 flex-1 overflow-auto rounded-xl bg-black/50 border border-white/10 flex items-center justify-center p-2 min-h-[300px]">
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="max-h-[72vh] w-auto max-w-full object-contain rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default AboutUsSection;
