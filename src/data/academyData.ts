export interface ProgramModule {
  name: string;
  items: string[];
}

export interface Program {
  id: string;
  name: string;
  duration: string;
  badge: string;
  modulesCount: string;
  description: string;
  featured: boolean;
  price: string;
  installments: string;
  modules: string[];
  highlights: string[];
  category?: 'Flagship' | 'Diploma' | 'Fast-Track' | 'Crash Course';
  track?: 'flagship' | 'diploma' | 'short';
  certification?: string;
  eligibility?: string;
  batchSize?: string;
  softwareCount?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  sortOrder?: number;
}

export interface JourneyStop {
  stopNumber: string;
  tag: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  chips: string[];
  description: string;
}

export interface PlacedStudent {
  id: string;
  name: string;
  role: string;
  company: string;
  category: 'Photography' | 'Videography' | 'Editing' | 'Design';
  location: string;
  batch: string;
  careerStatus?: string;
  instagram: string;
  portfolioUrl?: string;
  portfolioType?: 'instagram' | 'behance' | 'portfolio' | 'drive' | 'email';
  drivePhotoId?: string;
  driveLogoId?: string;
  avatar?: string;
  quote?: string;
  cardImage: string;
  cardPreset: 'bursts' | 'stars' | 'shards' | 'cosmos' | 'rainbow' | 'swirl' | 'glitter' | 'gold';
}

export interface EventItem {
  id: string;
  brand?: string;
  title: string;
  category: 'Workshops' | 'Camps' | 'Ceremonies' | 'Open days';
  date: string;
  time: string;
  venue: string;
  description: string;
  image?: string;
  status: 'Upcoming' | 'Past';
  registrationOpen: boolean;
  buttonText?: string;
  spotsLeft?: number;
}

export interface PastEventGalleryItem {
  id: string;
  title: string;
  category: string;
  categoryLabel: string;
  image: string;
  caption: string;
  dateBadge: string;
  aspect?: 'landscape' | 'portrait' | 'wide';
}

export interface BlogPost {
  id: string;
  title: string;
  category: 'Photography' | 'Videography' | 'Editing' | 'Design' | 'Careers';
  readTime: string;
  date: string;
  summary: string;
  author: string;
  authorRole: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  content: string[];
}

export interface SuccessStory {
  id: string;
  studentName: string;
  category: 'Photography' | 'Videography' | 'Video Editing' | 'Design';
  course: string;
  batch: string;
  quote: string;
  joinedYear: string;
  learnedModule: string;
  currentRole: string;
  currentCompany: string;
  location: string;
  image: string;
  imageAlt: string;
  detailedStory?: string;
  instagram?: string;
  imagePosition?: string;
}

export interface StoryVideoItem {
  id: string;
  studentName: string;
  roleOrBatch?: string;
  description: string;
  instagramHandle: string;
  instagramUrl?: string;
  videoUrl: string;
  posterUrl?: string;
  sortOrder?: number;
}

export interface JobOpening {
  id: string;
  title: string;
  craft: string;
  type: string;
  location: string;
  description: string;
  requirements: string[];
}

export interface FacultyMentor {
  id: string;
  name: string;
  designation: string;
  experience: string;
  badge: string;
  specialisations: string[];
  specialisationText?: string;
  tools: string[];
  quote: string;
  image: string;
  imagePosition?: string;
}

// --------------------------------------------------------------------
// ACADEMY GENERAL INFO
// --------------------------------------------------------------------
export const ACADEMY_INFO = {
  name: "LENOR ACADEMY®",
  tagline: "Learn what you love®",
  subTagline: "Let passion drive your profession",
  eyebrow: "Lenor Academy® · Photography · Videography · Editing · Cinematography · Drone · Graphic Design",
  address: "CP Building, Makkaraparamba, Malappuram, Kerala",
  mainBranch: "Makkaraparamba, Malappuram (3 Campuses + Outdoor Hut)",
  kochiBranch: "Madavana, Ernakulam (Kochi)",
  branches: [
    {
      id: "makkaraparamba",
      name: "Makkaraparamba Main Branch",
      location: "Makkaraparamba, Malappuram, Kerala",
      address: "CP Building, Makkaraparamba, Malappuram, Kerala - 676507",
      campuses: [
        {
          name: "South Campus",
          role: "Main air-conditioned lecture classrooms, high-end post-production editing labs, and dedicated Product Lab."
        },
        {
          name: "North Campus",
          role: "Dedicated computer suites and specialized creative labs for Video Editing & Graphic Designing."
        },
        {
          name: "Studio Campus",
          role: "Commercial studio stage for product lighting & indoor photography, dedicated Film Review Screening Theatre for student projects, and Drone Simulator Lab."
        },
        {
          name: "Outdoor Property & Hut",
          role: "Nearby natural lush green outdoor setting for natural-light photography and creative outdoor cinematography."
        }
      ]
    },
    {
      id: "ernakulam",
      name: "Ernakulam Branch",
      location: "Madavana, Ernakulam (Kochi), Kerala",
      address: "Madavana Pallinada Stop, Madavana-Panangad PWD Road, Panangad, Kochi, Kerala 682506",
      role: "City branch connected directly to transit hubs with verified PG and hostel facilities."
    }
  ],
  phone: "+91 91883 74232",
  email: "lenorvisualmedia@gmail.com",
  admissionsEmail: "admissions@lenoracademy.com",
  careersEmail: "career@lenoracademy.com",
  careersPhone: "+91 88485 64021",
  brochurePath: "/Lenor_Academy_Brochure_2026.pdf",
  instagram: "https://www.instagram.com/lenor_academy/",
  youtube: "https://youtube.com/@lenoracademy",
  accreditations: [
    "National Skill Development Corporation (NSDC)",
    "Media & Entertainment Skills Council (MESC)",
    "Skill India Mission",
    "National Council for Vocational Education and Training (NCVET)",
    "HRDS under Skill India",
    "ISO 9001:2015 Qualified Media Academy"
  ],
  gearArsenal: {
    cinema: ["RED Epic Cinema Rig"],
    cameras: [
      "Sony A7 III (M3) (10)",
      "Sony A6400 (10)",
      "Sony ZV-E10 (10)",
      "Sony A7 IV (M4) (5)",
      "Sony A7R V (M5) (3)",
      "Sony A7S III (S3) (2)",
      "Nikon ZR (15)",
      "Nikon Z5 II (10)",
      "Nikon Z6 III (5)",
      "Canon EOS 70D (1)",
      "Canon EOS 1100D (1)",
      "Canon EOS 1300D (1)"
    ],
    lenses: [
      "Nikkor Z 50mm f/1.4 (15)",
      "Nikkor Z 85mm f/1.8 S (8)",
      "Nikkor Z 180-600mm f/5.6-6.3 VR (3)",
      "Nikkor Z 24mm f/1.8 S (2)",
      "Nikkor Z 35mm f/1.8 S (2)",
      "Nikkor Z 50mm f/1.8 S (2)",
      "Nikkor Z 35mm f/1.4 (1)",
      "Nikkor Z 85mm f/1.2 (1)",
      "Nikkor Z 70-200mm f/2.8 VR S (1)",
      "Nikkor Z 100-400mm f/4.5-5.6 VR S (1)",
      "Sony FE 50mm f/1.8 (10)",
      "35mm f/1.4 Fast Primes (8)",
      "85mm f/1.4 Pro Portrait Primes (8)",
      "85mm f/1.8 Portrait Primes (8)",
      "Sony E 16mm Wide Primes (5)",
      "24-70mm Standard Zoom (1)",
      "24mm Wide Prime (1)",
      "Sony E 18mm Wide (1)"
    ],
    portableLighting: [
      "Godox AD 200 PRO Pocket Flash (16)",
      "Godox LC 500 Light Sticks (5)",
      "Continuous Video Lights (4)",
      "Godox Studio Flash Units (4)",
      "Godox V1 Round-Head Flash (3)",
      "Godox AD 200 PRO II Strobe (2)",
      "Video Light LED Panel (1)"
    ],
    gimbals: [
      "DJI RS5",
      "DJI RS4",
      "DJI RS4 Mini",
      "DJI RS3",
      "Zhiyun Crane 2",
      "Hoverboard-Based Dynamic Balancing Systems"
    ],
    drones: [
      "DJI Mini 5 Pro",
      "DJI Neo 2",
      "Dedicated Drone Simulator Lab"
    ],
    studioLighting: [
      "Godox SK400 II Strobes (2)",
      "Godox DP 600 III Strobes (2)",
      "Digitek DCL 60w Continuous Light (1)",
      "Kodak V225 Continuous Lights (2)",
      "Godox DP 600 Wireless Studio Trigger (1)",
      "Godox BLP Gobo Optical Projector (1)",
      "Godox P 120 L Parabolic Softboxes (4)",
      "Jenie Beauty Box BX 35x150 Strip Softbox (1)",
      "Godox S120 W Softbox (1)",
      "Godox CB 85D Umbrella Softbox (1)",
      "Directional Conical Snoots & Multi-Disc Reflectors",
      "Manfrotto MT055 XPRO3 Pro Tripod (1)",
      "C-Stands with Boom Arms (2)",
      "Heavy Duty & Mini Duty Light Stands (7)",
      "Chroma Green, Muted Brown & Seamless Black Wall Backdrops",
      "Clear Reflection Table Acrylic Sheet"
    ],
    productLab: [
      "Digitek DTR-620 BH & DTR-520 BH Ballhead Tripods",
      "Digitek 30CM Softboxes (10)",
      "Macro Tabletop Snoot & Product Box Tent Booth",
      "Waterproof PVC Black & White Backdrops",
      "White, Black & Crimson Red Wall Backdrops",
      "Tabletop T-Stand & Black/White Hard Bounce Foam",
      "Heavy Backdrop Clamps & Studio Grip",
      "High-Speed Water Splash Aquarium Tank"
    ],
    editingRigs: "High-end editing workstations with 1 dedicated PC per student during editing sessions",
    batchRatio: "Max 28–30 students per batch · 1 Camera per 3–4 students · 1 PC per student"
  },
  studentKit: {
    providedByAcademy: "All Cameras, Cinema Rigs, Gimbals, Drones, Lighting, Modifiers, and High-End Editing PCs are fully provided by the Academy at zero equipment fee.",
    studentBrings: [
      {
        item: "High-Speed SSD or External Hard Drive",
        desc: "To store, back up, and take home raw footage, project timelines, and portfolio exports."
      },
      {
        item: "Reusable Handling Gloves",
        desc: "To safeguard precision cinema cameras, lenses, and gimbals from hand sweat during prolonged production shoots."
      },
      {
        item: "Personal Wired Headset",
        desc: "For personal hygiene and precise audio monitoring / sound design during 2–3 hour editing lab sessions."
      }
    ]
  },
  travelConnectivity: {
    nearestStation: "Angadippuram Railway Station (10–15 km by bus directly to Makkaraparamba)",
    longDistanceHub: "Tirur Railway Station (Mainline railway hub with frequent trains across India + direct bus to Makkaraparamba)"
  },
  stayAndFood: {
    facilities: "10 Academy-managed stay facilities in Malappuram (~9 for boys, 1 dedicated ladies' hostel with resident warden within walking distance).",
    amenities: "Wi-Fi, 24/7 water, and fully equipped kitchens in every stay.",
    capacity: "Accommodating 200+ students from across India and abroad.",
    food: "Reasonable dining within walking distance: Kudumbashree hotels from ₹40, local eateries serving authentic Kerala meals, biriyani, and mandi.",
    refundPolicy: "Flexible 1-week refund policy if shifting to an outside private room.",
    ernakulamStay: "Academy provides verified PG & hostel contacts within Ernakulam town."
  },
  financing: {
    provider: "Bajaj Finance Easy EMI Facility Available",
    details: "Zero-stress monthly installments arranged through Bajaj Finance representatives."
  },
  stats: {
    studentsPlaced: "500+",
    studentsTrained: "3,000+",
    activeStudents: "525+",
    facultyCount: "50+",
    computersCount: "180+",
    mirrorlessCamerasCount: "73",
    lensesCount: "78",
    establishedYear: "2018",
    keralaRankTitle: "Kerala’s Only Institute with 525+ Active Photography Students",
    hiringPartners: "45+",
    placementRate: "100%",
    practicalRatio: "80%",
    dailyEnquiries: "5–6 daily hiring calls in Alumni Network"
  },
  vision: "To become a leading institution in visual media education by empowering aspiring creators with professional knowledge, creative skills, modern technology and industry experience.",
  mission: "To transform creative passion into professional careers through quality education, practical training and modern infrastructure.",
  founders: [
    {
      name: "Faisal Babu K.",
      role: "Founder, Managing Director & CEO",
      badge: "Indian Army Veteran & Entrepreneur",
      bio: "An Indian Army veteran and entrepreneur, Faisal Babu K. is the driving force behind Lenor Academy's strategic vision and institutional development. With a strong commitment to excellence in creative media education, he oversees the academy's operations, academic development, and long-term expansion.",
      focus: "His leadership is focused on bridging the gap between education and industry through practical, career-oriented training, while building Lenor Academy into a recognized institution for creative media education across India."
    },
    {
      name: "Farshan K.",
      role: "Co-Founder & Director – Marketing & Growth",
      badge: "BMMC Graduate · Digital Content Creator",
      bio: "Farshan K. holds a Bachelor's degree in Multimedia Communication (BMMC) and brings a strong creative background in digital media, content production, and brand development.",
      experience: "As a digital content creator associated with Lenor Weddings and Lenor Entertainment, he has gained valuable experience in digital storytelling, audience engagement, and creative media production.",
      focus: "At Lenor Academy, he spearheads marketing, brand development, student outreach, and growth initiatives. His combination of creative expertise and business insight contributes to strengthening the academy's presence and connecting aspiring media professionals with industry-focused education."
    }
  ],
  officialCourses: [
    { id: "mmp", name: "MMP – Media Master Programme", duration: "12 Months", fee: "₹ 1,49,825/-" },
    { id: "vmp", name: "VMP – Visual Media Production", duration: "6 Months", fee: "₹ 68,825/-" },
    { id: "mdep", name: "Media Design and Editing Professional", duration: "6 Months", fee: "₹ 64,000" },
    { id: "egdc", name: "Editing Course / Graphic Designing Course", duration: "3 Months", fee: "₹ 34,000" },
    { id: "photo", name: "2-Month Course", duration: "2 Months", fee: "₹ 22,420" },
    { id: "video", name: "6-Day Videography Course", duration: "6 Days", fee: "₹ 8,600" },
    { id: "drone", name: "5-Day Drone Course", duration: "5 Days", fee: "₹ 5,990" }
  ]
};

