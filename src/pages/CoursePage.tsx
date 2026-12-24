import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Check,
  Sparkles,
  Award,
  CreditCard,
  MapPin,
  ArrowUpRight,
  MessageCircle,
  BookOpen,
} from 'lucide-react';
import { usePrograms } from '../hooks/useAcademyData';
import { ACADEMY_INFO } from '../data/academyData';
import { COURSE_ROUTES, getCourseRouteBySlug } from '../data/courseRoutes';
import { PillButton } from '../components/PillButton';

interface CoursePageProps {
  onOpenEnrol: (programId?: string) => void;
  onOpenBrochure: () => void;
}

export const CoursePage: React.FC<CoursePageProps> = ({
  onOpenEnrol,
  onOpenBrochure,
}) => {
  const { slug } = useParams<{ slug: string }>();
  const meta = getCourseRouteBySlug(slug);
  const { programs } = usePrograms();
  const prog = programs.find((p) => p.id === meta.programId) || programs[0];

  useEffect(() => {
    if (!prog) return;
    const scriptId = 'lenor-course-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const numericPrice = prog.price.replace(/[^0-9]/g, '');
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Course',
          '@id': `https://www.lenoracademy.com/courses/${meta.slug}#course`,
          name: prog.name,
          description: prog.description,
          provider: { '@id': 'https://www.lenoracademy.com/#organization' },
          educationalCredentialAwarded: prog.certification,
          inLanguage: ['en', 'ml'],
          offers: {
            '@type': 'Offer',
            category: 'Paid',
            price: numericPrice,
            priceCurrency: 'INR',
            availability: 'https://schema.org/InStock',
          },
          hasCourseInstance: [
            {
              '@type': 'CourseInstance',
              courseMode: 'Onsite',
              location: { '@id': 'https://www.lenoracademy.com/#campus-malappuram' },
            },
            {
              '@type': 'CourseInstance',
              courseMode: 'Onsite',
              location: { '@id': 'https://www.lenoracademy.com/#campus-kochi' },
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: `What is the fee for ${prog.name} at Lenor Academy?`,
              acceptedAnswer: {
                '@type': 'Answer',
                text: `The total course fee for ${prog.name} (${prog.duration}) is ${prog.price}. ${prog.installments}.`,
              },
            },
            {
              '@type': 'Question',
              name: 'Do I need to bring my own camera or laptop?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No. Lenor Academy provides 100% of cameras, lenses, cinema rigs, gimbals, lighting, drones, and editing workstations at zero extra equipment fee.',
              },
            },
          ],
        },
      ],
    };
    scriptEl.text = JSON.stringify(schema);
    return () => {
      scriptEl?.remove();
    };
  }, [meta.slug, prog]);

  if (!prog) return null;

  const whatsappText = encodeURIComponent(
    `Hi Lenor Academy, I would like details about ${prog.name} (${prog.duration} · ${prog.price}).`
  );

  return (
    <div className="space-y-10">
      {/* Course Hero */}
      <section className="px-4 sm:px-10 pt-8 sm:pt-14 space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono uppercase tracking-wider text-amber-300">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{prog.duration} · {prog.badge}</span>
        </div>

        <h1 className="h1 text-3xl sm:text-5xl lg:text-6xl text-white font-black uppercase tracking-tight leading-[1.02] max-w-5xl">
          {meta.h1}
        </h1>

        <p className="text-base sm:text-lg text-neutral-200 font-light max-w-4xl leading-relaxed">
          {prog.name} at Lenor Academy is a {prog.duration} hands-on programme taught at our Makkaraparamba (Malappuram) and Madavana (Kochi) campuses. Course fee: {prog.price} with Bajaj Finance Easy EMI and structured installments. All cameras, lenses, lighting, drones, and editing workstations are provided at zero extra cost. Certified under {prog.certification}.
        </p>

        <p className="text-sm text-neutral-400 font-light max-w-3xl" lang="ml">
          {meta.malayalamKeyword}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <PillButton variant="primary" size="md" onClick={() => onOpenEnrol(prog.id)}>
            <span className="inline-flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>Enrol Now · 2027 Batch</span>
            </span>
          </PillButton>
          <a
            href={`https://wa.me/919188374232?text=${whatsappText}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-extrabold uppercase tracking-wider transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Ask on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={onOpenBrochure}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 text-white hover:bg-white hover:text-black text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>Download Brochure</span>
          </button>
        </div>
      </section>

      {/* Main White Curriculum & Fee Card */}
      <section className="mx-3 sm:mx-10 rounded-[24px] bg-white text-black p-6 sm:p-10 lg:p-12 shadow-2xl border border-neutral-100 space-y-10">
        {/* Key Facts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-8 border-b border-neutral-200">
          <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200">
            <div className="text-[11px] font-mono uppercase text-neutral-500 font-bold">Total Course Fee</div>
            <div className="text-2xl font-black text-black mt-1">{prog.price}</div>
            <div className="text-xs text-neutral-600 mt-1 flex items-center gap-1">
              <CreditCard className="w-3.5 h-3.5" />
              <span>Bajaj Finance EMI Available</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200">
            <div className="text-[11px] font-mono uppercase text-neutral-500 font-bold">Duration &amp; Batch</div>
            <div className="text-2xl font-black text-black mt-1">{prog.duration}</div>
            <div className="text-xs text-neutral-600 mt-1">{prog.batchSize}</div>
          </div>

          <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200">
            <div className="text-[11px] font-mono uppercase text-neutral-500 font-bold">Certification</div>
            <div className="text-sm font-bold text-black mt-1 flex items-start gap-1.5">
              <Award className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
              <span>{prog.certification}</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200">
            <div className="text-[11px] font-mono uppercase text-neutral-500 font-bold">Eligibility</div>
            <div className="text-sm font-bold text-black mt-1">{prog.eligibility}</div>
            <div className="text-xs text-neutral-600 mt-1">Zero Equipment Fee</div>
          </div>
        </div>

        {/* Curriculum & Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-black uppercase tracking-tight text-black">
              What You Will Learn
            </h2>
            <p className="text-xs font-mono text-neutral-600">{prog.softwareCount}</p>
            <ul className="space-y-2.5">
              {prog.modules.map((mod, idx) => (
                <li
                  key={idx}
                  className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-xs sm:text-sm font-medium text-neutral-800 flex items-start gap-2.5"
                >
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{mod}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <h2 className="text-2xl font-black uppercase tracking-tight text-black">
                Programme Highlights &amp; Equipment
              </h2>
              <ul className="space-y-2.5">
                {prog.highlights.map((hl, idx) => (
                  <li key={idx} className="text-xs sm:text-sm text-neutral-700 flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-black shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-3">
              <h3 className="text-base font-black uppercase text-black flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-600" />
                <span>Campuses Offering This Course</span>
              </h3>
              <p className="text-xs text-neutral-700 leading-relaxed">
                Available at <strong>Malappuram (Makkaraparamba)</strong> and <strong>Kochi (Madavana, Ernakulam)</strong>. Call{' '}
                <a href={`tel:${ACADEMY_INFO.phone}`} className="font-bold underline text-black">
                  {ACADEMY_INFO.phone}
                </a>{' '}
                or visit our campus pages:
              </p>
              <div className="flex flex-wrap gap-2">
                <Link
                  to="/malappuram"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-neutral-300 text-xs font-bold text-black hover:bg-black hover:text-white transition-colors"
                >
                  <span>Malappuram Campus</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/kochi"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-neutral-300 text-xs font-bold text-black hover:bg-black hover:text-white transition-colors"
                >
                  <span>Kochi Campus</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-neutral-300 text-xs font-bold text-black hover:bg-black hover:text-white transition-colors"
                >
                  <span>Meet Faculty</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Course-Specific FAQs */}
        <div className="pt-8 border-t border-neutral-200 space-y-4">
          <h2 className="text-xl font-black uppercase tracking-tight text-black">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-1.5">
              <h3 className="text-sm font-bold text-black">
                What is the fee for {prog.name} at Lenor Academy?
              </h3>
              <p className="text-xs text-neutral-700 leading-relaxed">
                The total course fee for {prog.name} ({prog.duration}) is {prog.price}. {prog.installments}.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-1.5">
              <h3 className="text-sm font-bold text-black">
                Do I need to bring my own camera or laptop?
              </h3>
              <p className="text-xs text-neutral-700 leading-relaxed">
                No. Lenor Academy provides 100% of cameras, lenses, cinema rigs, gimbals, lighting, drones, and editing workstations at zero extra equipment fee.
              </p>
            </div>
          </div>
        </div>

        {/* Other Courses Navigation */}
        <div className="pt-6 border-t border-neutral-200 space-y-3">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500">
            Explore All Lenor Academy Courses
          </div>
          <div className="flex flex-wrap gap-2">
            {COURSE_ROUTES.map((c) => (
              <Link
                key={c.slug}
                to={`/courses/${c.slug}`}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                  c.slug === meta.slug
                    ? 'bg-black text-white'
                    : 'bg-neutral-100 text-neutral-800 hover:bg-neutral-200'
                }`}
              >
                {c.slug.replace(/-/g, ' ').replace(/\b\w/g, (ch) => ch.toUpperCase())}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CoursePage;
