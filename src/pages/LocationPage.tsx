import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Navigation, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { AnimatedContent } from '../components/AnimatedContent';
import { InvestmentSection } from '../components/InvestmentSection';
import { PillButton } from '../components/PillButton';

export type CampusBranchKey = 'malappuram' | 'kochi';

interface LocationPageProps {
  branch: CampusBranchKey;
  onOpenEnrol: (programId?: string) => void;
  onOpenBrochure: () => void;
}

const BRANCH_CONFIG: Record<
  CampusBranchKey,
  {
    eyebrow: string;
    h1: string;
    subtitle: string;
    malayalamSummary: string;
    address: string;
    phone: string;
    mapEmbedSrc: string;
    directionsUrl: string;
    highlights: string[];
    seoTopics: { title: string; keywords: string }[];
    otherBranchPath: string;
    otherBranchLabel: string;
  }
> = {
  malappuram: {
    eyebrow: 'Malappuram Main Campus · Makkaraparamba',
    h1: 'Photography & Videography Institute in Malappuram',
    subtitle:
      'Learn Photography, Videography, Video Editing, and Cinematography at Lenor Academy Malappuram — South Campus, North Campus, Studio Campus & Outdoor Hut.',
    malayalamSummary:
      'മലപ്പുറത്തെ മികച്ച ഫോട്ടോഗ്രാഫി ഇൻസ്റ്റിറ്റ്യൂട്ട് (ലെനോർ അക്കാദമി മലപ്പുറം). ഫോട്ടോഗ്രാഫി ക്ലാസുകൾ, വീഡിയോഗ്രാഫി കോഴ്സ്, വീഡിയോ എഡിറ്റിംഗ്, സിനിമാറ്റോഗ്രഫി, ഡിപ്ലോമ ഇൻ ഫോട്ടോഗ്രാഫി, മൾട്ടിമീഡിയ കോഴ്സുകൾ എന്നിവ പ്രായോഗിക പരിശീലനത്തോടെ പഠിക്കാം.',
    address: 'CP Building, Naranath, Makkaraparamba, Malappuram, Kerala 676507',
    phone: '+91 91883 74232',
    mapEmbedSrc:
      'https://www.google.com/maps?q=Lenor+Academy+Makkaraparamba+Malappuram+Kerala&output=embed',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Lenor+Academy+Makkaraparamba+Malappuram+Kerala',
    highlights: [
      '73+ Sony, Nikon & Canon Mirrorless Camera Bodies for Daily Practice',
      '180+ Individual Workstations for Premiere Pro, DaVinci Resolve & After Effects',
      'Dedicated Commercial Studio-1 Stage, Product Lab & Film Review Screening Theatre',
      'Verified Student Hostel & Library Facilities on Campus',
    ],
    seoTopics: [
      {
        title: 'Photography Classes & Diploma in Malappuram',
        keywords:
          'Basic, Advanced, DSLR, Digital, Wedding, Portrait, Product & Studio Photography Training in Malappuram (ഫോട്ടോഗ്രാഫി പരിശീലനം മലപ്പുറം).',
      },
      {
        title: 'Videography, Editing & Cinematography Course in Malappuram',
        keywords:
          'Camera handling, gimbal training, film making, Premiere Pro, DaVinci Resolve color grading & multimedia courses (വീഡിയോഗ്രാഫി & വീഡിയോ എഡിറ്റിംഗ് കോഴ്സ് മലപ്പുറം).',
      },
    ],
    otherBranchPath: '/kochi',
    otherBranchLabel: 'Explore Kochi Campus',
  },
  kochi: {
    eyebrow: 'Ernakulam Branch · Madavana, Panangad',
    h1: 'Photography & Videography Course in Kochi',
    subtitle:
      'Join Lenor Academy Kochi (Ernakulam) for practical Photography, Videography, Video Editing, Cinematography, and Multimedia training with placement support.',
    malayalamSummary:
      'കൊച്ചിയിലെ മികച്ച ഫോട്ടോഗ്രാഫി അക്കാദമി (ലെനോർ അക്കാദമി കൊച്ചി). കൊച്ചിയിൽ ഫോട്ടോഗ്രാഫി, വീഡിയോഗ്രാഫി, വീഡിയോ എഡിറ്റിംഗ്, സിനിമാറ്റോഗ്രഫി, ഡിപ്ലോമ ഇൻ ഫോട്ടോഗ്രാഫി, മൾട്ടിമീഡിയ കോഴ്സുകൾ പഠിക്കാൻ മികച്ച മീഡിയ പ്രൊഡക്ഷൻ ഇൻസ്റ്റിറ്റ്യൂട്ട്.',
    address:
      'Madavana Pallinada Stop, Madavana-Panangad PWD Road, Panangad, Ernakulam (Kochi), Kerala 682506',
    phone: '+91 91883 74232',
    mapEmbedSrc:
      'https://www.google.com/maps?q=Lenor+Academy+Madavana+Ernakulam+Kochi+Kerala&output=embed',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Lenor+Academy+Madavana+Ernakulam+Kochi+Kerala',
    highlights: [
      'Direct City Connectivity at Madavana Pallinada Stop, Panangad, Ernakulam',
      'Hands-On Mirror-less Camera, Gimbal, Lighting & Editing Lab Training',
      '100% Placement Assurance on 1-Year Media Master Programme & Verified PG Support',
      'NSDC, MESC & Skill India Certified Practical Curriculum',
    ],
    seoTopics: [
      {
        title: 'Photography Institute & Classes in Kochi',
        keywords:
          'Best Photography Institute in Kochi offering Professional, Wedding, Portrait, Product & Studio Photography Courses (കൊച്ചിയിലെ ഫോട്ടോഗ്രാഫി അക്കാദമി).',
      },
      {
        title: 'Videography, Editing & Media Production Institute in Kochi',
        keywords:
          'Videography Course in Kochi, Video Editing Course in Kochi (Premiere Pro & DaVinci Resolve), Cinematography & Diploma Courses (കൊച്ചിയിൽ വീഡിയോഗ്രാഫി & വീഡിയോ എഡിറ്റിംഗ് പഠിക്കാൻ).',
      },
    ],
    otherBranchPath: '/malappuram',
    otherBranchLabel: 'Explore Malappuram Campus',
  },
};