// --------------------------------------------------------------------
// FACULTY MENTORS (CORE INSTRUCTORS)
// --------------------------------------------------------------------
export const FACULTY_MENTORS: FacultyMentor[] = [
  {
    id: "jibin-m",
    name: "Jibin M",
    designation: "Vice Principal",
    experience: "6 Years Experience",
    badge: "Vice Principal · 6 Yrs Exp",
    specialisationText: "Jibin M is the Vice Principal of Lenor Academy and a video editor with a focus on visual storytelling and post-production. His work brings together creative editing, narrative flow, and technical precision. In his academic leadership role, he supports faculty coordination, student development, and practical learning that connects classroom training with professional media production.",
    specialisations: [
      "Video Editing and Post-Production",
      "Visual Storytelling and Narrative Editing",
      "Colour Correction and Colour Grading",
      "Audio Editing and Sound Synchronisation",
      "Titles, Transitions, and Video Effects",
      "Video Formats, Export Settings, and Delivery",
      "Academic Leadership and Faculty Coordination",
      "Student Mentoring and Practical Assessment"
    ],
    tools: [
      "Adobe Premiere Pro",
      "DaVinci Resolve",
      "Adobe Photoshop"
    ],
    quote: "Bringing together creative editing, narrative flow, and technical precision to connect classroom learning with professional media production.",
    image: "/assets/mentors/jibin-m.jpg"
  },
  {
    id: "shahin-kr",
    name: "Shahin Kr",
    designation: "HOD - Photography, Videography & Cinematography",
    experience: "6 Years Experience",
    badge: "Head of Department · 6 Yrs Exp",
    specialisationText: "Leading photography and cinematography training with a focus on advanced exposure control, studio lighting architecture, and creative visual composition across commercial and film genres.",
    specialisations: [
      "Advanced Camera Operations & Techniques",
      "Professional Studio & Location Lighting",
      "Portrait, Fashion & Commercial Photography",
      "Commercial & Event Videography",
      "Creative Composition & Visual Storytelling",
      "Advanced Exposure Control & Camera Technologies",
      "Practical Photography & Cinematography Training"
    ],
    tools: [
      "Adobe Photoshop",
      "Adobe Lightroom",
      "Adobe Premiere Pro"
    ],
    quote: "I believe photography and cinematography are more than just operating a camera; they are about understanding light, perspective, and the art of visual storytelling. My teaching approach combines strong technical fundamentals with hands-on practical experience, encouraging students to explore their creativity and develop their own unique visual style. I strive to simplify complex concepts and bridge the gap between classroom learning and real-world industry practices. My goal is to inspire and guide aspiring photographers and filmmakers to build confidence, think creatively, and transform their vision into compelling visuals.",
    image: "/assets/mentors/shahin-kr.jpg"
  },
  {
    id: "abhinand-p-saji",
    name: "Abhinand P Saji",
    designation: "HOD - Editing & Design",
    experience: "3 Years Experience",
    badge: "Head of Department · 3 Yrs Exp",
    specialisationText: "Head of Editing & Design directing high-end post-production, advanced timeline workflows, commercial storytelling, and creative mentoring. Specialized in advanced video editing across modeling, commercial, and travel genres, advanced node-based color grading in DaVinci Resolve, dynamic masking, and optimized Adobe Premiere Pro pipelines.",
    specialisations: [
      "Advanced Video Editing (Modeling, Commercial, Travel)",
      "Masking & Colour Grading",
      "DaVinci Resolve Nodes & Graphs",
      "Premiere Pro Workflow Optimization",
      "Creative Mentoring",
      "Rhythm & Narrative Pacing"
    ],
    tools: [
      "Adobe Premiere Pro",
      "DaVinci Resolve",
      "Adobe Lightroom"
    ],
    quote: "For me, video editing is more than just arranging clips and adding transitions. It's about finding the right rhythm, shaping emotions, and turning raw footage into meaningful stories. Every frame has a purpose, and every cut is an opportunity to make a story more powerful. Editing is not just about what you show, it's about how you make people feel through what they see.",
    image: "/assets/mentors/abhinand-p-saji.jpg"
  },
  {
    id: "navas-p",
    name: "Navas P",
    designation: "Instructor – Photography",
    experience: "13 Years Experience",
    badge: "Senior Instructor · 13 Yrs Exp",
    specialisationText: "Veteran photography instructor and industry professional with over 13 years of practical experience across fashion, architectural, sports, studio, and commercial photography. Expert in advanced lighting architectures, studio strobe control, and multi-brand camera systems (Sony, Nikon, Canon), with a strong dedication to hands-on, practical-based student training.",
    specialisations: [
      "Fashion, Architectural & Sports Photography",
      "Advanced Camera Operations & Techniques",
      "Professional Studio & Location Lighting",
      "Portrait, Events & Commercial Shoots",
      "Creative Composition & Visual Storytelling",
      "Advanced Exposure Control & Technologies",
      "Practical Hands-On Field Training"
    ],
    tools: [
      "Adobe Photoshop",
      "Adobe Lightroom",
      "Adobe Premiere Pro",
      "Sony, Nikon & Canon Systems"
    ],
    quote: "As an instructor, I focus on practical-based learning—helping students develop deep technical expertise, creative vision, and professional photography confidence across studio and real-world environments.",
    image: "/assets/mentors/navas-p-v2.jpg"
  },
  {
    id: "rabeesh-mr",
    name: "Rabeesh MR",
    designation: "Photography Instructor",
    experience: "12 Years Experience",
    badge: "Senior Instructor · 12 Yrs Exp",
    specialisationText: "Veteran photography instructor with 12 years of industry mastery across professional studio lighting, commercial product shoots, fashion & modeling portfolio sessions, macro detail capture, character portraits, and wedding cinematography workflows.",
    specialisations: [
      "Studio Lighting & Flash Control",
      "Product Photography",
      "Fashion & Modeling Photography",
      "Portraits Photography",
      "Macro Photography",
      "Wedding Photography",
      "Creative Composition & Exposure"
    ],
    tools: [
      "Adobe Photoshop",
      "Adobe Lightroom"
    ],
    quote: "Photography is about mastering light and emotion to craft images that resonate with authenticity.",
    image: "/assets/mentors/rabeesh-mr.jpg"
  },
  {
    id: "nisham-muhammed",
    name: "Nisham Muhammed",
    designation: "Cinematography Lecturer",
    experience: "10 Years Experience",
    badge: "Cinematography Lecturer · 10 Yrs Exp",
    specialisationText: "Cinematographer and media professional with 15 years of industry experience in visual storytelling, cinematography, and media production. Specialised in camera operation, lighting techniques, visual composition, and creative filmmaking. Combining industry experience with academic knowledge to help students develop technical skills, creative vision, and a professional approach to filmmaking.",
    specialisations: [
      "Cinematography & Visual Language",
      "Camera Operations & Sensor Control",
      "Lighting Techniques & Visual Composition",
      "Creative Filmmaking & Storytelling",
      "Professional Camera Systems & Rigs",
      "Helicam & Drone Cinematography Tools",
      "Practical Filmmaking Training"
    ],
    tools: [
      "Adobe Premiere Pro",
      "Final Cut Pro (FCP)",
      "Professional Camera Systems",
      "Cinema Lighting & Grip",
      "Helicam & Drone Tools"
    ],
    quote: "Transforming stories into visuals and creativity into cinematic experiences.",
    image: "/assets/mentors/nisham-muhammed.jpg"
  },
  {
    id: "shiva-shankar",
    name: "Shiva Shankar",
    designation: "Instructor – Photography",
    experience: "10 Years Experience",
    badge: "Senior Instructor · 10 Yrs Exp",
    specialisationText: "Experienced photography instructor with 10 years of expertise across diverse photographic genres, specializing in wildlife tracking and field documentation in natural habitats. Broad creative mastery extending to street photography, astrophotography, portraiture, and landscape compositions, exploring light, natural patterns, and compelling visual narrative.",
    specialisations: [
      "Wildlife Photography & Habitat Tracking",
      "Street Photography & Visual Culture",
      "Astrophotography & Night Sky Capture",
      "Portrait & Studio Photography",
      "Landscape Photography & Natural Patterns",
      "Multi-Brand Camera Systems Expertise",
      "Visual Composition & Storytelling"
    ],
    tools: [
      "Adobe Lightroom",
      "Adobe Photoshop"
    ],
    quote: "I love seeing the world a little better than I did the previous day. I believe the same applies to photography. It is a journey of constant observation, experimentation and learning. My goal is to become a better photographer every day, not by chasing better equipment, but through relentless practice, curiosity and a willingness to see things differently.",
    image: "/assets/mentors/shiva-shankar.jpg"
  },
  {
    id: "muhammed-binshad",
    name: "Muhammed Binshad",
    designation: "Instructor – Photography, Videography & Cinematography",
    experience: "7 Years Experience",
    badge: "Senior Instructor · 7 Yrs Exp",
    specialisationText: "Accomplished visual instructor with 7 years of on-set and studio experience in commercial cinematography, advanced lighting design, and creative visual storytelling. Dedicated to bridging the gap between classroom theory and real-world production hustle, empowering students with the practical confidence to command light, frame emotion, and author compelling visuals.",
    specialisations: [
      "Photography & Cinematography",
      "Advanced Camera Operations & Techniques",
      "Professional Studio & Location Lighting",
      "Portrait, Fashion & Commercial Photography",
      "Commercial & Event Videography",
      "Creative Composition & Visual Storytelling",
      "Practical On-Set & Studio Training"
    ],
    tools: [
      "Adobe Premiere Pro",
      "Adobe Photoshop"
    ],
    quote: "A camera is merely a tool of translation; the true artistry lies in how you command light, frame emotion, and sculpt a perspective that makes the viewer feel alive. Teaching this craft isn't about rote button settings or mechanical perfection—it is about unlocking a student's inner eye, stripping away the intimidation of technical jargon, and grounding them in the raw, messy reality of real-world sets. When you bridge the gap between classroom theory and industry hustle, you don't just teach someone how to record a scene; you empower them to author a vision that demands to be seen.",
    image: "/assets/mentors/muhammed-binshad.jpg"
  },
  {
    id: "jidhin-raj-mk",
    name: "Jidhin raj M K",
    designation: "Instructor – Photography",
    experience: "7 Years Experience",
    badge: "Senior Instructor · 7 Yrs Exp",
    specialisationText: "Creative photographer and visual communicator with over 7 years of professional experience across commercial, corporate, advertising, and fashion productions. Expert in advanced camera operations, commercial studio and location lighting, high-end photo retouching, and practical cinematography training.",
    specialisations: [
      "Commercial Photography & Photo Retouching",
      "Advanced Camera Operations & Techniques",
      "Professional Studio & Location Lighting",
      "Portrait, Fashion & Commercial Photography",
      "Commercial & Event Videography",
      "Creative Composition & Visual Storytelling",
      "Advanced Exposure Control & Camera Tech",
      "Practical Photography & Cinematography Training"
    ],
    tools: [
      "Adobe Photoshop",
      "Adobe Lightroom",
      "Adobe Premiere Pro"
    ],
    quote: "I am a creative Photographer and Graphic Designer with over 6 years of experience in commercial, corporate, and advertising projects. Passionate about visual storytelling, I believe every image has the power to communicate ideas, evoke emotions, and create lasting impressions. With expertise in photography, advanced lighting, graphic design, digital illustration, and Adobe Creative Suite, I combine technical precision with creative vision to produce meaningful visual experiences. I enjoy exploring new creative approaches, transforming ideas into compelling visuals, and bringing concepts to life through the art of visual communication.",
    image: "/assets/mentors/jidhin-raj-mk.jpg"
  },
  {
    id: "pranav-pp",
    name: "Pranav PP",
    designation: "Photography Instructor",
    experience: "5 Years Experience",
    badge: "Instructor · 5 Yrs Exp",
    specialisationText: "I believe photography is more than just capturing images; it is about observing the world, understanding light, and telling meaningful stories through visuals. As a Photography Instructor, my teaching approach focuses on building strong technical foundations while encouraging students to explore their creativity and develop their own unique photographic style. With a passion for wildlife and nature photography, I bring real-world experiences into the classroom, helping students understand photography beyond textbooks. I strive to make learning simple, engaging, and practical, bridging the gap between technical knowledge and creative expression. My goal is to inspire aspiring photographers to see the world differently, think creatively, and transform their vision into compelling photographs.",
    specialisations: [
      "Photography & Cinematography",
      "Wildlife & Nature Photography",
      "Photography Fundamentals & Advanced Camera Operations",
      "Exposure Control & Camera Settings",
      "Creative Composition & Visual Storytelling",
      "Bird & Wildlife Photography Techniques",
      "Natural Light & Available Light Photography",
      "Practical Photography Training",
      "Photography Education & Creative Development"
    ],
    tools: [
      "Adobe Lightroom",
      "Adobe Premiere Pro",
      "Adobe Photoshop"
    ],
    quote: "I believe photography is more than just capturing images; it is about observing the world, understanding light, and telling meaningful stories through visuals.",
    image: "/assets/mentors/pranav-pp.jpg"
  },
  {
    id: "sarandas-m",
    name: "Sarandas M",
    designation: "Senior Editing Instructor",
    experience: "3 Years Experience",
    badge: "Senior Instructor · 3 Yrs Exp",
    specialisationText: "Specialized in high-impact video post-production across diverse genres, including emotive wedding films, dynamic automotive showcases, and rhythm-driven fast-cut edits. Proficient in Adobe Premiere Pro, After Effects, and DaVinci Resolve, combining precision color grading and sound design with hands-on camera operation. His editing-first foundation ensures every shot captured on-location is purposeful, cut-ready, and built for seamless narrative flow.",
    specialisations: [
      "Video Editing & Videography",
      "High-Impact Post-Production",
      "Emotive Wedding Films & Automotive Showcases",
      "Rhythm-Driven Fast-Cut Edits",
      "Precision Color Grading & Sound Design",
      "Hands-On Camera Operation & Cut-Ready Shoots",
      "Seamless Narrative Flow"
    ],
    tools: [
      "After Effects",
      "Premier Pro",
      "DaVinci Resolve",
      "Photoshop",
      "Lightroom"
    ],
    quote: "Trust the story only you can tell",
    image: "/assets/mentors/sarandas-m-v2.jpg"
  },
  {
    id: "nahlas-e-k",
    name: "Nahlas E K",
    designation: "Senior Editing Instructor",
    experience: "3 Years Experience",
    badge: "Senior Instructor · 3 Yrs Exp",
    specialisationText: "Creative video editor and videographer with expertise in crafting engaging visual stories across multiple genres, including cinematic wedding films and dynamic automotive productions. Skilled in Adobe Premiere Pro and DaVinci Resolve, with a strong focus on professional color grading, sound design, and practical camera operation. Backed by a solid post-production foundation, approaching every on-location shoot with an editor’s perspective, ensuring each frame is thoughtfully captured, purposeful, and ready to contribute to a smooth and compelling storytelling experience.",
    specialisations: [
      "Creative Video Editing & Videography",
      "Cinematic Wedding Films",
      "Dynamic Automotive Productions",
      "Professional Color Grading & Sound Design",
      "Practical Camera Operation",
      "Editor's Perspective On-Location Shoots",
      "Smooth & Compelling Visual Storytelling"
    ],
    tools: [
      "Premiere Pro",
      "DaVinci Resolve",
      "Photoshop",
      "Lightroom"
    ],
    quote: "Turning creativity into visuals and knowledge into skills",
    image: "/assets/mentors/nahlas-ek.jpg"
  },
  {
    id: "sunil-kumar-c",
    name: "Sunil Kumar C",
    designation: "Senior Editing Instructor",
    experience: "2 Years Experience",
    badge: "Senior Instructor · 2 Yrs Exp",
    specialisationText: "Specialized in high-impact video post-production across diverse genres, including emotive wedding films, dynamic photo editing showcases, and rhythm-driven slow-cut edits. Proficient in Adobe Premiere Pro and DaVinci Resolve, with expertise in precision color grading, sound design, and hands-on camera operation. His editing-first foundation ensures every shot captured on-location is purposeful, cut-ready, and built for seamless narrative flow.",
    specialisations: [
      "Video Editing & Videography",
      "Photography & Visual Retouching",
      "High-Impact Post-Production",
      "Emotive Wedding Films",
      "Dynamic Photo Editing Showcases",
      "Rhythm-Driven Slow-Cut Edits",
      "Precision Color Grading & Sound Design",
      "Hands-On Camera Operation",
      "Cut-Ready Narrative Flow"
    ],
    tools: [
      "Premiere Pro",
      "DaVinci Resolve",
      "Photoshop",
      "Lightroom"
    ],
    quote: "Trust the story only you can tell",
    image: "/assets/mentors/sunil-kumar-c.jpg"
  },
  {
    id: "muhsina",
    name: "Muhsina",
    designation: "Video Editing Instructor",
    experience: "1 Year Experience",
    badge: "Editing Instructor · 1 Yr Exp",
    specialisationText: "Creative video editing instructor skilled in visual storytelling, video editing, photo editing, and post-production. Proficient in Adobe Premiere Pro, DaVinci Resolve, Photoshop, and Lightroom. Passionate about sharing knowledge, inspiring creativity, and helping students develop practical editing skills.",
    specialisations: [
      "Visual Storytelling",
      "Creative Video Editing",
      "Photo Editing & Retouching",
      "Post-Production Workflows",
      "Practical Editing Skills Training",
      "Student Mentoring & Creative Development"
    ],
    tools: [
      "Adobe Premiere Pro",
      "DaVinci Resolve",
      "Adobe Photoshop",
      "Adobe Lightroom"
    ],
    quote: "Turning imagination into visuals and creativity into skills.",
    image: "/assets/mentors/muhsina.jpg"
  },
  {
    id: "adhil",
    name: "Adhil",
    designation: "Video Editing Instructor",
    experience: "1 Year Experience",
    badge: "Editing Instructor · 1 Yr Exp",
    specialisationText: "Creative video editing instructor skilled in visual storytelling, video editing, photo editing, and post-production. Proficient in Adobe Premiere Pro, DaVinci Resolve, After Effects, Photoshop, and Lightroom. Passionate about sharing knowledge, inspiring creativity, and helping students develop practical editing skills.",
    specialisations: [
      "Visual Storytelling",
      "Creative Video Editing",
      "Photo Editing & Retouching",
      "Motion Graphics & After Effects",
      "Post-Production Workflows",
      "Practical Editing Skills Training",
      "Student Mentoring & Creative Development"
    ],
    tools: [
      "Adobe Premiere Pro",
      "DaVinci Resolve",
      "Adobe Photoshop",
      "Adobe Lightroom",
      "Adobe After Effects"
    ],
    quote: "From imagination to inspiration.",
    image: "/assets/mentors/adhil.jpg",
    imagePosition: "center 35%"
  },
  {
    id: "shahan-backer-ck",
    name: "Shahan Backer CK",
    designation: "Soft Skill Faculty",
    experience: "3 Years Experience",
    badge: "Soft Skill Faculty · 3 Yrs Exp",
    specialisationText: "Shahan Backer CK is a dedicated soft skill faculty at Lenor Academy, specializing in Communication Skills, Public Speaking, Personality Development, and Personal Branding. He focuses on empowering students and young creative professionals to become confident, capable, and professionally presentable individuals in high-stakes client and industry environments.",
    specialisations: [
      "Verbal & Non-Verbal Communication",
      "Public Speaking & Presentation Skills",
      "Personal Branding & Identity",
      "Personality Development & Self-Awareness",
      "Leadership & Team Building",
      "Interview & Career Readiness",
      "Professional Workplace Etiquette"
    ],
    tools: [
      "LinkedIn",
      "Meta Business Suite",
      "Behance",
      "Meta Ads Manager",
      "Gamma AI",
      "Meta AI"
    ],
    quote: "Specialising in communication, public speaking, and personal branding to help young creators become confident, capable and professionally presentable individuals.",
    image: "/assets/mentors/shahan-backer-ck.jpg"
  }
];

