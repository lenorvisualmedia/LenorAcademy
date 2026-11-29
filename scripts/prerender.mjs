import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('[prerender] dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const template = fs.readFileSync(templatePath, 'utf8');
const ORIGIN = 'https://www.lenoracademy.com';

const routes = [
  {
    route: '/',
    keepFaqSchema: true,
    title: 'Lenor Academy | Best Photography Institute in Kerala',
    description:
      'Photography Institute in Kerala offering Videography Course in Kerala, Video Editing Course in Kerala, Cinematography Course in Kerala & Visual Media Production at Malappuram and Kochi.',
    keywords:
      'Photography Institute in Kerala, Videography Course in Kerala, Video Editing Course in Kerala, Cinematography Course in Kerala, Visual Media Production Course, Media Production Institute in Kerala, Photography Training Institute, Lenor Academy, ലെനോർ അക്കാദമി',
    h1: "Build Your Creative Career at Kerala's Professional Photography & Media Academy",
    intro:
      'Lenor Academy is a leading Photography Institute in Kerala offering Videography, Video Editing, Cinematography, Film Making, and Visual Media Production training in Malappuram and Kochi.',
    malayalam:
      'കേരളത്തിലെ മികച്ച ഫോട്ടോഗ്രാഫി ഇൻസ്റ്റിറ്റ്യൂട്ട് — ലെനോർ അക്കാദമി (മലപ്പുറം & കൊച്ചി). ഫോട്ടോഗ്രാഫി, വീഡിയോഗ്രാഫി, വീഡിയോ എഡിറ്റിംഗ്, സിനിമാറ്റോഗ്രഫി കോഴ്സുകൾ.',
    highlights: [
      'Media Master Programme (MMP — 1 Year) · ₹1,49,825/- with 100% Placement Assurance',
      'Visual Media Production (VMP — 6 Months) · ₹68,825/-',
      'Media Design & Editing Professional (6 Months) · ₹64,000/-',
      '73+ Cameras, 78+ Lenses, 180+ Workstations · Zero Equipment Fee',
    ],
  },
  {
    route: '/malappuram',
    keepFaqSchema: false,
    localBusinessJsonLd: {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'Lenor Academy — Malappuram Campus',
      url: 'https://www.lenoracademy.com/malappuram',
      telephone: '+91 91883 74232',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'CP Building, Naranath, Makkaraparamba',
        addressLocality: 'Malappuram',
        addressRegion: 'Kerala',
        postalCode: '676507',
        addressCountry: 'IN',
      },
      hasMap: 'https://maps.app.goo.gl/6ynCX59gDjjjgkjB6?g_st=ic',
    },
    title: 'Photography Institute in Malappuram | Lenor Academy Makkaraparamba',
    description:
      'Best Photography Institute in Malappuram offering Videography Course, Video Editing Course, Cinematography, Diploma in Photography & Multimedia Courses in Makkaraparamba.',
    keywords:
      'Photography Institute in Malappuram, Best Photography Institute in Malappuram, Videography Course in Malappuram, Video Editing Course in Malappuram, Cinematography Course in Malappuram, Media Academy in Malappuram, Diploma in Photography Malappuram, ഫോട്ടോഗ്രാഫി ഇൻസ്റ്റിറ്റ്യൂട്ട് മലപ്പുറം',
    h1: 'Photography & Videography Institute in Malappuram — Lenor Academy',
    intro:
      'Best Photography Institute in Malappuram (Makkaraparamba) with South Campus, North Campus, Studio-1 Stage, Product Lab, and Hostel Facilities.',
    malayalam:
      'മലപ്പുറത്തെ മികച്ച ഫോട്ടോഗ്രാഫി ഇൻസ്റ്റിറ്റ്യൂട്ട്. ഫോട്ടോഗ്രാഫി ക്ലാസുകൾ, വീഡിയോഗ്രാഫി കോഴ്സ്, വീഡിയോ എഡിറ്റിംഗ്, സിനിമാറ്റോഗ്രഫി, ഡിപ്ലോമ ഫോട്ടോഗ്രാഫി മലപ്പുറം.',
    highlights: [
      'Address: CP Building, Naranath, Makkaraparamba, Malappuram, Kerala 676507',
      'Phone: +91 91883 74232',
      'Courses: Media Master (1 Year), Visual Media Production (6 Months), 3-Month Photography & Editing',
    ],
  },
  {
    route: '/kochi',
    keepFaqSchema: false,
    localBusinessJsonLd: {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'Lenor Academy — Kochi Campus',
      url: 'https://www.lenoracademy.com/kochi',
      telephone: '+91 91883 74232',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Madavana Pallinada Stop, Madavana-Panangad PWD Road, Panangad',
        addressLocality: 'Ernakulam (Kochi)',
        addressRegion: 'Kerala',
        postalCode: '682506',
        addressCountry: 'IN',
      },
      hasMap: 'https://maps.app.goo.gl/i2b7MFVnDkp6JAyk7?g_st=ic',
    },
    title: 'Photography Course in Kochi | Best Photography Institute in Kochi — Lenor Academy',
    description:
      'Photography Institute in Kochi (Madavana, Panangad) offering Videography Course in Kochi, Video Editing Course in Kochi, Cinematography & Multimedia Courses with placement support.',
    keywords:
      'Photography Course in Kochi, Photography Institute in Kochi, Best Photography Institute in Kochi, Videography Course in Kochi, Video Editing Course in Kochi, Cinematography Course in Kochi, Media Production Institute in Kochi, Diploma in Photography Kochi, കൊച്ചിയിലെ ഫോട്ടോഗ്രാഫി അക്കാദമി',
    h1: 'Photography & Videography Course in Kochi — Lenor Academy Ernakulam',
    intro:
      'Best Photography Institute in Kochi at Madavana Pallinada Stop, Panangad. Hands-on Photography, Videography, Video Editing, Cinematography & Multimedia courses.',
    malayalam:
      'കൊച്ചിയിലെ ഫോട്ടോഗ്രാഫി അക്കാദമി — കൊച്ചിയിൽ ഫോട്ടോഗ്രാഫി, വീഡിയോഗ്രാഫി, വീഡിയോ എഡിറ്റിംഗ്, സിനിമാറ്റോഗ്രഫി പഠിക്കാൻ ലെനോർ അക്കാദമി കൊച്ചി.',
    highlights: [
      'Address: Madavana Pallinada Stop, Madavana-Panangad PWD Road, Panangad, Kochi, Kerala 682506',
      'Phone: +91 91883 74232',
      'Direct city transit access & verified PG accommodation support',
    ],
  },
  {
    route: '/about',
    keepFaqSchema: false,
    title: 'About Lenor Academy | Media Academy in Malappuram & Kochi, Kerala',
    description:
      'Lenor Academy is a government-empaneled NSDC & MESC creative media academy with campuses in Makkaraparamba (Malappuram) and Madavana (Kochi), 50+ faculty, and 3,000+ alumni.',
    keywords:
      'Lenor Academy, Lenor Academy Kerala, Lenor Media Academy, Lenor Photography Institute, Lenor Academy Reviews, ലെനോർ അക്കാദമി',
    h1: 'About Lenor Academy — Kerala’s Practical Creative Media Institute',
    intro:
      'Established in 2018 with 3,000+ trained students, 50+ faculty mentors, NSDC & MESC accreditation, and campuses in Malappuram & Kochi.',
    highlights: [
      'Malappuram Main Campus: CP Building, Makkaraparamba, Malappuram 676507',
      'Kochi Campus: Madavana Pallinada Stop, Panangad, Ernakulam 682506',
      'Accredited by NSDC, MESC, Skill India Mission & ISO 9001:2015',
    ],
  },
  {
    route: '/facilities',
    keepFaqSchema: false,
    title: 'Photography Training Institute Labs, Cameras & Studios | Lenor Academy',
    description:
      'Hands-on Camera Handling Training, DSLR Photography Course, Studio Photography Course, Gimbal Training & 180+ editing workstations at zero equipment deposit.',
    keywords:
      'Photography Training Institute, Camera Handling Training, DSLR Photography Course, Studio Photography Course, Gimbal Training Course, Digital Photography Course',
    h1: 'Campus Facilities, Camera Fleet, Optics & Production Studios',
    intro:
      'Train with Sony, Nikon & Canon mirrorless cameras, prime & zoom lenses, Godox studio strobes, gimbal rigs, and 180+ editing workstations.',
    highlights: [
      '73+ Camera Bodies & 78+ Prime & Zoom Lenses',
      '180+ Individual DaVinci Resolve, Premiere Pro & After Effects Workstations',
      'Commercial Studio-1 Floor, Product Lab & Film Review Theatre',
    ],
  },
  {
    route: '/placement',
    keepFaqSchema: false,
    title: 'Photography Course with Placement & Career Opportunities | Lenor Academy',
    description:
      'Photography Course with Placement Assurance & Certificate. Explore Lenor Academy alumni working across Kerala, India, and Gulf media networks.',
    keywords:
      'Photography Course with Placement, Photography Course with Certificate, Photography Career Opportunities, How to Become a Professional Photographer',
    h1: 'Placement & Career Outcomes — Lenor Academy Graduates',
    intro:
      '100% placement assurance on the 1-Year Media Master Programme and dedicated career support across India & UAE.',
    highlights: [
      'Graduates working in Kerala, Bengaluru, Mumbai, Dubai, Abu Dhabi & Qatar',
      'Roles: Commercial Photographer, Cinematographer, Video Editor, Colorist & Graphic Designer',
    ],
  },
  {
    route: '/events',
    keepFaqSchema: false,
    title: 'Short Film, Product & Portrait Photography Workshops | Lenor Academy',
    description:
      'Practical workshops on Short Film Making Course, Product Photography Course, Portrait Photography Course, and outdoor cinematography camps.',
    keywords:
      'Short Film Making Course, Product Photography Course, Portrait Photography Course, Photography Workshops Kerala',
    h1: 'Workshops, Short Film Camps & Campus Events',
    intro:
      'Hands-on portrait, product photography, lighting, and short-film bootcamps across Malappuram and Kochi.',
    highlights: [
      'Practical Lighting & Portrait Photography Masterclasses',
      'Outdoor Gimbal, Drone & Short Film Sprints',
    ],
  },
  {
    route: '/blog',
    keepFaqSchema: false,
    title: 'Premiere Pro, DaVinci Resolve & Color Grading Guides (Blog) | Lenor Academy',
    description:
      'Learn Premiere Pro Course tips, DaVinci Resolve Course workflows, Color Grading, Photo Editing, and Basic & Advanced Photography guides from Lenor faculty.',
    keywords:
      'Premiere Pro Course, DaVinci Resolve Course, Color Grading Course, Photo Editing Course, Basic Photography Course, Advanced Photography Course',
    h1: 'Studio Notes — Photography, Editing & Color Grading Guides',
    intro:
      'Practical tutorials on Premiere Pro, DaVinci Resolve color grading, photo retouching, and camera mastery.',
    highlights: [
      'Premiere Pro & DaVinci Resolve Color Grading Workflows',
      'Basic to Advanced Photography & Studio Lighting Techniques',
    ],
  },
  {
    route: '/campaigns',
    keepFaqSchema: false,
    title: 'Photography Admission 2027 & Media Courses After 12th | Lenor Academy',
    description:
      'Photography Admission 2027 now open. Best Media Courses After 12th, Videography Course for Beginners, Photography Course Duration & Bajaj Finance EMI details.',
    keywords:
      'Photography Admission 2027, Lenor Academy Admission, Best Media Courses After 12th, Videography Course for Beginners, Photography Course Duration',
    h1: 'Admissions 2027 & Best Media Courses After 12th',
    intro:
      '2027 Batch Admissions open in Malappuram and Kochi. Free 1-day media orientation and open studio portfolio days.',
    highlights: [
      'Best Media Courses After 12th (2 Months, 3 Months, 6 Months, 1 Year)',
      'Bajaj Finance Easy EMI & Hostel Assistance',
    ],
  },
  {
    route: '/success-stories',
    keepFaqSchema: false,
    title: 'Lenor Academy Reviews, Wedding & Film Making Stories | Lenor Academy',
    description:
      'Watch real student video reviews and graduate stories in Film Making Course, Wedding Photography Course, and Wedding Videography Course at Lenor Academy.',
    keywords:
      'Lenor Academy Reviews, Film Making Course, Wedding Photography Course, Wedding Videography Course, Video Production Course',
    h1: 'Student Success Stories & Video Testimonials',
    intro:
      'Hear directly from Lenor Academy alumni working in wedding photography, commercial filmmaking, and post-production.',
    highlights: [
      'Real Student Video Testimonials & Reels',
      'Verified Alumni Stories Across India & Gulf',
    ],
  },
  {
    route: '/careers',
    keepFaqSchema: false,
    title: 'Lenor Academy Contact & Faculty Careers | Join Our Teaching Team',
    description:
      'Apply for photography, videography, film editing, and graphic design teaching roles at Lenor Academy. Email career@lenoracademy.com or call +91 88485 64021.',
    keywords:
      'Lenor Academy Contact, Photography Faculty Jobs Kerala, Videography Trainer Openings',
    h1: 'Careers at Lenor Academy — Faculty & Studio Staff Openings',
    intro:
      'Join our faculty and studio production team in Malappuram and Kochi. Contact career@lenoracademy.com or +91 88485 64021.',
    highlights: [
      'Faculty Openings: Photography, Cinematography, Editing & Design',
      'Direct HR Contact: career@lenoracademy.com · +91 88485 64021',
    ],
  },
];