export const LocationPage: React.FC<LocationPageProps> = ({
  branch,
  onOpenEnrol,
  onOpenBrochure,
}) => {
  const cfg = BRANCH_CONFIG[branch];

  return (
    <div className="space-y-12">
      <div className="px-4 sm:px-10 pt-8 sm:pt-14">
        <section className="space-y-6">
          <div className="eye text-[#a39c94]">{cfg.eyebrow}</div>
          <h1 className="h1 text-4xl sm:text-6xl lg:text-7xl text-white font-black uppercase tracking-tight leading-[0.98] max-w-5xl">
            {cfg.h1}
          </h1>
          <p className="text-base sm:text-xl text-neutral-300 font-light max-w-3xl leading-relaxed">
            {cfg.subtitle}
          </p>
          <p className="text-sm sm:text-base text-neutral-400 font-light max-w-3xl leading-relaxed" lang="ml">
            {cfg.malayalamSummary}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <PillButton variant="primary" size="md" onClick={() => onOpenEnrol('media-master')}>
              <span className="inline-flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>Apply for 2027 Batch</span>
              </span>
            </PillButton>
            <Link
              to={cfg.otherBranchPath}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 text-white hover:bg-white hover:text-black text-xs font-extrabold uppercase tracking-wider transition-colors"
            >
              <span>{cfg.otherBranchLabel}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>

      {/* Branch Details + Embedded Google Map */}
      <AnimatedContent distance={40} duration={0.8} threshold={0} className="px-4 sm:px-10">
        <section className="rounded-[24px] bg-white text-black p-6 sm:p-10 lg:p-12 shadow-2xl border border-neutral-100 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-neutral-500">
                <MapPin className="w-4 h-4 text-amber-600" />
                <span>Verified Campus Location</span>
              </div>
              <p className="text-sm sm:text-base font-bold text-black">{cfg.address}</p>
              <a
                href={`tel:${cfg.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 text-sm font-mono font-bold text-neutral-800 hover:text-black"
              >
                <Phone className="w-4 h-4" />
                <span>{cfg.phone}</span>
              </a>
            </div>

            <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-700">
              {cfg.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {cfg.seoTopics.map((topic) => (
                <div key={topic.title} className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200">
                  <h2 className="text-xs font-black uppercase text-black">{topic.title}</h2>
                  <p className="text-[11px] text-neutral-600 mt-1 leading-relaxed">{topic.keywords}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={cfg.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black text-white hover:bg-neutral-800 text-xs font-extrabold uppercase tracking-wider transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Open in Google Maps</span>
              </a>
              <Link
                to="/facilities"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/25 text-black hover:border-black text-xs font-extrabold uppercase tracking-wider transition-colors"
              >
                <span>View Gear &amp; Studio</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="w-full h-64 sm:h-80 rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100">
            <iframe
              title={`${cfg.h1} Google Map`}
              src={cfg.mapEmbedSrc}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>
      </AnimatedContent>

      {/* Courses & Investment */}
      <InvestmentSection onOpenEnrol={onOpenEnrol} onOpenBrochure={onOpenBrochure} />
    </div>
  );
};