// --------------------------------------------------------------------
// 10 STOPS JOURNEY
// --------------------------------------------------------------------
export const JOURNEY_STOPS: JourneyStop[] = [
  {
    stopNumber: "01",
    tag: "Stop 01 · Both programmes",
    title: "Photography",
    subtitle: "Pick up the camera.",
    image: "/assets/journey/journey-camera-fundamentals.webp",
    imageAlt: "Photographer raising a camera",
    chips: [
      "Lighting in Photography",
      "Camera Settings & Composition",
      "Indoor Product",
      "Landscape",
      "Modeling",
      "Automotive",
      "Aerial (Drone)",
      "Street",
      "Candid",
      "Wildlife",
      "Travel",
      "Documentary",
      "Food Photography",
      "Photography Business"
    ],
    description: "Master optics, sensory control, natural and studio strobes, composition rules, and the exact business acumen required to book private and commercial clients."
  },
  {
    stopNumber: "02",
    tag: "Stop 02 · Both programmes",
    title: "Cinematography",
    subtitle: "Master visual storytelling.",
    image: "/assets/journey/journey-cinematography.webp",
    imageAlt: "Cinematographer directing camera and lighting rig on film set",
    chips: [
      "RED Epic Cinema Workflows",
      "Anamorphic & Prime Lenses",
      "Three-Point Dramatic Lighting",
      "Scene Blocking & Staging",
      "Director of Photography (DOP) Craft",
      "Depth of Field & Focus Pulling",
      "Visual Narrative & Shot Framing",
      "Log Profiles & Dynamic Range",
      "Aspect Ratios & Lens Flares",
      "Short Film Cinematography"
    ],
    description: "Bridge the craft between still optics and motion cinema. Master cinema camera sensor mechanics, prime lenses, three-point dramatic lighting setups, scene blocking, and visual storytelling."
  },
  {
    stopNumber: "03",
    tag: "Stop 03 · Both programmes",
    title: "Videography",
    subtitle: "Learn to move.",
    image: "/assets/journey/journey-studio-lighting.webp",
    imageAlt: "Two people shooting with a gimbal",
    chips: [
      "Gimbal Balancing",
      "Gimbal Movements",
      "Aerial Videography (Drone)",
      "Shortfilm Making",
      "Portrait & Commercial",
      "Automotive Shoots",
      "Candid Lighting",
      "Hoverboard Camera Movement",
      "Multi-Camera Production",
      "Action Tracking"
    ],
    description: "Move from static frames to dynamic cinematic storytelling. Train with high-payload gimbals, follow-focus rigs, aerial quadcopters, and precision fluid heads."
  },
  {
    stopNumber: "04",
    tag: "Stop 04 · Both programmes",
    title: "Photo Editing",
    subtitle: "Find the look.",
    image: "/assets/journey/journey-editing-suite.webp",
    imageAlt: "Photo prints beside an editing workstation",
    chips: [
      "Grading & Retouching",
      "High-End Frequency Separation",
      "Portraits",
      "Landscapes",
      "Wedding Color Tones",
      "Modeling Lookbooks",
      "Adobe Photoshop",
      "Adobe Lightroom Classic"
    ],
    description: "Develop your signature color science and master editorial grade skin retouching, color grading, tone mapping, and batch workflow optimization."
  },
  {
    stopNumber: "05",
    tag: "Stop 05 · Both programmes",
    title: "Video Editing",
    subtitle: "Cut the story.",
    image: "/assets/journey/journey-motion-graphics.webp",
    imageAlt: "Editor at a colour grading desk",
    chips: [
      "Reels & Vertical Narrative",
      "Teaser & Trailer Pacing",
      "Wedding Highlights",
      "Musical Albums",
      "Content Creation",
      "Short Films",
      "Adobe Premiere Pro",
      "DaVinci Resolve Studio",
      "After Effects FX",
      "AI Integrated Workflows"
    ],
    description: "Master the timeline, rhythm, sound design, multi-cam assembly, color grading nodes in DaVinci Resolve, and modern AI assistive tools."
  },
  {
    stopNumber: "06",
    tag: "Stop 06 · Media Master only",
    title: "Graphic Design & Motion",
    subtitle: "Build the brand.",
    image: "/assets/journey/journey-cinematography-set.webp",
    imageAlt: "Designer with colour swatches and tablet",
    chips: [
      "Photoshop Techniques",
      "Creative Photo Compositing",
      "Illustrator & Identity Systems",
      "Vector Illustration",
      "InDesign Typography & Layouts",
      "After Effects Motion Graphics",
      "Kinetic Typography",
      "AI Generative Integration"
    ],
    description: "Translate visual ideas into commercial brand campaigns, title sequences, posters, dynamic kinetic graphics, and cohesive marketing collaterals."
  },
  {
    stopNumber: "07",
    tag: "Stop 07 · Media Master only",
    title: "Soft Skills",
    subtitle: "Become the professional.",
    image: "/assets/journey/journey-portfolio-presentation.webp",
    imageAlt: "Three professionals in conversation",
    chips: [
      "Communication with High-End Clients",
      "Creative Leadership",
      "Critical Thinking & Direction",
      "Time & Production Management",
      "Personal Branding & Social Media",
      "Portfolio Curation & Resume",
      "Interview & Pitching Skills",
      "Body Language & Set Grooming",
      "Personality Building Camp"
    ],
    description: "The differentiator between a technician and a sought-after visual director. Gain poise, presentation skills, contract negotiation abilities, and teamwork etiquette."
  }
];

// --------------------------------------------------------------------
// ACADEMY PROGRAMMES
// --------------------------------------------------------------------
export const PROGRAMMES: Program[] = [
  {
    id: "media-master",
    name: "Media Master Programme (MMP)",
    duration: "1 Year",
    badge: "Flagship Comprehensive · 100% Placement Assurance",
    modulesCount: "8+ Softwares · 7 Core Modules",
    description: "Our signature professional diploma designed to build complete media directors capable of shooting cinema, cutting commercials, designing brands, and leading productions.",
    featured: true,
    price: "₹ 1,49,825/-",
    installments: "Flexible installment options & Bajaj Finance EMI assistance available",
    category: "Flagship",
    track: "flagship",
    certification: "MESC under NSDC + Lenor Academy Certificate + Internship & Experience Certificate",
    eligibility: "Plus Two (for 100% Placement Assurance within 6 months) / 10th Pass (with Placement Assistance)",
    batchSize: "Max 28–30 students · 1 camera per 3–4 students · 1 PC per student",
    softwareCount: "8+ Softwares: Premiere Pro, DaVinci Resolve, After Effects, Photoshop, Lightroom, Illustrator, InDesign, Canva",
    modules: [
      "Module 01: Advanced Photography (Lighting, Studio, Product, Portrait, Candid, Automotive, Street, Wildlife, Food)",
      "Module 02: Cinematography & Film Direction (RED Epic cinema handling, Anamorphic & Prime lenses, Dramatic lighting, Scene blocking)",
      "Module 03: Cinematic Videography (Gimbals, Hoverboard balancing, Drone piloting, Multi-camera live production)",
      "Module 04: Photo Editing & Color Science (Photoshop Camera Raw, High Pass, Masking, Lightroom batch grading)",
      "Module 05: Video Post-Production (Premiere Pro, DaVinci Resolve log color grading, After Effects motion graphics)",
      "Module 06: Graphic Design & Brand Identity (Illustrator, InDesign, Canva, Vector illustration, Social media systems)",
      "Module 07: Soft Skills, Personality Camp & AI (4-5 Day Off-Grid camp, Client pitching, AI generative workflows)"
    ],
    highlights: [
      "100% Placement Assurance within 6 months (for Plus Two graduates)",
      "Hands-on cinema camera training on RED Epic & Sony cinema setups",
      "4–5 Day Off-Grid Personality Camp (stay together away from phones & social media)",
      "8+ Industry-standard software applications mastered from basic to advanced",
      "Dedicated Drone Simulator Lab + Live outdoor flight training with DJI Mini 5 Pro & Neo 2",
      "Hoverboard-based gimbal balancing & dynamic tracking shots",
      "AI-integrated workflows: Auto transcription, text-based edit, scene gen & Generative Fill",
      "Curated commercial LUTs, presets, and asset packs provided for lifetime use"
    ]
  },
  {
    id: "visual-media-production",
    name: "Visual Media Production (VMP)",
    duration: "6 Months",
    badge: "Intensive Camera & Post Accelerator",
    modulesCount: "5 Core Modules + Short Film Project",
    description: "An intensive sprint for creators who want to master camera craft, gimbal movements, drone piloting, and post-production. Ideal for aspiring wedding and commercial cinematographers.",
    featured: false,
    price: "₹ 68,825/-",
    installments: "Convenient installment plan & Bajaj Finance EMI available",
    category: "Flagship",
    track: "flagship",
    certification: "MESC under NSDC + Lenor Academy Certificate",
    eligibility: "10th Standard (SSLC)",
    batchSize: "Max 28–30 students · 1 camera per 3–4 students · 1 PC per student",
    softwareCount: "Premiere Pro, DaVinci Resolve, After Effects, Photoshop, Lightroom",
    modules: [
      "Module 01: Photography (Studio Lighting, Product, Automotive, Portrait, Candid, Landscape)",
      "Module 02: Videography (Gimbal balancing & movement, Automotive & Model shoots, Dynamic lighting)",
      "Module 03: Photo Editing (Photoshop retouching, Camera Raw, Lightroom color processing)",
      "Module 04: Video Editing (Premiere Pro timeline, DaVinci Resolve log color grading, After Effects essentials)",
      "Module 05: Drone & Business (Theory, Simulator Lab, Flight practice, Photography Business & Freelance)"
    ],
    highlights: [
      "80% hands-on practical training in live studio and outdoor environments",
      "Independent Short Film graduation project shot & edited independently",
      "Comprehensive Drone Training: Theory, Simulator Lab, and live flying practice",
      "DaVinci Resolve log footage color grading and Premiere Pro commercial timeline assembly",
      "Photography Business & Freelancing client acquisition strategies",
      "Placement Assistance with active referrals across our studio network",
      "Free pack of professional LUTs and presets included"
    ]
  },
  {
    id: "media-designing-editing",
    name: "Media Design and Editing Professional",
    duration: "6 Months",
    badge: "Post-Production & Graphic Design Master",
    modulesCount: "Combined Design & Video Suite",
    description: "A comprehensive dual-discipline programme teaching graphic design, photo retouching, and professional video editing together for creators who want total post-production mastery.",
    featured: false,
    price: "₹ 64,000",
    installments: "Installment options & Bajaj Finance EMI available",
    category: "Flagship",
    track: "flagship",
    certification: "MESC under NSDC + Lenor Academy Certificate",
    eligibility: "10th Standard (SSLC)",
    batchSize: "Max 28–30 students · 1 dedicated high-end PC per student",
    softwareCount: "Photoshop, Illustrator, InDesign, Canva, Premiere Pro, DaVinci Resolve, After Effects, Lightroom",
    modules: [
      "Module 01: Graphic Designing (Thumbnails, Vector graphics, Illustration, Branding & Visual identity)",
      "Module 02: Social Media & Ad Assets (Content creation, Reels graphics, Banners, Promotional videos)",
      "Module 03: Advanced Video Editing (Viral reels, Wedding highlights, Multicamera, Podcasts)",
      "Module 04: Color Grading & Motion (DaVinci Resolve log color nodes, After Effects motion graphics)",
      "Module 05: AI Integration (Generative Fill, Auto captions, Text-based editing, 3D mockups)"
    ],
    highlights: [
      "Graphic Design + Photo Editing + Video Editing combined in one course",
      "High-end editing workstations with 1 dedicated PC per student during edit classes",
      "Master Premiere Pro, DaVinci Resolve Studio, After Effects, Photoshop, Illustrator, InDesign & Canva",
      "Real-world projects: Multicam podcast editing, commercial reels, and branding systems",
      "AI-powered workflows: Generative fill, scene generation, and auto captions",
      "Placement Assistance & lifetime access to curated LUTs and design presets",
      "MESC under NSDC recognized certification"
    ]
  },
  {
    id: "diploma-graphic-designing",
    name: "Graphic Designing Course",
    duration: "3 Months",
    badge: "Visual Identity & Social Media Design",
    modulesCount: "4 Core Design Applications + AI",
    description: "Master modern brand design, social media visuals, high-converting thumbnails, and advertising campaigns with AI integration on high-end creative workstations.",
    featured: false,
    price: "₹ 34,000",
    installments: "Convenient installments & Bajaj Finance EMI available",
    category: "Diploma",
    track: "diploma",
    certification: "HRDS Certificate under Skill India + Lenor Academy Certificate",
    eligibility: "10th Standard (SSLC)",
    batchSize: "Dedicated high-end PC per student",
    softwareCount: "Adobe Photoshop, Adobe Illustrator, Adobe InDesign, Canva",
    modules: [
      "Module 01: Vector Graphics & Brand Identity (Illustrator logos, typography, visual hierarchy)",
      "Module 02: High-Converting Digital Media (YouTube thumbnails, social media reels graphics, ad banners)",
      "Module 03: Editorial & Publishing Design (InDesign magazine layouts, brochures, marketing collaterals)",
      "Module 04: AI Design Integration (Generative Fill, mood boards, brand story development, 3D mockups)"
    ],
    highlights: [
      "HRDS Certificate under Skill India + Lenor Academy Certificate",
      "Practical project-driven learning across Photoshop, Illustrator, InDesign & Canva",
      "Deep integration of AI generative tools for rapid concepting and 3D mockups",
      "Build a polished commercial portfolio ready for design agencies and freelance clients",
      "Conducted on high-end editing PCs with 1-on-1 mentor guidance",
      "Placement Assistance with active alumni network job leads"
    ]
  },
  {
    id: "professional-editing-course",
    name: "Editing Course",
    duration: "3 Months",
    badge: "Photo Retouching & Cinematic Video Post",
    modulesCount: "Complete Post-Production Suite",
    description: "From Camera Raw retouching and frequency separation to DaVinci Resolve log color grading, Premiere Pro pacing, and After Effects 3D tracking.",
    featured: false,
    price: "₹ 34,000",
    installments: "Flexible installments & Bajaj Finance EMI available",
    category: "Diploma",
    track: "diploma",
    certification: "HRDS Certificate under Skill India + Lenor Academy Certificate",
    eligibility: "10th Standard (SSLC)",
    batchSize: "Dedicated high-end PC per student",
    softwareCount: "Photoshop, Lightroom, Premiere Pro, DaVinci Resolve, After Effects",
    modules: [
      "Module 01: Photo Editing (Photoshop Camera Raw, High Pass, Frequency separation, Lightroom batch tones)",
      "Module 02: Premiere Pro Editing (Modelling reels, Automotive reels, Commercials, Wedding highlights)",
      "Module 03: DaVinci Resolve Color Science (Working with log footage, node trees, CST, creative LUTs)",
      "Module 04: After Effects FX (Speed ramping, trending mask animations, 3D camera & object tracking)",
      "Module 05: AI Editing Tools (Auto transcription, auto captions, text-based edit, object removal)"
    ],
    highlights: [
      "HRDS Certificate under Skill India + Lenor Academy Certificate",
      "Not just basic splicing: full professional color grading and 3D tracking motion graphics",
      "Hands-on training on dedicated high-end editing PCs",
      "AI-integrated editing tools (automatic captioning, object removal, text-based edit)",
      "Includes free professional LUTs, presets, and sound assets for personal and commercial work",
      "Placement Assistance with studio and post-house referrals"
    ]
  },
  {
    id: "photography-videography-course",
    name: "2-Month Course (Photography)",
    duration: "2 Months",
    badge: "Foundation & Intermediate Practical",
    modulesCount: "2 Practical Disciplines",
    description: "The ideal hands-on sprint for beginners, vacation learners, and creators exploring the field before purchasing cameras. 100% equipment provided by Lenor.",
    featured: false,
    price: "₹ 22,420",
    installments: "Convenient payment options available",
    category: "Fast-Track",
    track: "short",
    certification: "ISO-Qualified Lenor Academy Certificate",
    eligibility: "8th Standard Pass (No upper age limit)",
    batchSize: "Small batches · 1 camera per 3–4 students",
    softwareCount: "Camera handling, Lighting rigs & Gimbal calibration",
    modules: [
      "Module 01: Practical Photography (Camera settings, exposure triangle, studio & natural lighting, portraits, product, automotive)",
      "Module 02: Dynamic Videography (Gimbal mechanical balancing, 4-axis calibration, tracking movements, candid lighting)"
    ],
    highlights: [
      "ISO-Qualified Lenor Academy Certificate with industry credibility",
      "Zero equipment needed: Practise with Lenor's Sony M3/M4/M5, Nikon Z series, and DJI gimbals",
      "Build a starter portfolio with real model shoots and automotive sessions",
      "Explore both photography and videography to determine your ideal creative specialization",
      "Open to students from 8th standard upwards with no upper age limit",
      "Seamless foundation to upgrade into 6-month or 1-year programmes"
    ]
  },
  {
    id: "videography-crash-course",
    name: "6-Day Videography Course",
    duration: "6 Days",
    badge: "Exclusive 2–3 Students / Batch",
    modulesCount: "Hyper-Focused Camera & Gimbal Sprint",
    description: "Tailored for photographers who already understand exposure and want to master cinematic videography, gimbal balancing, dynamic movement, and audio recording in 6 days.",
    featured: false,
    price: "₹ 8,600",
    installments: "Direct course registration fee",
    category: "Crash Course",
    track: "short",
    certification: "Lenor Academy Certificate",
    eligibility: "Photographers and creators with basic camera knowledge",
    batchSize: "Strictly 2–3 students per batch for individual attention",
    softwareCount: "Camera settings, DJI RS gimbals & Audio rigs",
    modules: [
      "Day 1–2: Gimbal Mechanical Balancing, Motor Calibration & Parameter Settings",
      "Day 3–4: Camera Settings for Video (Frame rates, shutter rule, profiles) & Dynamic Lighting",
      "Day 5: Clean Audio Recording & Lavalier/Shotgun mic setups",
      "Day 6: Full-Day Practical Production Shoot with mentor feedback"
    ],
    highlights: [
      "Ultra-exclusive micro batch of only 2 to 3 students for maximum hands-on time",
      "Designed specifically for photographers looking to immediately offer video services",
      "Gimbal calibration, whip pans, parallax tracking, and forward push movements",
      "Schedule: Monday to Friday 2:30 PM – 5:30 PM + Saturday Full-Day shoot",
      "Gain real confidence conducting professional commercial and wedding video shoots"
    ]
  },
  {
    id: "drone-course",
    name: "5-Day Drone Course",
    duration: "5 Days",
    badge: "Theory · Simulator Lab · Live Flight",
    modulesCount: "3-Stage Flight Training",
    description: "A complete 5-day aerial program progressing from flight mechanics and safety regulations to dedicated simulator drills and live flight with DJI Mini 5 Pro & DJI Neo 2.",
    featured: false,
    price: "₹ 5,990",
    installments: "Direct course registration fee",
    category: "Crash Course",
    track: "short",
    certification: "Lenor Academy Certificate (DGCA licensing curriculum in progress)",
    eligibility: "Open to all aspiring drone pilots and visual creators",
    batchSize: "Small batch flight groups",
    softwareCount: "Drone Simulator Lab + DJI Mini 5 Pro & DJI Neo 2",
    modules: [
      "Stage 01: Drone Theory (Airspace safety, aerodynamics, DGCA regulations, weather calculations)",
      "Stage 02: Dedicated Drone Simulator Lab (Virtual flight maneuvers, obstacle handling, muscle memory)",
      "Stage 03: Live Outdoor Flying (DJI Mini 5 Pro & DJI Neo 2 hands-on flight practice)",
      "Stage 04: Aerial Cinematography (Parallax orbits, top-down reveals, cinematic gimbal tilts)"
    ],
    highlights: [
      "Dedicated Drone Simulator Lab to master controls before touching real aircraft",
      "Hands-on flying experience on modern DJI Mini 5 Pro and DJI Neo 2 drones",
      "Learn commercial aerial composition, reveal shots, and subject tracking",
      "Preparation for high-paying real estate, wedding, and commercial aerial jobs",
      "Licensing roadmap: DGCA license integration currently in progress over next 5–6 months"
    ]
  }
];