const escapeHtml = (str) =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const stripFaqPageFromSchema = (html) => {
  // Remove the FAQPage block from non-FAQ pages so FAQ Schema only appears on eligible FAQ pages
  return html.replace(/,\s*\{\s*"@type":\s*"FAQPage"[\s\S]*?\n\s*\}\s*\n\s*\]/, '\n      ]');
};

const navLinksHtml = routes
  .map((r) => `<a href="${r.route}">${escapeHtml(r.h1.split('—')[0].trim())}</a>`)
  .join(' ');

for (const page of routes) {
  const canonicalUrl = `${ORIGIN}${page.route === '/' ? '/' : page.route}`;
  let html = template;

  if (!page.keepFaqSchema) {
    html = stripFaqPageFromSchema(html);
  }

  if (page.localBusinessJsonLd) {
    html = html.replace(
      '</head>',
      `  <script type="application/ld+json">${JSON.stringify(page.localBusinessJsonLd)}</script>\n  </head>`
    );
  }

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`);
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(page.description)}" />`
  );
  html = html.replace(
    /<meta name="keywords" content="[^"]*"\s*\/?>/,
    `<meta name="keywords" content="${escapeHtml(page.keywords)}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`
  );

  const prerenderBody = `
    <div id="root"><main style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;">
      <nav aria-label="Primary">${navLinksHtml}</nav>
      <h1>${escapeHtml(page.h1)}</h1>
      <p>${escapeHtml(page.intro)}</p>
      ${page.malayalam ? `<p lang="ml">${escapeHtml(page.malayalam)}</p>` : ''}
      <ul>${page.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>
      <p>Contact: +91 91883 74232 · admissions@lenoracademy.com · Makkaraparamba (Malappuram) &amp; Madavana (Kochi), Kerala</p>
    </main></div>`;

  html = html.replace(/<div id="root"><\/div>/, prerenderBody);

  const outPath =
    page.route === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, page.route.slice(1), 'index.html');

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`[prerender] generated ${path.relative(process.cwd(), outPath)} -> ${canonicalUrl}`);
}
