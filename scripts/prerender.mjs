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
    title: 'Lenor Academy | Best Photography & Videography Institute in Kerala',
    description:
      'Learn Photography, Videography, Cinematography, Film Making and Video Editing at Lenor Academy, Kerala. Get hands-on training, industry guidance and career support at our Malappuram and Kochi campuses.',
    h1: "Build Your Creative Career at Kerala's Professional Photography & Media Academy",
    intro:
      'Learn Photography, Videography, Cinematography, Film Making and Editing through hands-on professional training at Lenor Academy in Makkaraparamba (Malappuram) and Madavana (Kochi).',
    highlights: [
      'Media Master Programme (MMP — 1 Year) · ₹1,49,825/- with 100% Placement Assurance',
      'Visual Media Production (VMP — 6 Months) · ₹68,825/-',
      'Media Design & Editing Professional (6 Months) · ₹64,000/-',
      '70+ Cameras, 78+ Prime & Zoom Lenses, 180+ Editing Workstations, Zero Equipment Fee',
    ],
  },
  {
    route: '/about',
    title: 'About Lenor Academy | Campuses, Mentors & Accreditations in Kerala',
    description:
      'Explore Lenor Academy campuses in Makkaraparamba (Malappuram) and Madavana (Kochi), NSDC & MESC accreditations, industry faculty mentors, and campus directions.',
    h1: 'About Lenor Academy — Kerala’s Practical Creative Media Institute',
    intro:
      'Founded in Makkaraparamba, Malappuram with an Ernakulam branch at Madavana, Kochi. Government-recognized NSDC, MESC & Skill India certified training across 4 specialized campus spaces.',
    highlights: [
      'Malappuram Main Campus: CP Building, Makkaraparamba, Malappuram, Kerala 676507',
      'Kochi Campus: Madavana, Ernakulam (Kochi), Kerala',
      'Accredited by NSDC, MESC, Skill India Mission & ISO 9001:2015',
    ],
  },
  {
    route: '/facilities',
    title: 'Campus Facilities, Cameras, Lenses & Studio Gear | Lenor Academy',
    description:
      'Train on 70+ mirrorless cameras, Nikkor Z & Sony E-Mount lenses, 180+ editing workstations, Godox studio lighting, and product lab rigs with zero equipment deposit.',
    h1: 'Campus Facilities, Camera Fleet, Optics & Production Studios',
    intro:
      'Students train hands-on with Sony, Nikon, and Canon mirrorless cameras, prime & zoom optics, Godox strobes, tabletop product labs, and 180+ dedicated editing workstations.',
    highlights: [
      '73+ Camera Bodies (Sony A7 III, A7 IV, A7S III, A7R V, Nikon Z R, Z5 II, Z6 III, Canon)',
      '78+ Prime & Zoom Lenses (Nikkor Z & Sony E-Mount)',
      '180+ Individual DaVinci Resolve, Premiere Pro & After Effects Workstations',
    ],
  },
  {
    route: '/placement',
    title: 'Student Placements & Career Outcomes | Lenor Academy Kerala',
    description:
      '100% placement assurance on flagship programmes. Discover placed Lenor Academy alumni working as photographers, cinematographers, editors, and designers across India & UAE.',
    h1: 'Placement & Career Outcomes — Lenor Academy Graduates',
    intro:
      '100% placement guarantee for the 1-Year Media Master Programme and dedicated placement assistance across India and the Gulf.',
    highlights: [
      'Graduates placed in Kerala, Bengaluru, Mumbai, Dubai, Abu Dhabi & Qatar',
      'Roles: Commercial Photographer, Cinematographer, Video Editor, Colorist & Graphic Designer',
      'Dedicated portfolio reviews, interview preparation & studio launch mentoring',
    ],
  },
  {
    route: '/events',
    title: 'Workshops, Film Camps & Campus Events | Lenor Academy',
    description:
      'Join photography masterclasses, cinematography bootcamps, open studio days, and campus festivals at Lenor Academy in Malappuram and Kochi.',
    h1: 'Workshops, Camps & Campus Life Events',
    intro:
      'Hands-on lighting masterclasses, outdoor cinematography camps, industry guest talks, Onam celebrations, and graduation exhibitions.',
    highlights: [
      'Practical Lighting & Portrait Photography Workshops',
      'Outdoor Gimbal, Drone & Filmmaking Sprints',
      'Open Studio Portfolio Reviews in Makkaraparamba & Kochi',
    ],
  },
  {
    route: '/blog',
    title: 'Studio Notes & Creative Media Guides (Blog) | Lenor Academy',
    description:
      'Read practical guides on lighting, camera settings, DaVinci Resolve grading, career paths, and portfolio building from Lenor Academy faculty.',
    h1: 'Studio Notes — Creative Media Guides & Career Insights',
    intro:
      'Technical breakdowns, gear comparisons, editing workflows, and career advice written by Lenor Academy faculty.',
    highlights: [
      'Photography Lighting & Composition Guides',
      'Cinematography, Color Grading & Post-Production Workflows',
      'Building a High-Paying Creative Portfolio in Kerala & UAE',
    ],
  },
  {
    route: '/campaigns',
    title: 'Admissions 2027 & Special Outreach Campaigns | Lenor Academy',
    description:
      'Apply for 2027 admissions, personality building camps, and open studio days at Lenor Academy Kerala.',
    h1: 'Admissions 2027 & Special Outreach Campaigns',
    intro:
      'Explore upcoming 2027 batch admissions, free orientation camps, personality building sessions, and open studio days.',
    highlights: [
      '2027 Batch Admissions Now Open (Malappuram & Kochi)',
      'Learn What You Love — Free 1-Day Creative Media Orientation',
      'Bajaj Finance Easy EMI & Hostel Assistance Available',
    ],
  },
  {
    route: '/success-stories',
    title: 'Student Success Stories & Video Testimonials | Lenor Academy',
    description:
      'Hear directly from Lenor Academy graduates about their hands-on training, studio shoots, and creative media careers.',
    h1: 'Student Success Stories & Graduate Journeys',
    intro:
      'Watch real graduate video testimonials and read how Lenor Academy students transitioned from beginners to full-time photographers, filmmakers, and editors.',
    highlights: [
      'Real Student Video Testimonials & Reels',
      'Verified Alumni Career Transitions Across India & Gulf',
      'Mentorship from Industry Heads in Photography, Filmmaking & Design',
    ],
  },
  {
    route: '/careers',
    title: 'Faculty & Staff Careers | Join Lenor Academy Team',
    description:
      'Apply for photography, videography, editing, and graphic design faculty or staff openings at Lenor Academy. Email career@lenoracademy.com or call +91 88485 64021.',
    h1: 'Careers at Lenor Academy — Faculty & Studio Staff Openings',
    intro:
      'Join our teaching faculty and studio production team in Makkaraparamba (Malappuram) and Kochi. Send your portfolio to career@lenoracademy.com or call +91 88485 64021.',
    highlights: [
      'Faculty Openings: Photography, Cinematography, Video Editing, Graphic & Motion Design',
      'Direct Hiring Contact: career@lenoracademy.com · +91 88485 64021',
    ],
  },
];

const escapeHtml = (str) =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const navLinksHtml = routes
  .map((r) => `<a href="${r.route}" style="color:#fff;margin-right:16px;">${escapeHtml(r.h1.split('—')[0].trim())}</a>`)
  .join('');

for (const page of routes) {
  const canonicalUrl = `${ORIGIN}${page.route === '/' ? '/' : page.route}`;
  let html = template;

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

  // Inject pre-rendered semantic HTML inside #root for crawlers & instant initial HTML visibility
  // React 18 createRoot() cleanly replaces #root children when JS hydrates.
  const prerenderBody = `
    <div id="root"><main style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;">
      <nav aria-label="Primary">${navLinksHtml}</nav>
      <h1>${escapeHtml(page.h1)}</h1>
      <p>${escapeHtml(page.intro)}</p>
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