// --------------------------------------------------------------------
// PLACEMENTS & ALUMNI
// --------------------------------------------------------------------
export const PLACED_STUDENTS: PlacedStudent[] = [
  {
    id: "st-1",
    name: "Adeeb Rahman",
    role: "Commercial Photographer & Videographer",
    company: "Enternal._films_",
    category: "Photography",
    location: "Kerala, India",
    batch: "MMP 104",
    careerStatus: "Freelance Professional",
    instagram: "adeeb__pulikkal",
    portfolioUrl: "https://instagram.com/adeeb__pulikkal",
    portfolioType: "instagram",
    drivePhotoId: "1kwJegkBfjya1Numexrhm0jIHo3BbKt-S",
    driveLogoId: "1SnZowytlHVDmq8dgG93zFENb8_eg021J",
    cardImage: "/assets/careers/students/st-1.webp",
    cardPreset: "bursts"
  },
  {
    id: "st-2",
    name: "Muhammed Mishab MP",
    role: "Videographer Cum Editor",
    company: "Lead X Ads",
    category: "Videography",
    location: "Valanchery, Malappuram",
    batch: "VMP 606",
    careerStatus: "Working Professional",
    instagram: "portfolio.drive",
    portfolioUrl: "https://drive.google.com/drive/folders/1MR9e1Asu_ozgKezW9LpKZvUgddrszFOj",
    portfolioType: "drive",
    drivePhotoId: "1gejfaFPtCB-R9EMwqfGWlbUNH_QnBpUq",
    driveLogoId: "19-bHvVPicm5PYk40ufL2FWx-dZD8-Dq1",
    cardImage: "/assets/careers/students/st-2.webp",
    cardPreset: "stars"
  },
  {
    id: "st-3",
    name: "Mohammed Shanib M",
    role: "Architectural Media Specialist",
    company: "COVO Architecture",
    category: "Design",
    location: "Kerala, India",
    batch: "VMP 610",
    careerStatus: "Working Professional",
    instagram: "mohammedshanib359@gmail.com",
    portfolioUrl: "mailto:mohammedshanib359@gmail.com",
    portfolioType: "email",
    drivePhotoId: "1olE_w5I-PSj3892EhFOjHVsNj5ENWnQG",
    driveLogoId: "1HLmkg-1zja4zydYzmXr35_CeZWJuluUp",
    cardImage: "/assets/careers/students/st-3.webp",
    cardPreset: "shards"
  },
  {
    id: "st-4",
    name: "Muhammed Sha PM",
    role: "Photographer & Videographer",
    company: "Fotixo Wedding",
    category: "Photography",
    location: "Kerala, India",
    batch: "VMP 604",
    careerStatus: "Freelance Professional",
    instagram: "fotixo-wedding.framer.website",
    portfolioUrl: "https://fotixo-wedding.framer.website/",
    portfolioType: "portfolio",
    drivePhotoId: "1xH718Q-17Tm0Oz-bKyGe6h19wETHCKps",
    driveLogoId: "1jveI0wAHPYe_fok8Y8VSXaWXiN6uPD3Q",
    cardImage: "/assets/careers/students/st-4.webp",
    cardPreset: "cosmos"
  },
  {
    id: "st-5",
    name: "Farshad K",
    role: "Videographer cum editor",
    company: "Adrex",
    category: "Videography",
    location: "Kerala, India",
    batch: "MMP 102",
    careerStatus: "Working Professional",
    instagram: "portfolio.drive",
    portfolioUrl: "https://drive.google.com/drive/folders/1rkmXqNaEBBouS55lk5gsFBOS21T88V5c",
    portfolioType: "drive",
    drivePhotoId: "10Lm1JzPbRAvFBcRoaxRgv3EHrOb0FQOX",
    driveLogoId: "1-RXXi7usY7F4wXzl8O9uGaX2bVe1EwGM",
    cardImage: "/assets/careers/students/st-5.webp",
    cardPreset: "rainbow"
  },
  {
    id: "st-6",
    name: "Bibin Boss",
    role: "Photography Videography and editing Faculty",
    company: "CreatorX Academy",
    category: "Photography",
    location: "Kerala, India",
    batch: "MMP 102",
    careerStatus: "Working Professional",
    instagram: "bibinboss",
    portfolioUrl: "https://www.behance.net/bibinboss",
    portfolioType: "behance",
    drivePhotoId: "19M7oeP0WO6F39R5W7OZRkaK1Jy3nN2tU",
    driveLogoId: "1G1iZKzr8AyX4aP1cDGZINxkwTSYHCMA2",
    cardImage: "/assets/careers/students/st-6.webp",
    cardPreset: "swirl"
  },
  {
    id: "st-7",
    name: "Rahul TR",
    role: "Photographer & Videographer",
    company: "Whitelamp Weddings",
    category: "Photography",
    location: "Kerala, India",
    batch: "VMP 302",
    careerStatus: "Freelance Professional",
    instagram: "whitelamp_weddings_",
    portfolioUrl: "https://instagram.com/whitelamp_weddings_",
    portfolioType: "instagram",
    drivePhotoId: "1wEYPWJ96MQ9R7Pv3oddk6DrsQoBsc5xQ",
    driveLogoId: "15IaEJjVMJVRIRucF0_rtKZ0BACP3XuQv",
    cardImage: "/assets/careers/students/st-7.webp",
    cardPreset: "glitter"
  },
  {
    id: "st-8",
    name: "Lazin Ahammed",
    role: "HOD & Creative Director",
    company: "ADZ Institute",
    category: "Design",
    location: "Kerala, India",
    batch: "VMP 3 MONTH BATCH",
    careerStatus: "Own Studio / Agency",
    instagram: "_lazin_ahmmed_",
    portfolioUrl: "https://instagram.com/_lazin_ahmmed_",
    portfolioType: "instagram",
    drivePhotoId: "1aTpu4Jzgbpt2I-5yNHaflHow3NTBpxob",
    driveLogoId: "19GIq7Y4U38RxRueWlaEjni7GYk8xxiK1",
    cardImage: "/assets/careers/students/st-8.webp",
    cardPreset: "gold"
  },
  {
    id: "st-9",
    name: "Manjunath A J",
    role: "Senior Video Editor",
    company: "Kurkure Photography",
    category: "Editing",
    location: "Kerala, India",
    batch: "VMP 602",
    careerStatus: "Working Professional",
    instagram: "dilekhhzz",
    portfolioUrl: "https://instagram.com/dilekhhzz",
    portfolioType: "instagram",
    drivePhotoId: "1RXajM6IowgEkpVol-WpeePkmhdQP_m9Y",
    driveLogoId: "1S-IYr6DNjzs2hTwZS99A4gGfWlEW1M97",
    cardImage: "/assets/careers/students/st-9.webp",
    cardPreset: "bursts"
  },
  {
    id: "st-10",
    name: "Ibrahim Badusha NT",
    role: "Photographer, Videographer &Editor",
    company: "Galaxy Studio",
    category: "Photography",
    location: "Makkaraparamba, Malappuram",
    batch: "VMP 605",
    careerStatus: "Working Professional",
    instagram: "_ibrahim_badusha_nt_official_",
    portfolioUrl: "https://instagram.com/_ibrahim_badusha_nt_official_",
    portfolioType: "instagram",
    drivePhotoId: "1GpXw4fcOoig7DeyF5gHwUrom3tnygqwE",
    driveLogoId: "18ZT5TjGFhwunor7Q2Eu8XoNaIODpEdKF",
    cardImage: "/assets/careers/students/st-10.webp",
    cardPreset: "stars"
  },
  {
    id: "st-11",
    name: "Mohammed Nihal N",
    role: "Partner",
    company: "Eloura Frames",
    category: "Photography",
    location: "Kerala, India",
    batch: "VMP 603",
    careerStatus: "Own Studio / Agency",
    instagram: "eloura_frames",
    portfolioUrl: "https://instagram.com/eloura_frames",
    portfolioType: "instagram",
    drivePhotoId: "11EM8EDjX5-63R111wVhy_7jBlWShaRWP",
    driveLogoId: "1idmhxZqAP1CWQy8rB2vzZi91viArzmbk",
    cardImage: "/assets/careers/students/st-11.webp",
    cardPreset: "shards"
  },
  {
    id: "st-12",
    name: "Azad V A",
    role: "Partner",
    company: "Eloura Frames",
    category: "Videography",
    location: "Kerala, India",
    batch: "VMP 603",
    careerStatus: "Own Studio / Agency",
    instagram: "eloura_frames",
    portfolioUrl: "https://instagram.com/eloura_frames",
    portfolioType: "instagram",
    drivePhotoId: "1JDUrdyOHojXQ_zfxq9CIi_RmYTlRrBld",
    driveLogoId: "1Vwh-zzwl90EQysaaD-dDHyY0aRrnracj",
    cardImage: "/assets/careers/students/st-12.webp",
    cardPreset: "cosmos"
  },
  {
    id: "st-13",
    name: "Ansaf A",
    role: "Videographer & Designer",
    company: "Lightloom Productions",
    category: "Design",
    location: "Kerala, India",
    batch: "VMP 604",
    careerStatus: "Working Professional",
    instagram: "_.achhuuu_",
    portfolioUrl: "https://instagram.com/_.achhuuu_",
    portfolioType: "instagram",
    drivePhotoId: "1nLBN4hXORCGvXLGsHlkVACIrgC_tEkQ6",
    driveLogoId: "11FaSpIewnl60aY7ijyzkg8Bwi5cfj_Z6",
    cardImage: "/assets/careers/students/st-13.webp",
    cardPreset: "rainbow"
  },
  {
    id: "st-14",
    name: "Pravin V R",
    role: "Guest Photography north india south india and foreigners",
    company: "Aura Visuals",
    category: "Photography",
    location: "Kerala, India",
    batch: "VMP 606",
    careerStatus: "Own Studio / Agency",
    instagram: "aura_visuals.in",
    portfolioUrl: "https://instagram.com/aura_visuals.in",
    portfolioType: "instagram",
    drivePhotoId: "1v1l0PenlwSgXxeL8X007IW4VSHSTNv31",
    driveLogoId: "1gmbb146_y1PSrLs_BwzDF-aq08CbbNbA",
    cardImage: "/assets/careers/students/st-14.webp",
    cardPreset: "swirl"
  },
  {
    id: "st-15",
    name: "Arshad P",
    role: "Videographer cum Editor",
    company: "Skillage",
    category: "Videography",
    location: "Kerala, India",
    batch: "VMP 607",
    careerStatus: "Working Professional",
    instagram: "arsshad__",
    portfolioUrl: "https://instagram.com/arsshad__",
    portfolioType: "instagram",
    drivePhotoId: "1Mmi96jXPdzRqH0VWLN6U40BmLxXwfgBc",
    driveLogoId: "1gYFBz-rjIzok9OOOAb5lBAC9yBxYxzMH",
    cardImage: "/assets/careers/students/st-15.webp",
    cardPreset: "glitter"
  },
  {
    id: "st-16",
    name: "Muhammed Nihal PV",
    role: "Videographer cum editor",
    company: "Takees",
    category: "Videography",
    location: "Kerala, India",
    batch: "MMP 104",
    careerStatus: "Working Professional",
    instagram: "stories.of.niyaall",
    portfolioUrl: "https://instagram.com/stories.of.niyaall",
    portfolioType: "instagram",
    drivePhotoId: "1FpMV_DuE3miUUt0705PevaiZqV2QtDic",
    driveLogoId: "1D-lSX5sBaBwu4UFuAwYOYk0_Fvcnk2WH",
    cardImage: "/assets/careers/students/st-16.webp",
    cardPreset: "gold"
  },
  {
    id: "st-18",
    name: "Mohammed Uvais K",
    role: "Photographer,videographer And Editor",
    company: "ABATE Group Of Company's",
    category: "Videography",
    location: "Kerala, India",
    batch: "MMP 103",
    careerStatus: "Working Professional",
    instagram: "portfolio.drive",
    portfolioUrl: "drive.google.com/drive/folders/16gCepsTqF8qhPjRUVig2qdUcl9naY2Uu",
    portfolioType: "drive",
    drivePhotoId: "1GGHtcb1LyrdrlZDmuQY-FW8J4LcRDCqr",
    driveLogoId: "1uPfE0dBD3Hlzn_kK7tu2t-Ojxxdl4uzy",
    cardImage: "/assets/careers/students/st-18.webp",
    cardPreset: "stars"
  },
  {
    id: "st-19",
    name: "Adithyan.r",
    role: "Senior Video Editor",
    company: "Wed Fliq",
    category: "Editing",
    location: "Kerala, India",
    batch: "VMP 607",
    careerStatus: "Working Professional",
    instagram: "portfolio.drive",
    portfolioUrl: "https://drive.google.com/drive/folders/1QlWUtOgvpFkf4PR-MY-IYENwWNfUZHPZ",
    portfolioType: "drive",
    drivePhotoId: "1bMxHKYsTnlW8wmTxNCAHxygNDlHXfrSe",
    driveLogoId: "1a3RcBV5Q4XPsQNFrZI4bXj4wgSx5SFvE",
    cardImage: "/assets/careers/students/st-19.webp",
    cardPreset: "shards"
  },
  {
    id: "st-20",
    name: "Ayisha Dhilna",
    role: "Photographer",
    company: "Lumina Weddings",
    category: "Photography",
    location: "Kerala, India",
    batch: "MMP 101",
    careerStatus: "Freelance Professional",
    instagram: "ayisha.dhilna._",
    portfolioUrl: "https://instagram.com/ayisha.dhilna._",
    portfolioType: "instagram",
    drivePhotoId: "11LLBMqjEaRnUmrf-3lzppy24eh1G7IN5",
    driveLogoId: "112G4kJMJJPsm8Db3AdmfYCplyqEJAqQe",
    cardImage: "/assets/careers/students/st-20.webp",
    cardPreset: "cosmos"
  },
  {
    id: "st-21",
    name: "Anshid Aboobacker",
    role: "Videographer cum editor",
    company: "XANDY Learning",
    category: "Videography",
    location: "Kerala, India",
    batch: "VMP 606",
    careerStatus: "Working Professional",
    instagram: "Carantly",
    portfolioUrl: "https://instagram.com/Carantly",
    portfolioType: "instagram",
    drivePhotoId: "1ed7B4pSOr2f6k6yabSVA9nrLsBAtmEQn",
    driveLogoId: "1gSH3cYAShGa3pqx_FOMboFzwwQkQzWe6",
    cardImage: "/assets/careers/students/st-21.webp",
    cardPreset: "rainbow"
  },
  {
    id: "st-22",
    name: "Shajahan",
    role: "Videographer and editor",
    company: "Marza Group",
    category: "Videography",
    location: "Doha, Qatar",
    batch: "MMP 106",
    careerStatus: "Working Professional",
    instagram: "shaajhan._",
    portfolioUrl: "https://instagram.com/shaajhan._",
    portfolioType: "instagram",
    drivePhotoId: "1n2DbCoUjtBJpAYn9nYypEdZ71TwAtV8V",
    driveLogoId: "1eXnjuAjk1bK1ypj-djCIJcR_xtOw1Vy6",
    cardImage: "/assets/careers/students/st-22.webp",
    cardPreset: "swirl"
  },
  {
    id: "st-23",
    name: "Shibin Mohammed Sha",
    role: "Photography and Videography",
    company: "Pixel Life",
    category: "Photography",
    location: "Kerala, India",
    batch: "VMP 607",
    careerStatus: "Freelance Professional",
    instagram: "pixel_life.1",
    portfolioUrl: "https://instagram.com/pixel_life.1",
    portfolioType: "instagram",
    drivePhotoId: "11TBwRFf9_J9zi2CoHfRalQkuWYHw1SmU",
    driveLogoId: "1F0NSYc71ElKjP9jAY2iazVwmE-Y8XnLx",
    cardImage: "/assets/careers/students/st-23.webp",
    cardPreset: "glitter"
  },
  {
    id: "st-24",
    name: "Muhammed Safvan M",
    role: "Cinematographer & Videographer",
    company: "Independent Creator",
    category: "Videography",
    location: "Kerala, India",
    batch: "VMP 607",
    careerStatus: "Freelance Professional",
    instagram: "sa_fv_an.__",
    portfolioUrl: "https://instagram.com/sa_fv_an.__",
    portfolioType: "instagram",
    drivePhotoId: "1uzqbkcypSNyOZaDashd2oXiiYBW0oLbo",
    driveLogoId: "1BIHMbGFQbw8eNSAgqTaBDDKhCd66uDX2",
    cardImage: "/assets/careers/students/st-24.webp",
    cardPreset: "gold"
  },
  {
    id: "st-25",
    name: "Muhammad Sinan VN",
    role: "Videographer cum Editor",
    company: "Velora Production Agency",
    category: "Videography",
    location: "Kerala, India",
    batch: "VMP 608",
    careerStatus: "Own Studio / Agency",
    instagram: "portfolio.drive",
    portfolioUrl: "https://drive.google.com/drive/folders/1ykULtsJ6ql2BPnKioEt8o0ZG4PZ-GeqI",
    portfolioType: "drive",
    drivePhotoId: "1Aolod-kZXb-NyQpYh2NXhXlLkTkSv5cf",
    driveLogoId: "1z3xt_zZHUBS5YPjPqPNNchoBkhd2c7nc",
    cardImage: "/assets/careers/students/st-25.webp",
    cardPreset: "bursts"
  },
  {
    id: "st-26",
    name: "Adithya Krishna",
    role: "Videographer",
    company: "Kings Royal Army",
    category: "Videography",
    location: "Kerala, India",
    batch: "MMP 104",
    careerStatus: "Working Professional",
    instagram: "afterr.shots",
    portfolioUrl: "https://instagram.com/afterr.shots",
    portfolioType: "instagram",
    drivePhotoId: "1xNOq3oab_emdbvVwPtIbxZ0RBZe1TAoC",
    driveLogoId: "1_YBT6KYlRKCzVxEx62A3HDVTn-SZNUlW",
    cardImage: "/assets/careers/students/st-26.webp",
    cardPreset: "stars"
  },
  {
    id: "st-27",
    name: "Sahad PP",
    role: "Videographer & Video Editor",
    company: "Zahadh",
    category: "Editing",
    location: "Kerala, India",
    batch: "VMP 610",
    careerStatus: "Freelance Professional",
    instagram: "_zahadh",
    portfolioUrl: "https://instagram.com/_zahadh",
    portfolioType: "instagram",
    drivePhotoId: "1eEH6avR6PjcAngWHZ1pw96D85ymJEsc9",
    driveLogoId: "1xbOHy72R9dwUCyaIdsrisKEvmwWr7F2P",
    cardImage: "/assets/careers/students/st-27.webp",
    cardPreset: "shards"
  },
  {
    id: "st-28",
    name: "Mohammed Irshad",
    role: "Photographer videographer",
    company: "Heartfelt.bysr",
    category: "Photography",
    location: "Kerala, India",
    batch: "VMP 611",
    careerStatus: "Freelance Professional",
    instagram: "heartfelt.bysr",
    portfolioUrl: "https://instagram.com/heartfelt.bysr",
    portfolioType: "instagram",
    drivePhotoId: "1q51ISU5fN08vpSj1AHtQABFlM705Tl1Z",
    driveLogoId: "1a0wC6MYuSsWP-YwoLnMCoxbkqe7ph8RY",
    cardImage: "/assets/careers/students/st-28.webp",
    cardPreset: "cosmos"
  },
];

export const HIRING_PARTNERS = [
  "Lead X Ads",
  "COVO Architecture",
  "Fotixo Wedding",
  "Adrex Media",
  "CreatorX Academy",
  "Whitelamp Weddings",
  "ADZ Institute",
  "Kurkure Photography",
  "Galaxy Studio",
  "Eloura Frames",
  "Lightloom Productions",
  "Aura Visuals",
  "Skillage",
  "Takees Media",
  "Dotcase Creative",
  "Abate Group of Companies",
  "Wed Fliq",
  "Lumina Weddings",
  "Xandy Learning",
  "Marza Group (Qatar)",
  "Velora Production Agency",
  "Kings Royal Army",
  "Heartfelt Productions"
];

// --------------------------------------------------------------------
// EVENTS & WORKSHOPS
// --------------------------------------------------------------------
export const EVENTS_DATA: EventItem[] = [
  {
    id: "ev-sony-alpha",
    brand: "Sony Brand Workshop",
    title: "Sony Alpha Hands-On & Real-Time Tracking Masterclass",
    category: "Workshops",
    date: "December 3",
    time: "10:00 AM – 4:00 PM",
    venue: "Lenor Academy Studio Floor, Makkaraparamba",
    description: "Explore advanced AF tracking, low-light performance, and mirrorless workflow with Sony Alpha pro cameras.",
    image: "/assets/facilities/facility-studio-lighting-setup.jpg",
    status: "Upcoming",
    registrationOpen: true,
    buttonText: "NOTIFY ME",
    spotsLeft: 10
  },
  {
    id: "ev-fujifilm",
    brand: "Fujifilm Brand Workshop",
    title: "Fujifilm Color Science & Street Photography Day",
    category: "Workshops",
    date: "December 4",
    time: "10:00 AM – 4:00 PM",
    venue: "Lenor Academy Studio Floor, Makkaraparamba",
    description: "Experience iconic film simulation recipes, retro ergonomics, and direct in-camera color processing.",
    image: "/assets/blog/blog-davinci-color-science.webp",
    status: "Upcoming",
    registrationOpen: true,
    buttonText: "NOTIFY ME",
    spotsLeft: 12
  },
  {
    id: "ev-lumix-hybrid",
    brand: "Panasonic Lumix Brand Workshop",
    title: "Panasonic Lumix Hybrid Video & Anamorphic Masterclass",
    category: "Workshops",
    date: "January 5",
    time: "10:00 AM – 4:00 PM",
    venue: "Lenor Academy Studio Floor, Makkaraparamba",
    description: "Learn handheld filmmaking, IBIS utilization, Open Gate video shooting, and pro log grading workflows.",
    image: "/assets/blog/blog-wedding-cinematography.webp",
    status: "Upcoming",
    registrationOpen: true,
    buttonText: "NOTIFY ME",
    spotsLeft: 15
  },
  {
    id: "ev-canon-cinema",
    brand: "Canon Brand Workshop",
    title: "Canon Cinema & Portrait Color Science Workshop",
    category: "Workshops",
    date: "Coming Soon",
    time: "To be announced",
    venue: "Lenor Academy Studio Floor, Makkaraparamba",
    description: "Master natural skin tones, lighting setups, and cinema line capabilities with Canon system experts.",
    image: "/assets/facilities/facility-studio-commercial-shoot.jpg",
    status: "Upcoming",
    registrationOpen: true,
    buttonText: "COMING SOON",
    spotsLeft: 15
  },
  {
    id: "ev-convocation",
    title: "Annual Convocation & Graduation Gala",
    category: "Ceremonies",
    date: "December last week",
    time: "3:00 PM – 8:00 PM",
    venue: "Lenor Academy Studio Floor, Makkaraparamba",
    description: "Honoring our graduating Media Master and Visual Media Production batches with industry keynote speakers, student awards, and agency showcase.",
    image: "/assets/events/fashion-photography-masterclass.webp",
    status: "Upcoming",
    registrationOpen: false,
    buttonText: "NOTIFY ME"
  },
  {
    id: "ev-personality",
    title: "Personality Building & Client Pitch Camp",
    category: "Camps",
    date: "Coming Soon",
    time: "9:00 AM – 5:30 PM",
    venue: "Lenor Academy Auditorium, Makkaraparamba",
    description: "Two days of high-intensity communication, body language training, portfolio presentation simulations, and mock client negotiations.",
    image: "/assets/journey/journey-portfolio-presentation.webp",
    status: "Upcoming",
    registrationOpen: true,
    buttonText: "COMING SOON",
    spotsLeft: 12
  },
  {
    id: "ev-open-studio",
    title: "Open Studio Day & Creative Experience",
    category: "Open days",
    date: "Coming Soon",
    time: "11:00 AM – 5:00 PM",
    venue: "Lenor Academy Studio Floor, Makkaraparamba",
    description: "Meet faculty mentors, test drive mirrorless setups, explore the color grading suites, review student films, and receive immediate portfolio critique.",
    image: "/assets/campaigns/graduation-exhibition.webp",
    status: "Upcoming",
    registrationOpen: true,
    buttonText: "COMING SOON",
    spotsLeft: 25
  }
];

// --------------------------------------------------------------------
// PAST EVENTS & CAMPUS LIFE GALLERY (26 Authentic Photos)
// --------------------------------------------------------------------
export const PAST_EVENTS_GALLERY: PastEventGalleryItem[] = [
  // --- LENOR ONAM CELEBRATION (11 photos) ---
  {
    id: "past-onam-07",
    title: "Lenor Onam · Official Batch Portrait",
    category: "Onam Celebration",
    categoryLabel: "Onam Festival",
    image: "/assets/events/past/onam-batch-celebration-banner-07.webp",
    caption: "The complete student batch and faculty gathering under the official Lenor Onam celebration banner.",
    dateBadge: "Annual Celebration",
    aspect: "wide"
  },
  {
    id: "past-onam-08",
    title: "Grand Campus Gathering · Faculty & Students",
    category: "Onam Celebration",
    categoryLabel: "Onam Festival",
    image: "/assets/events/past/onam-community-gathering-08.webp",
    caption: "The entire Lenor community assembled in traditional Kerala attire celebrating unity and festive joy.",
    dateBadge: "Annual Celebration",
    aspect: "landscape"
  },
  {
    id: "past-onam-02",
    title: "Floral Athapookkalam · Traditional Mundu",
    category: "Onam Celebration",
    categoryLabel: "Onam Festival",
    image: "/assets/events/past/onam-pookkalam-mundu-boys-02.webp",
    caption: "Students posing proudly beside the vibrant multi-layered floral pookkalam designed in the academy courtyard.",
    dateBadge: "Campus Traditions",
    aspect: "portrait"
  },
  {
    id: "past-onam-03",
    title: "Kasavu Saree Ensembles · Pookkalam Honors",
    category: "Onam Celebration",
    categoryLabel: "Onam Festival",
    image: "/assets/events/past/onam-pookkalam-saree-girls-03.webp",
    caption: "Students adorned in golden Kasavu sarees framing the traditional floral masterpiece.",
    dateBadge: "Campus Traditions",
    aspect: "portrait"
  },
  {
    id: "past-onam-09",
    title: "Chenda Melam Rhythm · Festive Rally",
    category: "Onam Celebration",
    categoryLabel: "Onam Festival",
    image: "/assets/events/past/onam-chenda-melam-rally-09.webp",
    caption: "Rhythmic Kerala Chenda Melam beats echoing through campus during the high-energy festive rally.",
    dateBadge: "Cultural Heritage",
    aspect: "portrait"
  },
  {
    id: "past-onam-05",
    title: "Campus Procession · Grand Festive March",
    category: "Onam Celebration",
    categoryLabel: "Onam Festival",
    image: "/assets/events/past/onam-campus-procession-05.webp",
    caption: "Students and mentors parading in traditional dhoti attire with celebratory energy across campus.",
    dateBadge: "Festive Rally",
    aspect: "landscape"
  },
  {
    id: "past-onam-06",
    title: "Festive Smiles & Campus Bonding",
    category: "Onam Celebration",
    categoryLabel: "Onam Festival",
    image: "/assets/events/past/onam-festive-smiles-06.webp",
    caption: "Capturing authentic laughter, traditional sweets, and festive camaraderie between classmates.",
    dateBadge: "Student Life",
    aspect: "landscape"
  },
  {
    id: "past-onam-10",
    title: "Thiruvathira Folk Grace & Dance",
    category: "Onam Celebration",
    categoryLabel: "Onam Festival",
    image: "/assets/events/past/onam-thiruvathira-celebration-10.webp",
    caption: "Traditional folk movements and lyrical rhythms celebrating the festive heritage of Kerala.",
    dateBadge: "Folk Arts",
    aspect: "portrait"
  },
  {
    id: "past-onam-01",
    title: "Harvest Rhythms · Traditional Choreography",
    category: "Onam Celebration",
    categoryLabel: "Onam Festival",
    image: "/assets/events/past/onam-traditional-dance-01.webp",
    caption: "Celebratory dance performance bringing festive spirit and smiles to the open courtyard.",
    dateBadge: "Cultural Arts",
    aspect: "portrait"
  },
  {
    id: "past-onam-04",
    title: "Young Festive Spirit · Mascot Moment",
    category: "Onam Celebration",
    categoryLabel: "Onam Festival",
    image: "/assets/events/past/onam-festive-spirit-04.webp",
    caption: "Pure festive joy and infectious smiles during the campus Onam carnival celebrations.",
    dateBadge: "Festive Joy",
    aspect: "portrait"
  },
  {
    id: "past-onam-11",
    title: "Traditional Heritage Portrait",
    category: "Onam Celebration",
    categoryLabel: "Onam Festival",
    image: "/assets/events/past/onam-traditional-portrait-11.webp",
    caption: "Timeless portrait reflecting the warmth, pride, and elegance of traditional festival culture.",
    dateBadge: "Portraiture",
    aspect: "portrait"
  },

  // --- TURF FOOTBALL LEAGUE / SPORTS CHAMPIONSHIP (6 photos) ---
  {
    id: "past-sports-06",
    title: "Lenor Turf Championship · All Squads Lineup",
    category: "Sports League",
    categoryLabel: "Turf Football League",
    image: "/assets/events/past/sports-turf-football-squad-photo-06.webp",
    caption: "The complete tournament lineup: all participating student teams, jerseys, and faculty referees assembled on the turf.",
    dateBadge: "Championship",
    aspect: "wide"
  },
  {
    id: "past-sports-01",
    title: "Turf Matchday Action · High-Paced Duel",
    category: "Sports League",
    categoryLabel: "Turf Football League",
    image: "/assets/events/past/sports-turf-football-action-01.webp",
    caption: "Intense five-a-side football action under the floodlights at the annual campus turf tournament.",
    dateBadge: "Matchday",
    aspect: "portrait"
  },
  {
    id: "past-sports-02",
    title: "Goalmouth Drama · Decisive Save",
    category: "Sports League",
    categoryLabel: "Turf Football League",
    image: "/assets/events/past/sports-turf-football-goal-save-02.webp",
    caption: "Spectacular defensive block and goalkeeper reflex save during the tournament knockout rounds.",
    dateBadge: "Knockout Round",
    aspect: "portrait"
  },
  {
    id: "past-sports-04",
    title: "Wing Sprint & Tactical Dribble",
    category: "Sports League",
    categoryLabel: "Turf Football League",
    image: "/assets/events/past/sports-turf-football-dribble-04.webp",
    caption: "Attacking midfielder cutting through the opposition defensive line with swift footwork.",
    dateBadge: "Quarter-Finals",
    aspect: "portrait"
  },
  {
    id: "past-sports-05",
    title: "Counter-Attack Breakaway",
    category: "Sports League",
    categoryLabel: "Turf Football League",
    image: "/assets/events/past/sports-turf-football-attack-05.webp",
    caption: "Dynamic forward sprinting forward on a fast-break counter-attack on the green artificial turf.",
    dateBadge: "Match Action",
    aspect: "portrait"
  },
  {
    id: "past-sports-03",
    title: "Midfield Battle & Ground Possession",
    category: "Sports League",
    categoryLabel: "Turf Football League",
    image: "/assets/events/past/sports-turf-football-midfield-03.webp",
    caption: "High-intensity physical contest for ball possession in the center of the pitch.",
    dateBadge: "Group Stage",
    aspect: "portrait"
  },

  // --- CULTURAL FEST & MUSIC NIGHT (9 photos) ---
  {
    id: "past-culture-08",
    title: "Annual Arts Fest · Main Stage Concert",
    category: "Cultural Fest",
    categoryLabel: "Cultural Fest & Concert",
    image: "/assets/events/past/cultural-fest-auditorium-concert-08.webp",
    caption: "Live band and vocalists commanding the grand auditorium stage with dramatic concert lighting.",
    dateBadge: "Concert Night",
    aspect: "portrait"
  },
  {
    id: "past-culture-05",
    title: "Concert Crowd Energy & Beats",
    category: "Cultural Fest",
    categoryLabel: "Cultural Fest & Concert",
    image: "/assets/events/past/cultural-fest-student-crowd-05.webp",
    caption: "Students grooving in the front row to high-tempo campus DJ and live stage music sets.",
    dateBadge: "Student Energy",
    aspect: "portrait"
  },
  {
    id: "past-culture-07",
    title: "Hip-Hop Choreography Showcase",
    category: "Cultural Fest",
    categoryLabel: "Cultural Fest & Concert",
    image: "/assets/events/past/cultural-fest-hiphop-stage-07.webp",
    caption: "High-octane urban hip-hop stage performance with synchronized choreography and stage backdrops.",
    dateBadge: "Dance Showcase",
    aspect: "portrait"
  },
  {
    id: "past-culture-06",
    title: "Unplugged Acoustic Guitar Session",
    category: "Cultural Fest",
    categoryLabel: "Cultural Fest & Concert",
    image: "/assets/events/past/cultural-fest-acoustic-session-06.webp",
    caption: "Soulful acoustic melodies performed under warm fairy lights on the creative arts stage.",
    dateBadge: "Live Unplugged",
    aspect: "portrait"
  },
  {
    id: "past-culture-09",
    title: "Spotlight Solo Vocalist",
    category: "Cultural Fest",
    categoryLabel: "Cultural Fest & Concert",
    image: "/assets/events/past/cultural-fest-spotlight-singer-09.webp",
    caption: "Student soloist captivating the audience under intense stage rim lighting.",
    dateBadge: "Live Vocals",
    aspect: "portrait"
  },
  {
    id: "past-culture-02",
    title: "Stage Sync & Cinematic Performance",
    category: "Cultural Fest",
    categoryLabel: "Cultural Fest & Concert",
    image: "/assets/events/past/cultural-fest-group-dance-02.webp",
    caption: "Energetic student choreography delivering vibrant rhythm and colorful costume expression.",
    dateBadge: "Stage Performance",
    aspect: "landscape"
  },
  {
    id: "past-culture-01",
    title: "Rhythm & Joy · Cultural Fusion",
    category: "Cultural Fest",
    categoryLabel: "Cultural Fest & Concert",
    image: "/assets/events/past/cultural-fest-stage-dance-01.webp",
    caption: "Capturing dynamic motion and celebratory smiles during the campus arts night.",
    dateBadge: "Stage Dance",
    aspect: "landscape"
  },
  {
    id: "past-culture-03",
    title: "Theatrical Expression & Motion",
    category: "Cultural Fest",
    categoryLabel: "Cultural Fest & Concert",
    image: "/assets/events/past/cultural-fest-solo-performance-03.webp",
    caption: "Dramatic individual performance fusing storytelling, acting, and musical accompaniment.",
    dateBadge: "Performing Arts",
    aspect: "landscape"
  },
  {
    id: "past-culture-04",
    title: "Campus Music Revelry & Celebration",
    category: "Cultural Fest",
    categoryLabel: "Cultural Fest & Concert",
    image: "/assets/events/past/cultural-fest-dance-celebration-04.webp",
    caption: "An unforgettable evening where creative media students step away from screens to celebrate together.",
    dateBadge: "Music Night",
    aspect: "landscape"
  }
];

// --------------------------------------------------------------------
// BLOG ARTICLES
// --------------------------------------------------------------------
export const BLOG_POSTS: BlogPost[] = [
  {
    id: "photographer-business-class",
    title: "Why every photographer needs a business class",
    category: "Photography",
    readTime: "6 min read",
    date: "24 October 2026",
    author: "Lenor Faculty Guild",
    authorRole: "Studio Mentors",
    image: "/assets/blog/blog-photographer-business-class.webp",
    imageAlt: "Photographer workspace with film roll and prints under warm cinematic sunlight",
    featured: true,
    summary: "The greatest technical skills with a camera won't save a business that doesn't understand client management, pricing floors, usage rights, and contracts. Here is what creative schools rarely tell you.",
    content: [
      "Many emerging photographers believe that having an eye for light and an expensive lens will automatically fill an inquiry inbox. But in the commercial and wedding markets, talent is merely the baseline table stakes.",
      "What actually sustains a career is knowing how to calculate your day rate, invoice for licensing, structure delivery contracts, and manage clients throughout the creative cycle.",
      "At Lenor Academy, we treat the business of photography as equal in importance to exposure triangle mechanics. We walk students through real commercial quote templates, dispute handling, and personal branding before they ever take their final exams."
    ]
  },
  {
    id: "lighting-where-to-start",
    title: "Lighting in photography: where to start",
    category: "Photography",
    readTime: "5 min read",
    date: "18 October 2026",
    author: "Shahan K.",
    authorRole: "Lead Photography Instructor",
    image: "/assets/blog/blog-davinci-color-science.webp",
    imageAlt: "Vintage camera with a strap",
    summary: "Hard light vs soft light, modifiers, parabolic umbrellas, and how to read the shadows on your subject's cheekbones.",
    content: [
      "Light is not merely illumination; it is the brush that carves dimension into a two-dimensional sensor.",
      "Beginners often fear strobes and cling to natural window light. The breakthrough happens when you understand the inverse-square law and modifier feathering.",
      "Once you grasp how light drops off and how feathering creates natural micro-gradients across a portrait, the entire studio opens up."
    ]
  },
  {
    id: "gimbal-balancing-step-by-step",
    title: "Gimbal balancing, step by step",
    category: "Videography",
    readTime: "7 min read",
    date: "12 October 2026",
    author: "Nikhil Raj",
    authorRole: "Cinematography Faculty",
    image: "/assets/blog/blog-wedding-cinematography.webp",
    imageAlt: "Gimbal on a tabletop tripod",
    summary: "Never burn out a gimbal motor again. Learn the complete 4-axis calibration ritual every professional videographer performs before hitting Record.",
    content: [
      "If you power on your 3-axis stabilizer before mechanical balance is reached, the brushless motors will constantly fight gravity and overheat.",
      "Step 1: Balance vertical tilt with lens pointed at the ceiling. Step 2: Balance horizontal tilt. Step 3: Roll axis. Step 4: Pan axis with the gimbal tilted 45 degrees.",
      "A correctly balanced rig requires zero motor effort at rest. Your footage immediately gains the organic smoothness of a dolly."
    ]
  },
  {
    id: "davinci-resolve-color-nodes",
    title: "Color grading workflows: DaVinci Resolve node trees",
    category: "Editing",
    readTime: "8 min read",
    date: "05 October 2026",
    author: "Arun Paul",
    authorRole: "Post-Production Supervisor",
    image: "/assets/blog/blog-camera-gear-guide.webp",
    imageAlt: "Video editing timeline",
    summary: "Constructing a clean, non-destructive node tree from camera color space transform to exposure balance and creative look curves.",
    content: [
      "In modern video post-production, DaVinci Resolve is the universal standard. But beginners often pile contrast, saturation, and power windows onto a single node.",
      "The secret is modular node separation: Exposure -> Balance -> CST -> Look Curve -> Film Grain. This gives you absolute control over revisions without unravelling your primary pass."
    ]
  },
  {
    id: "graphic-design-principles-for-directors",
    title: "Graphic design principles every visual director must know",
    category: "Design",
    readTime: "4 min read",
    date: "28 September 2026",
    author: "Fatima Noor",
    authorRole: "Design & Brand Faculty",
    image: "/assets/blog/blog-audio-capture-guide.webp",
    imageAlt: "Designer working with colour swatches",
    summary: "Visual hierarchy, negative space, and font pairing: learn how graphic design and typography make you a stronger video editor and director.",
    content: [
      "A cinematic short film can be utterly ruined by amateurish title typography. Typography communicates tone, era, and credibility before a single word is parsed.",
      "Learn the difference between geometric sans, humanist serifs, and editorial display fonts. Let your graphic sensibilities frame every camera composition."
    ]
  },
  {
    id: "breaking-into-drone-work",
    title: "Navigating the skies: Breaking into professional drone work",
    category: "Careers",
    readTime: "5 min read",
    date: "19 September 2026",
    author: "Suhail V.P.",
    authorRole: "Aerial Specialist",
    image: "/assets/blog/blog-commercial-retouching.webp",
    imageAlt: "White drone against a pale sky",
    summary: "From real estate inspections to wedding aerials and automotive reveals: how to monetize your certified pilot hours.",
    content: [
      "Flying a drone is relatively easy thanks to GPS lock. Flying a drone like a camera jib operator—smooth, multi-axis, intentional—is an art form that clients pay top dollar for.",
      "We break down the legal permissions, payload choices, and cinematic maneuvers that keep clients coming back."
    ]
  },
  {
    id: "best-photography-institute-in-kerala-complete-student-guide",
    title: "Best Photography Institute in Kerala: Complete Student Guide (2027)",
    category: "Careers",
    readTime: "7 min read",
    date: "01 December 2026",
    author: "Lenor Faculty Guild",
    authorRole: "Admissions & Academic Board",
    image: "/assets/blog/blog-camera-gear-guide.webp",
    imageAlt: "Students training with mirrorless cameras and cinema rigs at Lenor Academy Kerala",
    summary: "Complete student guide to photography, videography, cinematography, and video editing courses in Kerala — comparing fees, gear access, NSDC/MESC accreditation, and campus options in Malappuram and Kochi.",
    content: [
      "Choosing a photography institute in Kerala comes down to four things: hands-on camera access, real studio lighting setups, editing workstation availability, and verified placement support after graduation.",
      "At Lenor Academy (Makkaraparamba in Malappuram and Madavana in Kochi), every student trains with zero equipment fees across 70+ mirrorless cameras, RED Epic cinema rigs, commercial studios, and 1 PC per student editing labs.",
      "Courses range from the flagship 1-Year Media Master Programme (₹1,49,825/-) and 6-Month Visual Media Production (₹68,825/-) to 3-Month Graphic Designing or Video Editing diplomas (₹34,000/-), a 2-Month Photography Course (₹22,420/-), 6-Day Videography (₹8,600/-), and 5-Day Drone Training (₹5,990/-), all eligible for Bajaj Finance Easy EMI."
    ]
  }
];

// --------------------------------------------------------------------
// SUCCESS STORIES
// --------------------------------------------------------------------
export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: "story-sana-shabnam",
    studentName: "Sana Shabnam",
    category: "Photography",
    course: "Photography & Videography (1 Year)",
    batch: "Media Master Graduate",
    quote: "After completing her degree, Sana joined the one-year Photography and Videography course at Lenor Academy.",
    joinedYear: "Post-Degree",
    learnedModule: "Photography Fundamentals, Studio Lighting, Wedding Sessions & Practical Field Training",
    currentRole: "Commercial Photographer",
    currentCompany: "Digital Marketing Company, Calicut",
    location: "Calicut, Kerala",
    image: "/assets/success/sana-shabnam.jpg",
    imageAlt: "Sana Shabnam holding her camera with confidence",
    imagePosition: "center 65%",
    detailedStory: "After completing her degree, Sana joined the one-year Photography and Videography course at Lenor Academy. Within just six months of intensive hands-on training, she gained the skill and confidence to take on professional assignments. Even before finishing the one-year curriculum, she began handling independent wedding photography projects. Following graduation, she interviewed for and secured a Photographer position at a digital marketing company in Calicut, where she currently works creating commercial visual content.",
    instagram: "https://www.instagram.com/sana_binth_manaf?exln=MWJmajMzc2hjem84Ng=="
  },
  {
    id: "story-nidha",
    studentName: "Nidha",
    category: "Videography",
    course: "Media Master Programme (MMP)",
    batch: "Media Master Graduate",
    quote: "Joining Lenor Academy was a turning point in my life. From a Plus Two student to a Freelance Videographer working across South India – this is just the beginning!",
    joinedYear: "Post-Plus Two",
    learnedModule: "Cinematography, Videography Controls, Creative Storytelling & On-Location Shoot Direction",
    currentRole: "Freelance Videographer",
    currentCompany: "Independent Productions across South India",
    location: "South India",
    image: "/assets/success/nidha.jpg",
    imageAlt: "Nidha standing confidently outside a venue",
    imagePosition: "center 30%",
    detailedStory: "My journey started after completing my Plus Two education. Like many students, I was searching for an opportunity to turn my passion into a career. That's when I decided to join the MMP Course at Lenor Academy. Joining Lenor Academy was a turning point in my life. The course helped me develop my creative skills, gain practical knowledge, and build confidence in videography. With the guidance and support of my trainers, I learned to turn my passion into a profession. Today, I am proud to say that I am working as a Freelance Videographer across South India. What started as a learning experience has now become my career, allowing me to explore new places, meet different people, and bring stories to life through my camera. I am truly grateful to Lenor Academy for providing me with the right platform, knowledge, and confidence to achieve my dreams. From a Plus Two student to a Freelance Videographer – this is my journey, and this is just the beginning!",
    instagram: "https://www.instagram.com/storiesofnidha?psln=eGtxZ2toMm5rNXNh&utm_source=qr"
  },
  {
    id: "story-rinsha",
    studentName: "Rinsha",
    category: "Videography",
    course: "Media Master Programme (MMP)",
    batch: "Media Master Graduate",
    quote: "I never imagined that at just 19 years old, I would be working with a company as a videographer, doing something I genuinely love. What once seemed like a distant dream has now become my reality.",
    joinedYear: "Age 19",
    learnedModule: "Cinematography, Gimbal Rig Controls, Practical Videography & Lighting",
    currentRole: "Company Videographer",
    currentCompany: "Media Production Company",
    location: "Kerala",
    image: "/assets/success/rinsha.webp",
    imageAlt: "Rinsha holding professional camera gimbal rig against brick wall",
    imagePosition: "center 25%",
    detailedStory: "I always dreamed of becoming a photographer, but I had no idea where to begin or which course to choose. I first discovered Lenor Academy while watching Instagram reels, never imagining how much that one decision would change my life. Today, I can proudly say that joining Lenor Academy was one of the best decisions I have ever made. The academy helped me develop my skills, build my confidence, and become the photographer and videographer I am today. I never imagined that at just 19 years old, I would be working with a company as a videographer, doing something I genuinely love. What once seemed like a distant dream has now become my reality. My journey is proof that with the right guidance, dedication, and passion, dreams can turn into reality. I am truly grateful to Lenor Academy for being a part of my journey!"
  },
  {
    id: "story-farhan-t",
    studentName: "Farhan T",
    category: "Videography",
    course: "Media Master Programme (MMP)",
    batch: "Media Master Graduate",
    quote: "From a Plus Two student to becoming the founder of 3 SIXTY FILMS and building a 15K+ creator community on Instagram @f4rann — Lenor Academy helped me turn creative passion into a real-world profession.",
    joinedYear: "Post-Plus Two",
    learnedModule: "Photography, Videography, Video Editing, Content Creation & Production Workflows",
    currentRole: "Founder & Creative Director",
    currentCompany: "3 SIXTY FILMS (@f4rann · 15K+ Creators)",
    location: "Kerala, India",
    image: "/assets/success/farhan-t.webp",
    imageAlt: "Farhan T walking outdoors wearing green striped shirt and sunglasses",
    imagePosition: "center 38%",
    detailedStory: "My name is Farhan T. After completing my Plus Two education, I decided to follow my passion and take a different step towards building my future. I joined Lenor Academy to pursue the Multimedia programme (MMP). I always had a strong interest in photography, videography, video editing, and content creation. What started as an interest gradually became a dream of building something of my own. Joining Lenor Academy was an important turning point in my journey. It gave me an opportunity to explore the creative industry, develop my technical skills, gain practical knowledge, and understand how to turn creative ideas into professional work. Today, I am proud to be the founder of 3 SIXTY FILMS, a creative production brand specialising in wedding photography, videography, and iPhone reels. Alongside my business, I have also built my personal creator identity through Instagram, where my page @f4rann has grown to 15,000+ followers. Through my content, I share my creative work, editing techniques, videography experiences, and connect with a growing community of creators. My journey from being a Plus Two student to becoming a business founder and content creator has taught me that education, passion, consistency, and practical experience can open doors to amazing opportunities. I am truly grateful to Lenor Academy, my mentors, and everyone who supported me throughout this journey. Lenor Academy was an important chapter in my story. I joined with a passion, learned with purpose, and stepped out with a bigger vision. And this is only the beginning!",
    instagram: "https://www.instagram.com/f4rann?srtk=Znc4YTZ6eG9ocnlu"
  },
  {
    id: "story-muhammed-ashhazfiroz",
    studentName: "Muhammed Ashhazfiroz",
    category: "Photography",
    course: "Media Master Programme (MMP)",
    batch: "Media Master Graduate",
    quote: "Driven by passion, creativity, and dedication, he continues to build his presence in the digital world, connecting with an audience of over 19,000 followers on Instagram - capturing compelling automotive stories through the lens.",
    joinedYear: "Media Master Alumnus",
    learnedModule: "Automotive Photography, Videography, Video Editing, Cinematic Visuals & Content Creation",
    currentRole: "Automotive Media Specialist & Creator",
    currentCompany: "Independent Creator (19K+ Community)",
    location: "Kerala, India",
    image: "/assets/success/muhammed-ashhazfiroz.webp",
    imageAlt: "Muhammed Ashhazfiroz in pinstripe blazer and sunglasses leaning against white car",
    imagePosition: "center 38%",
    detailedStory: "A passionate photographer, videographer, and content creator with a strong creative vision and a deep love for visual storytelling. With a particular interest in automotive photography and videography, he specializes in creating engaging automotive content, cinematic visuals, promotional videos, and creative digital media. Driven by passion, creativity, and dedication, he continues to build his presence in the digital world, connecting with an audience of over 19,000 followers on Instagram. His journey reflects his commitment to turning creativity into a profession and his passion for capturing stories through the lens. From photography to filmmaking and automotive content creation, he continues to explore new creative opportunities and grow as a professional content creator.",
    instagram: "https://www.instagram.com/ashhazautolog?srtk=aG12cmtlMnBxdnVx"
  },
  {
    id: "story-shajahan",
    studentName: "Shajahan",
    category: "Videography",
    course: "Media Master Programme (MMP 106)",
    batch: "MMP Batch 106",
    quote: "I secured this position directly through Lenor Academy right after my studies. The academy provided exceptional hands-on experience and directly helped me transition into this career opportunity.",
    joinedYear: "Batch 106",
    learnedModule: "Camera Operations, Video Editing, Studio Lighting & Commercial Post-Production",
    currentRole: "Photographer & Video Editor",
    currentCompany: "Marza Group, Qatar",
    location: "Doha, Qatar",
    image: "/assets/success/shajahan.jpg",
    imageAlt: "Shajahan smiling at Marza Group in Qatar",
    imagePosition: "center 25%",
    detailedStory: "I am currently working as a photographer and video editor at Marza Group Qatar. I secured this position directly through Lenor Academy, where I completed my professional training in the Media Master Programme. The academy provided exceptional hands-on experience and directly helped me transition into this career opportunity right after my studies.",
    instagram: "https://www.instagram.com/shaajhan._?dlrf=MWU1Nzh3NDE2eXY0dQ=="
  },
  {
    id: "story-nihla-fathima",
    studentName: "Nihla Fathima",
    category: "Video Editing",
    course: "Media Master Programme (MMP)",
    batch: "Media Master Graduate",
    quote: "I am currently working in Dubai as a Video Editor, Photographer, and Videographer. I am grateful to Lenor Academy for the knowledge, training, and support that helped me build my career and pursue my passion in the media field.",
    joinedYear: "Media Master Alumna",
    learnedModule: "Video Editing, Professional Photography, Videography & Media Production",
    currentRole: "Video Editor, Photographer & Videographer",
    currentCompany: "Media Production, Dubai",
    location: "Dubai, UAE",
    image: "/assets/success/nihla-fathima.webp",
    imageAlt: "Nihla Fathima standing outdoors smiling, professional media creator based in Dubai",
    imagePosition: "center 28%",
    detailedStory: "I am Nihla Fathima, currently working in Dubai as a Video Editor, Photographer, and Videographer. I am actively involved in video editing, photography, and videography, gaining professional experience in the media industry. I am grateful to Lenor Academy for the knowledge, training, and support that helped me build my career and pursue my passion in the media field.",
    instagram: "https://www.instagram.com/nihla__nizar?cplk=Y2E0NzJyaDQwZHI5"
  },
  {
    id: "story-muhammed-nabeeh",
    studentName: "Muhammed Nabeeh",
    category: "Video Editing",
    course: "Media Master Programme (MMP)",
    batch: "Media Master Graduate",
    quote: "With a passion for media and creative production, Lenor Academy helped me transform my learning into a professional career as a Videographer cum Editor.",
    joinedYear: "Post-Degree",
    learnedModule: "Visual Media Production, Video Editing, Practical Camera Work & Content Creation",
    currentRole: "Videographer cum Editor",
    currentCompany: "Learnaxis Group of Institutions",
    location: "Malappuram, Kerala",
    image: "/assets/success/muhammed-nabeeh.webp",
    imageAlt: "Muhammed Nabeeh smiling outdoors",
    imagePosition: "center 50%",
    detailedStory: "Muhammed Nabeeh completed the Media Master Programme course at Lenor Academy, Malappuram, after completing his degree. With a passion for media and creative production, he successfully transformed his learning into a professional career. Currently, he is working at Learnaxis Group of Institutions, Malappuram, as a Videographer cum Editor, turning his creative skills into real-world professional experience. His journey is an inspiration for aspiring media professionals to follow their passion and build a successful career.",
    instagram: "https://www.instagram.com/nabeeh_.m?obrf=MThpMTdqdGgxbXJybA=="
  }
];

// --------------------------------------------------------------------
// CAREERS & OPEN ROLES
// --------------------------------------------------------------------
export const JOB_OPENINGS: JobOpening[] = [
  {
    id: "job-faculty-photo",
    title: "Faculty · Commercial Photography",
    craft: "Photography",
    type: "Full-Time / Part-Time",
    location: "Makkaraparamba, Malappuram",
    description: "Lead studio and outdoor photography classes, mentor emerging artists in lighting principles, and conduct portfolio evaluation sessions.",
    requirements: [
      "Minimum 3+ years active commercial/editorial photography experience",
      "Proficiency with studio strobe systems (Godox, Profoto, Elinchrom)",
      "Deep mastery of Adobe Lightroom Classic & Photoshop",
      "Passion for mentoring and patient communication"
    ]
  },
  {
    id: "job-faculty-edit",
    title: "Faculty · Video Editing & Color Science",
    craft: "Video Editing",
    type: "Full-Time / Part-Time",
    location: "Makkaraparamba, Malappuram",
    description: "Guide students through narrative assembly, pacing, multi-track audio mastering, and professional color grading pipelines in DaVinci Resolve.",
    requirements: [
      "Strong portfolio of commercials, short films, or high-end wedding films",
      "Advanced mastery of DaVinci Resolve Studio and Adobe Premiere Pro",
      "Understanding of modern color management (ACES, CST, Log profiles)",
      "Comfortable teaching live classes and conducting project reviews"
    ]
  },
  {
    id: "job-studio-assistant",
    title: "Studio Floor Assistant & Gear Tech",
    craft: "Studio Operations",
    type: "Full-Time",
    location: "Makkaraparamba, Malappuram",
    description: "Manage camera bodies, lenses, lighting modifiers, gimbals, and studio maintenance; assist mentors and students during live practical shoots.",
    requirements: [
      "Familiarity with cinema and mirrorless cameras, batteries, and grip gear",
      "Strong attention to detail, gear cleaning, and inventory tracking",
      "Proactive, helpful attitude on studio set"
    ]
  },
  {
    id: "job-admissions",
    title: "Admissions & Student Career Counsellor",
    craft: "Admissions & Outreach",
    type: "Full-Time",
    location: "Makkaraparamba, Malappuram",
    description: "Guide prospective students and parents through course curricula, career pathways, campus tours, and enrollment documentation.",
    requirements: [
      "Excellent spoken Malayalam and English communication skills",
      "Warm, empathetic counselling manner with genuine interest in media careers",
      "Basic understanding of creative industries and media workflows"
    ]
  }
];

// --------------------------------------------------------------------
// FREQUENTLY ASKED QUESTIONS (OFFICIAL LENOR ACADEMY FAQ)
// --------------------------------------------------------------------
export const FAQS: FAQItem[] = [
  {
    id: "faq-location",
    category: "Campuses & Travel",
    question: "Where is Lenor Academy located?",
    answer: "Lenor Academy has two main branches: Makkaraparamba, Malappuram, and Madavana, Ernakulam (Kochi). At our Makkaraparamba branch, training takes place across three specialized campuses: South Campus (air-conditioned lecture classrooms, high-end editing labs, and Product Lab), North Campus (dedicated creative labs for video editing and graphic designing), and Studio Campus (commercial lighting stage, dedicated Film Screening Theatre for student project reviews, and Drone Simulator Lab). In addition, we have a natural outdoor property/hut setup nearby for natural-light photography and outdoor shoots. All classrooms are air-conditioned with Wi-Fi."
  },
  {
    id: "faq-equipment",
    category: "Equipment & Labs",
    question: "Do we have to bring our own equipment when we come to study?",
    answer: "No. The Academy provides all the cameras, cinema rigs, gimbals, editing PCs, drones, and studio equipment required for training. You do not need to buy expensive cameras or computers. You only need to bring three personal essentials: 1) A high-speed SSD or external hard drive (to back up and store your project files and raw footage), 2) Reusable handling gloves (to protect precision camera bodies and lenses from hand sweat during long shoots), and 3) A personal wired headset (for personal hygiene during 2–3 hour editing lab sessions)."
  },
  {
    id: "faq-companies",
    category: "Placement & Career",
    question: "Which companies offer placement opportunities?",
    answer: "Opportunities exist across multiple industries, including advertising agencies, film and media production houses, digital marketing firms, wedding and event cinema companies, and e-commerce brands. In our 6-month and 1-year programmes, students learn end-to-end skills (shooting, editing, drone, and design), making them uniquely valuable to employers. We connect students with job opportunities within Kerala and across Gulf regions such as Dubai and Saudi Arabia."
  },
  {
    id: "faq-online",
    category: "Courses & Eligibility",
    question: "Are online classes available?",
    answer: "All our courses are strictly conducted offline with an 80% practical hands-on approach. Photography, videography, and post-production cannot be learned through theory alone. Students need to hold cameras, experiment with lighting, fly drones, balance gimbals, and edit on professional workstations under the live guidance of experienced mentors. This practical rigor ensures students graduate with real industry confidence."
  },
  {
    id: "faq-railway",
    category: "Campuses & Travel",
    question: "Which is the nearest railway station, and how can I reach the Academy?",
    answer: "Angadippuram Railway Station is the nearest station (approximately 10–15 km away; direct buses are readily available from Angadippuram to Makkaraparamba). Alternatively, students travelling long distances often prefer Tirur Railway Station, which has frequent express train connectivity from across India; from Tirur, you can take a direct bus to Makkaraparamba."
  },
  {
    id: "faq-fee-emi",
    category: "Fees & EMI",
    question: "Can I pay the course fee in installments, and is EMI available?",
    answer: "Yes. We maintain a structured installment schedule for our courses. In addition, we offer a dedicated Bajaj Finance Easy EMI facility. When you express interest in EMI, our team connects you directly with the Bajaj Finance representatives who guide you through convenient monthly payment options."
  },
  {
    id: "faq-certificates",
    category: "Courses & Eligibility",
    question: "What certificate will I receive, and what is its value?",
    answer: "Certification depends on your chosen course: Students completing the 1-Year Media Master Programme or 6-Month programmes receive a Media & Entertainment Skills Council (MESC) Certificate under NSDC, along with the official Lenor Academy Certificate, plus an Internship & Experience Certificate. Students completing 3-Month courses (Graphic Designing or Editing) receive an HRDS Certificate under Skill India along with the Academy Certificate. Students completing the 2-Month course receive an ISO-Qualified Lenor Academy Certificate. Beyond certificates, our core focus is ensuring every student builds an undeniable, industry-grade portfolio."
  },
  {
    id: "faq-salary",
    category: "Placement & Career",
    question: "How much salary can I expect after completing the course?",
    answer: "In visual media, salaries are directly tied to your skill set, output quality, and portfolio. Generally, starter salaries in this field range from ₹15,000 to ₹80,000+ per month. Some students start in the ₹10,000–₹15,000 bracket, while exceptional graduates with standout portfolios have started at ₹80,000 per month right after graduation. In job interviews, recruiters prioritize actual work, photos, video reels, and practical execution over certificates alone."
  },
  {
    id: "faq-stay-food",
    category: "Hostel & Food",
    question: "What are the accommodation and food facilities?",
    answer: "At our Malappuram branch, we manage around 10 stay facilities (~9 for boys and 1 dedicated ladies' hostel with resident warden within walking distance). Over 200 students currently stay in these accommodations, which feature Wi-Fi, 24/7 water, and fully equipped kitchens. Affordable dining is available nearby, including Kudumbashree hotels from ₹40, local Kerala meals, biriyani, and mandi. We also provide a 1-week refund policy if you choose to move to an outside private room. For our Ernakulam branch, we provide verified contacts for nearby PGs and hostels in town."
  },
  {
    id: "faq-placement-assistance",
    category: "Placement & Career",
    question: "What exactly is Placement Assistance?",
    answer: "Our students receive 5 to 6 verified opportunities every single day — ranging from Assistant roles in Feature Films and Ad Agency projects to Commercial Media & Wedding Studio productions across Kerala, Dubai, Saudi Arabia, and the UAE. We share hiring posters, vacancy requirements, and direct company contact details so students can send their CVs and portfolios directly to employers. For our 1-Year Media Master Programme (Plus Two holders), we provide 100% Placement Assurance within 6 months of graduation."
  },
  {
    id: "faq-eligibility",
    category: "Courses & Eligibility",
    question: "What are the educational qualification requirements?",
    answer: "For the 2-Month Course, students who have passed 8th standard are eligible. For the 3-Month and 6-Month courses, 10th standard (SSLC) is required. For the 1-Year Media Master Programme, Plus Two is required for 100% Placement Assurance. However, 10th-pass students can also join the 1-Year Programme and receive complete practical training, graduating with Placement Assistance rather than Placement Assurance."
  },
  {
    id: "faq-age-limit",
    category: "Courses & Eligibility",
    question: "Is there an age limit to join?",
    answer: "There is no upper age limit. We value passion, curiosity, and willingness to learn above age. We have had students aged 14–16 join our 2-Month foundation courses, as well as professionals above 40 complete our 6-Month programmes. Anyone with an interest in visual storytelling is welcome."
  },
  {
    id: "faq-ai-integration",
    category: "Equipment & Labs",
    question: "What does AI Integration in the curriculum mean?",
    answer: "AI Integration does not mean isolated theory; it teaches students how to practically harness modern AI tools in their daily creative workflow. In video editing, students learn automatic transcription, AI captions, text-based editing, scene generation, and object removal. In graphic design and Photoshop, students learn Generative Fill, AI mood boarding, brand concepting, and 3D mockups. This makes our graduates faster, more agile, and future-proof."
  },
  {
    id: "faq-drone-licence",
    category: "Equipment & Labs",
    question: "Will I get a drone flying licence after completing the Drone Course?",
    answer: "Currently, our Drone Course focuses on Drone Theory, Simulator Training, Live Flight Practice, and Aerial Cinematography. We are actively working on official DGCA remote pilot licensing integration, expected within the next 5–6 months. We will announce licensing certification once official procedures are finalized."
  },
  {
    id: "faq-seat-booking",
    category: "Courses & Eligibility",
    question: "How does seat booking work, and why are seats limited?",
    answer: "We strictly cap batch sizes to approximately 28–30 students. This ensures optimal equipment access: roughly 1 camera for every 3–4 students during shoots, and 1 dedicated high-end PC per student during editing sessions. Because equipment ratios are strictly maintained, seats fill up quickly. Advance seat booking guarantees your slot in the upcoming batch."
  },
  {
    id: "faq-best-kerala-ml",
    category: "Courses & Eligibility",
    question: "Which is the best photography & videography institute in Kerala? (കേരളത്തിലെ ഏറ്റവും മികച്ച ഫോട്ടോഗ്രാഫി അക്കാദമി ഏതാണ്?)",
    answer: "Lenor Academy is one of Kerala's leading practical photography, videography, cinematography, and video editing institutes with campuses in Makkaraparamba (Malappuram) and Madavana, Panangad (Kochi). Students train hands-on with 73+ mirrorless & cinema cameras, 180+ editing workstations, and receive NSDC & MESC certification plus 100% placement assurance on flagship programmes. (മലപ്പുറത്തും കൊച്ചിയിലും പ്രായോഗിക പരിശീലനത്തോടെ ഫോട്ടോഗ്രാഫി, വീഡിയോഗ്രാഫി, വീഡിയോ എഡിറ്റിംഗ്, സിനിമാറ്റോഗ്രഫി കോഴ്സുകൾ പഠിക്കാൻ ലെനോർ അക്കാദമി മികച്ച തിരഞ്ഞെടുപ്പാണ്.)"
  },
  {
    id: "faq-after-12th-careers",
    category: "Placement & Career",
    question: "Can I join photography & media courses after 12th, and what jobs will I get? (പ്ലസ് ടു കഴിഞ്ഞ് ഫോട്ടോഗ്രാഫി പഠിച്ചാൽ എന്തെല്ലാം ജോലികൾ ലഭിക്കും?)",
    answer: "Yes! After 12th (Plus Two), students can join our 1-Year Media Master Programme, 6-Month Visual Media Production, or 3-Month specialized courses. Graduates work as Commercial & Wedding Photographers, Cinematographers, Video Editors (Premiere Pro & DaVinci Resolve), Colorists, Motion Designers, and Creative Studio Founders across Kerala, Bengaluru, Mumbai, and the Gulf (UAE, Qatar, Oman)."
  }
];


// --------------------------------------------------------------------
// OUTREACH & SPECIAL CAMPAIGNS
// --------------------------------------------------------------------
export interface CampaignItem {
  id: string;
  title: string;
  description: string;
  date: string;
  badge?: string;
  status: 'Upcoming' | 'Past';
  buttonText?: string;
  image?: string;
  sortOrder?: number;
}

export const CAMPAIGNS_DATA: CampaignItem[] = [
  {
    id: "camp-01",
    title: "Learn what you love",
    description: "Free 1-day media orientation for school & college leavers who want to know how cameras, lights, and editing suites translate into high-paying creative careers.",
    date: "12 Nov 2027",
    badge: "Upcoming",
    status: "Upcoming",
    buttonText: "Learn More",
    sortOrder: 1,
  },
  {
    id: "camp-02",
    title: "Personality building camp",
    description: "Transform from a shy technician into an articulate, confident creative director who commands the room, pitches high-ticket clients, and directs large crews.",
    date: "28 Nov 2027",
    badge: "Upcoming",
    status: "Upcoming",
    buttonText: "Learn More",
    sortOrder: 2,
  },
  {
    id: "camp-03",
    title: "Open studio day",
    description: "Step onto our Makkaraparamba studio floor, try out mirrorless cinema rigs, balance a gimbal, and sit down for an informal portfolio evaluation with faculty.",
    date: "20 Dec 2027",
    badge: "Upcoming",
    status: "Upcoming",
    buttonText: "Learn More",
    sortOrder: 3,
  },
  {
    id: "past-camp-01",
    title: "Studio Lighting Blitz",
    description: "Special intensive studio lighting shoot with camera operators and models.",
    date: "2025",
    badge: "Studio Lighting Blitz · 2025",
    status: "Past",
    image: "/assets/campaigns/studio-lighting-blitz.webp",
    sortOrder: 4,
  },
  {
    id: "past-camp-02",
    title: "Cinematography Sprint",
    description: "Outdoor camera operator and gimbal dynamic tracking sprint.",
    date: "2024",
    badge: "Cinematography Sprint · 2024",
    status: "Past",
    image: "/assets/success/rinsha.webp",
    sortOrder: 5,
  },
  {
    id: "past-camp-03",
    title: "Gimbal & Drone Boot Camp",
    description: "Hands-on gimbal balancing and drone piloting camp on location.",
    date: "2024",
    badge: "Gimbal & Drone Boot Camp · 2024",
    status: "Past",
    image: "/assets/campaigns/billboard-kattadippaadam.webp",
    sortOrder: 6,
  },
];

// --------------------------------------------------------------------
// STUDIO EQUIPMENTS & GEAR INVENTORY
// --------------------------------------------------------------------
export type EquipmentSection = 'camera' | 'lens' | 'studio' | 'product_lab';

export interface EquipmentItem {
  id: string;
  section: EquipmentSection;
  name: string;
  brand: string;
  model?: string;
  category: string;
  badge?: string;
  quantity: number;
  sortOrder?: number;
}

export const INITIAL_EQUIPMENTS: EquipmentItem[] = [
  // Camera Bodies (12 models)
  { id: 'eq-cam-01', section: 'camera', name: 'Sony A7 III (M3)', brand: 'Sony', category: 'Mirrorless Camera', badge: 'Full-Frame Industry Standard', quantity: 10, sortOrder: 1 },
  { id: 'eq-cam-02', section: 'camera', name: 'Sony A6400', brand: 'Sony', category: 'APS-C Camera', badge: 'High-Speed APS-C Video Rig', quantity: 10, sortOrder: 2 },
  { id: 'eq-cam-03', section: 'camera', name: 'Sony ZV-E10', brand: 'Sony', category: 'Vlog & Creator Camera', badge: 'Compact Vlog & Creator Rig', quantity: 10, sortOrder: 3 },
  { id: 'eq-cam-04', section: 'camera', name: 'Sony A7 IV (M4)', brand: 'Sony', category: 'Mirrorless Camera', badge: 'Next-Gen 4K 10-Bit Hybrid', quantity: 5, sortOrder: 4 },
  { id: 'eq-cam-05', section: 'camera', name: 'Sony A7R V (M5)', brand: 'Sony', category: 'Mirrorless Camera', badge: '61MP Flagship High-Res', quantity: 3, sortOrder: 5 },
  { id: 'eq-cam-06', section: 'camera', name: 'Sony A7S III (S3)', brand: 'Sony', category: 'Cinema Mirrorless', badge: 'Low-Light 4K 120p Cinema', quantity: 2, sortOrder: 6 },
  { id: 'eq-cam-07', section: 'camera', name: 'Nikon Z R', brand: 'Nikon', category: 'Mirrorless Camera', badge: 'Primary Practice Rig', quantity: 15, sortOrder: 7 },
  { id: 'eq-cam-08', section: 'camera', name: 'Nikon Z5 II', brand: 'Nikon', category: 'Mirrorless Camera', badge: 'Full-Frame Hybrid', quantity: 10, sortOrder: 8 },
  { id: 'eq-cam-09', section: 'camera', name: 'Nikon Z6 III', brand: 'Nikon', category: 'Mirrorless Camera', badge: 'High-Speed 6K Raw', quantity: 5, sortOrder: 9 },
  { id: 'eq-cam-10', section: 'camera', name: 'Canon EOS 70D', brand: 'Canon', category: 'DSLR Camera', badge: 'Dual Pixel DSLR Rig', quantity: 1, sortOrder: 10 },
  { id: 'eq-cam-11', section: 'camera', name: 'Canon EOS 1100D', brand: 'Canon', category: 'DSLR Camera', badge: 'Beginner Practice DSLR', quantity: 1, sortOrder: 11 },
  { id: 'eq-cam-12', section: 'camera', name: 'Canon EOS 1300D', brand: 'Canon', category: 'DSLR Camera', badge: 'Foundation Training DSLR', quantity: 1, sortOrder: 12 },

  // Prime & Zoom Lenses (18 models)
  { id: 'eq-lens-01', section: 'lens', name: 'Nikkor Z 50mm f/1.4', brand: 'Nikkor Z', category: 'Standard Prime', badge: 'Standard Prime', quantity: 15, sortOrder: 13 },
  { id: 'eq-lens-02', section: 'lens', name: 'Nikkor Z 85mm f/1.8 S', brand: 'Nikkor Z', category: 'Portrait Prime', badge: 'Portrait & Bokeh', quantity: 8, sortOrder: 14 },
  { id: 'eq-lens-03', section: 'lens', name: 'Nikkor Z 180-600mm f/5.6-6.3 VR', brand: 'Nikkor Z', category: 'Telephoto Zoom', badge: 'Wildlife & Action', quantity: 3, sortOrder: 15 },
  { id: 'eq-lens-04', section: 'lens', name: 'Nikkor Z 24mm f/1.8 S', brand: 'Nikkor Z', category: 'Wide Prime', badge: 'Wide Prime', quantity: 2, sortOrder: 16 },
  { id: 'eq-lens-05', section: 'lens', name: 'Nikkor Z 35mm f/1.8 S', brand: 'Nikkor Z', category: 'Cine Prime', badge: 'S-Line Cine', quantity: 2, sortOrder: 17 },
  { id: 'eq-lens-06', section: 'lens', name: 'Nikkor Z 50mm f/1.8 S', brand: 'Nikkor Z', category: 'Standard Prime', badge: 'Low-Light Master', quantity: 2, sortOrder: 18 },
  { id: 'eq-lens-07', section: 'lens', name: 'Nikkor Z 35mm f/1.4', brand: 'Nikkor Z', category: 'Wide Prime', badge: 'Street & Doc', quantity: 1, sortOrder: 19 },
  { id: 'eq-lens-08', section: 'lens', name: 'Nikkor Z 85mm f/1.2', brand: 'Nikkor Z', category: 'Portrait Prime', badge: 'Flagship Portrait', quantity: 1, sortOrder: 20 },
  { id: 'eq-lens-09', section: 'lens', name: 'Nikkor Z 70-200mm f/2.8 VR S', brand: 'Nikkor Z', category: 'Telephoto Zoom', badge: 'Pro Telephoto', quantity: 1, sortOrder: 21 },
  { id: 'eq-lens-10', section: 'lens', name: 'Nikkor Z 100-400mm f/4.5-5.6 VR S', brand: 'Nikkor Z', category: 'Telephoto Zoom', badge: 'Super-Telephoto', quantity: 1, sortOrder: 22 },
  { id: 'eq-lens-11', section: 'lens', name: 'Sony FE 50mm f/1.8', brand: 'Sony', category: 'Standard Prime', badge: 'Full-Frame Standard Prime', quantity: 10, sortOrder: 23 },
  { id: 'eq-lens-12', section: 'lens', name: '35mm f/1.4 Fast Prime', brand: 'Sony / E-Mount', category: 'Wide Prime', badge: 'Street & Cinematic Prime', quantity: 8, sortOrder: 24 },
  { id: 'eq-lens-13', section: 'lens', name: '85mm f/1.4 Pro Portrait Prime', brand: 'Sony / E-Mount', category: 'Portrait Prime', badge: 'Flagship Bokeh & Low Light', quantity: 8, sortOrder: 25 },
  { id: 'eq-lens-14', section: 'lens', name: '85mm f/1.8 Portrait Prime', brand: 'Sony / E-Mount', category: 'Portrait Prime', badge: 'Studio & Location Bokeh', quantity: 8, sortOrder: 26 },
  { id: 'eq-lens-15', section: 'lens', name: 'Sony E 16mm Wide Prime', brand: 'Sony', category: 'Wide Prime', badge: 'Ultra-Wide Compact Prime', quantity: 5, sortOrder: 27 },
  { id: 'eq-lens-16', section: 'lens', name: '24-70mm Standard Zoom', brand: 'E-Mount', category: 'Standard Zoom', badge: 'Commercial Zoom', quantity: 1, sortOrder: 28 },
  { id: 'eq-lens-17', section: 'lens', name: '24mm Wide Prime', brand: 'E-Mount', category: 'Wide Prime', badge: 'Architecture & Landscape', quantity: 1, sortOrder: 29 },
  { id: 'eq-lens-18', section: 'lens', name: 'Sony E 18mm Wide', brand: 'Sony', category: 'Wide Prime', badge: 'Wide-Angle Cine', quantity: 1, sortOrder: 30 },

  // Studio Lighting & Grip (28 items)
  { id: 'eq-studio-01', section: 'studio', name: 'Pocket Location Strobe', brand: 'Godox', model: 'AD 200 PRO', category: 'Strobes & Flash', quantity: 16, sortOrder: 31 },
  { id: 'eq-studio-02', section: 'studio', name: 'Handheld Light Stick', brand: 'Godox', model: 'LC 500 LED Wand', category: 'Continuous Light', quantity: 5, sortOrder: 32 },
  { id: 'eq-studio-03', section: 'studio', name: 'Studio Strobe System', brand: 'Godox', model: 'Studio Flash Units', category: 'Strobes & Flash', quantity: 4, sortOrder: 33 },
  { id: 'eq-studio-04', section: 'studio', name: 'Continuous Video Light', brand: 'Godox / Studio', model: 'High-Output Video Lights', category: 'Continuous Light', quantity: 4, sortOrder: 34 },
  { id: 'eq-studio-05', section: 'studio', name: 'Round-Head On-Camera Flash', brand: 'Godox', model: 'V1 Flash', category: 'Strobes & Flash', quantity: 3, sortOrder: 35 },
  { id: 'eq-studio-06', section: 'studio', name: 'Pocket Location Strobe', brand: 'Godox', model: 'AD 200 PRO II', category: 'Strobes & Flash', quantity: 2, sortOrder: 36 },
  { id: 'eq-studio-07', section: 'studio', name: 'Video Light LED Panel', brand: 'Studio', model: 'High-CRI Video LED', category: 'Continuous Light', quantity: 1, sortOrder: 37 },
  { id: 'eq-studio-08', section: 'studio', name: 'Light - Strobe', brand: 'Godox', model: 'SK400 II', category: 'Strobes & Flash', quantity: 2, sortOrder: 38 },
  { id: 'eq-studio-09', section: 'studio', name: 'Light - Strobe', brand: 'Godox', model: 'DP 600 III', category: 'Strobes & Flash', quantity: 2, sortOrder: 39 },
  { id: 'eq-studio-10', section: 'studio', name: 'Trigger - DP 600', brand: 'Godox', model: 'Wireless Studio Trigger', category: 'Strobes & Flash', quantity: 1, sortOrder: 40 },
  { id: 'eq-studio-11', section: 'studio', name: 'Light - Continuous Light', brand: 'Digitek', model: 'DCL 60w', category: 'Continuous Light', quantity: 1, sortOrder: 41 },
  { id: 'eq-studio-12', section: 'studio', name: 'Light - Continuous Light', brand: 'Kodak', model: 'V225', category: 'Continuous Light', quantity: 2, sortOrder: 42 },
  { id: 'eq-studio-13', section: 'studio', name: 'Tripod', brand: 'Manfrotto', model: 'MT055 XPRO3 Pro Tripod', category: 'Grip & Support', quantity: 1, sortOrder: 43 },
  { id: 'eq-studio-14', section: 'studio', name: 'Modifier - Gobo', brand: 'Godox', model: 'BLP Gobo Projector', category: 'Modifiers & Shapers', quantity: 1, sortOrder: 44 },
  { id: 'eq-studio-15', section: 'studio', name: 'Modifier - Soft Box', brand: 'Godox', model: 'P 120 L Parabolic', category: 'Modifiers & Shapers', quantity: 4, sortOrder: 45 },
  { id: 'eq-studio-16', section: 'studio', name: 'Modifier - Strip Soft Box', brand: 'Jenie', model: 'Beauty Box BX 35 x 150', category: 'Modifiers & Shapers', quantity: 1, sortOrder: 46 },
  { id: 'eq-studio-17', section: 'studio', name: 'Modifier - Soft Box', brand: 'Godox', model: 'S120 W', category: 'Modifiers & Shapers', quantity: 1, sortOrder: 47 },
  { id: 'eq-studio-18', section: 'studio', name: 'Modifier - Umbrella Soft box', brand: 'Godox', model: 'CB 85D', category: 'Modifiers & Shapers', quantity: 1, sortOrder: 48 },
  { id: 'eq-studio-19', section: 'studio', name: 'Modifier - Snooter', brand: '', model: 'Directional Conical Snoot', category: 'Modifiers & Shapers', quantity: 1, sortOrder: 49 },
  { id: 'eq-studio-20', section: 'studio', name: 'Modifier - Reflector', brand: '', model: 'Multi-Disc Spill Reflector', category: 'Modifiers & Shapers', quantity: 1, sortOrder: 50 },
  { id: 'eq-studio-21', section: 'studio', name: 'Stand', brand: '', model: 'C-Stand with Boom Arm', category: 'Grip & Support', quantity: 2, sortOrder: 51 },
  { id: 'eq-studio-22', section: 'studio', name: 'Stand (Heavy Duty)', brand: '', model: 'Heavy Duty Stand', category: 'Grip & Support', quantity: 3, sortOrder: 52 },
  { id: 'eq-studio-23', section: 'studio', name: 'Stand (Mini Duty)', brand: '', model: 'Mini Duty Stand', category: 'Grip & Support', quantity: 4, sortOrder: 53 },
  { id: 'eq-studio-24', section: 'studio', name: 'Backdrop - Wall Backdrop', brand: '', model: 'Chroma Green', category: 'Backdrops & Surfaces', quantity: 1, sortOrder: 54 },
  { id: 'eq-studio-25', section: 'studio', name: 'Backdrop - Wall Backdrop', brand: '', model: 'Muted Brown', category: 'Backdrops & Surfaces', quantity: 1, sortOrder: 55 },
  { id: 'eq-studio-26', section: 'studio', name: 'Backdrop - Wall Backdrop', brand: '', model: 'Seamless Black', category: 'Backdrops & Surfaces', quantity: 1, sortOrder: 56 },
  { id: 'eq-studio-27', section: 'studio', name: 'Backdrop - Wall Backdrop', brand: '', model: '1 Extra Studio Wall', category: 'Backdrops & Surfaces', quantity: 1, sortOrder: 57 },
  { id: 'eq-studio-28', section: 'studio', name: 'Clear Sheet', brand: '', model: 'Reflection Table Acrylic', category: 'Backdrops & Surfaces', quantity: 1, sortOrder: 58 },

  // Product Lab & FX Staging (15 items)
  { id: 'eq-lab-01', section: 'product_lab', name: 'Tripod', brand: 'Digitek', model: 'DTR-620 BH Ballhead', category: 'Tripods & Support', quantity: 1, sortOrder: 59 },
  { id: 'eq-lab-02', section: 'product_lab', name: 'Tripod', brand: 'Digitek', model: 'DTR-520 BH Ballhead', category: 'Tripods & Support', quantity: 1, sortOrder: 60 },
  { id: 'eq-lab-03', section: 'product_lab', name: 'Modifier - Softbox', brand: 'Digitek', model: '30CM Diffuser', category: 'Modifiers & Diffusers', quantity: 10, sortOrder: 61 },
  { id: 'eq-lab-04', section: 'product_lab', name: 'Modifier - Snooter', brand: '', model: 'Macro Tabletop Snoot', category: 'Modifiers & Diffusers', quantity: 1, sortOrder: 62 },
  { id: 'eq-lab-05', section: 'product_lab', name: 'Light Box', brand: '', model: 'Product Box - Tent Booth', category: 'Modifiers & Diffusers', quantity: 1, sortOrder: 63 },
  { id: 'eq-lab-06', section: 'product_lab', name: 'Backdrop', brand: '', model: 'PVC Plain Black (Waterproof)', category: 'Tabletop Backdrops', quantity: 1, sortOrder: 64 },
  { id: 'eq-lab-07', section: 'product_lab', name: 'Backdrop', brand: '', model: 'PVC Plain White (Waterproof)', category: 'Tabletop Backdrops', quantity: 1, sortOrder: 65 },
  { id: 'eq-lab-08', section: 'product_lab', name: 'Backdrop - Wall Backdrop', brand: '', model: 'Seamless White', category: 'Tabletop Backdrops', quantity: 1, sortOrder: 66 },
  { id: 'eq-lab-09', section: 'product_lab', name: 'Backdrop - Wall Backdrop', brand: '', model: 'Seamless Black', category: 'Tabletop Backdrops', quantity: 1, sortOrder: 67 },
  { id: 'eq-lab-10', section: 'product_lab', name: 'Backdrop - Wall Backdrop', brand: '', model: 'Seamless Red', category: 'Tabletop Backdrops', quantity: 1, sortOrder: 68 },
  { id: 'eq-lab-11', section: 'product_lab', name: 'Stand', brand: '', model: 'Tabletop T-Stand', category: 'Staging, Grip & FX', quantity: 1, sortOrder: 69 },
  { id: 'eq-lab-12', section: 'product_lab', name: 'Hard Foam', brand: '', model: 'Black Bounce / Flag Board', category: 'Staging, Grip & FX', quantity: 1, sortOrder: 70 },
  { id: 'eq-lab-13', section: 'product_lab', name: 'Hard Foam', brand: '', model: 'White Bounce Board', category: 'Staging, Grip & FX', quantity: 1, sortOrder: 71 },
  { id: 'eq-lab-14', section: 'product_lab', name: 'Clips / Clamps', brand: '', model: 'Backdrop Clamps Grip', category: 'Staging, Grip & FX', quantity: 1, sortOrder: 72 },
  { id: 'eq-lab-15', section: 'product_lab', name: 'Aquarium', brand: '', model: 'High-Speed Water Splash Tank', category: 'Staging, Grip & FX', quantity: 1, sortOrder: 73 },
];

// --------------------------------------------------------------------
// STUDENT VIDEO STORIES (REELS / TESTIMONIALS)
// --------------------------------------------------------------------
export const INITIAL_STORY_VIDEOS: StoryVideoItem[] = [
  {
    id: 'sv-01',
    studentName: 'Lenor Graduate Story 01',
    roleOrBatch: 'Media Master Programme',
    description: 'From learning camera fundamentals on campus to shooting real commercial projects with confidence.',
    instagramHandle: '@lenor_academy',
    instagramUrl: 'https://www.instagram.com/lenor_academy/',
    videoUrl: '/assets/success-videos/IMG_4156.MP4',
    sortOrder: 1,
  },
  {
    id: 'sv-02',
    studentName: 'Lenor Graduate Story 02',
    roleOrBatch: 'Visual Media Production',
    description: 'Hands-on studio lighting, multi-cam directing, and post-production workflow that shaped my career.',
    instagramHandle: '@lenor_academy',
    instagramUrl: 'https://www.instagram.com/lenor_academy/',
    videoUrl: '/assets/success-videos/IMG_4157.MP4',
    sortOrder: 2,
  },
  {
    id: 'sv-03',
    studentName: 'Lenor Graduate Story 03',
    roleOrBatch: 'Cinematography & Editing',
    description: 'Daily practical shoots and mentor feedback helped me transition into a full-time creative role.',
    instagramHandle: '@lenor_academy',
    instagramUrl: 'https://www.instagram.com/lenor_academy/',
    videoUrl: '/assets/success-videos/IMG_4158.MP4',
    sortOrder: 3,
  },
  {
    id: 'sv-04',
    studentName: 'Lenor Graduate Story 04',
    roleOrBatch: 'Media Master Programme',
    description: 'Access to 70+ cameras, studio strobes, and 180+ editing workstations made every shoot count.',
    instagramHandle: '@lenor_academy',
    instagramUrl: 'https://www.instagram.com/lenor_academy/',
    videoUrl: '/assets/success-videos/IMG_4159.MP4',
    sortOrder: 4,
  },
  {
    id: 'sv-05',
    studentName: 'Lenor Graduate Story 05',
    roleOrBatch: 'Placed Graduate',
    description: 'How practical training and placement support at Lenor Academy launched my creative journey.',
    instagramHandle: '@lenor_academy',
    instagramUrl: 'https://www.instagram.com/lenor_academy/',
    videoUrl: '/assets/success-videos/IMG_4160.MP4',
    sortOrder: 5,
  },
];
