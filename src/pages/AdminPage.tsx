import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { useModalScrollLock } from '../utils/modalScrollLock';
import {
  Plus,
  Trash2,
  Edit3,
  LogOut,
  Check,
  Sparkles,
  RefreshCw,
  AlertCircle,
  Copy,
  CheckCircle2,
  Shield,
  Search,
  X,
  UploadCloud,
  Eye,
  ExternalLink,
  Calendar,
  Star,
  Users,
  Image as ImageIcon,
  Database,
  BookOpen,
  GraduationCap,
  FileText,
  Briefcase,
  Compass,
  Award,
  Camera,
  HelpCircle,
  Film,
  Inbox,
  Download,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  GripVertical
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  fetchPlacedStudents,
  addPlacedStudent,
  updatePlacedStudent,
  deletePlacedStudent,
  reorderPlacedStudents,
  fetchEvents,
  addEvent,
  updateEvent,
  deleteEvent,
  fetchSuccessStories,
  addSuccessStory,
  updateSuccessStory,
  deleteSuccessStory,
  fetchPastEventsGallery,
  addPastEventGalleryItem,
  deletePastEventGalleryItem,
  fetchPlacementPosters,
  addPlacementPoster,
  deletePlacementPoster,
  reorderPlacementPosters,
  fetchPrograms,
  addProgram,
  updateProgram,
  deleteProgram,
  fetchMentors,
  addMentor,
  updateMentor,
  deleteMentor,
  reorderMentors,
  fetchBlogPosts,
  addBlogPost,
  updateBlogPost,
  deleteBlogPost,
  fetchCampaigns,
  addCampaign,
  updateCampaign,
  deleteCampaign,
  fetchJobOpenings,
  addJobOpening,
  updateJobOpening,
  deleteJobOpening,
  fetchEquipments,
  addEquipment,
  updateEquipment,
  deleteEquipment,
  fetchFaqs,
  addFaq,
  updateFaq,
  deleteFaq,
  fetchStoryVideos,
  addStoryVideo,
  updateStoryVideo,
  deleteStoryVideo,
  uploadMediaFile,
  seedInitialDataToSupabase,
  getEnrolments,
  updateEnrolmentStatus,
  deleteEnrolment,
  EnrolmentRecord,
  EnrolmentStatus
} from '../services/dataService';
import { 
  PlacedStudent, 
  EventItem, 
  SuccessStory, 
  PastEventGalleryItem,
  Program,
  FacultyMentor,
  BlogPost,
  CampaignItem,
  JobOpening,
  EquipmentItem,
  EquipmentSection,
  FAQItem,
  StoryVideoItem
} from '../data/academyData';
import { PlacementPoster } from '../data/placementPostersData';
import { StudentHoloCard } from '../components/StudentHoloCard';
import { ImageViewControl } from '../components/ImageViewControl';
import { stripImageView } from '../utils/imageView';

type AdminTab = 
  | 'students' 
  | 'programs' 
  | 'mentors' 
  | 'events' 
  | 'stories' 
  | 'story_videos'
  | 'blogs' 
  | 'campaigns' 
  | 'jobs' 
  | 'equipments'
  | 'faqs'
  | 'gallery' 
  | 'posters' 
  | 'enrolments'
  | 'setup';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: React.ReactNode;
  maxWidth?: string;
  compactHeader?: boolean;
  children: React.ReactNode;
}

/** Portaled modal container so fixed positioning always anchors to the viewport rather than animated page wrappers. */
const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  title,
  maxWidth = 'max-w-xl',
  compactHeader = false,
  children,
}) => {
  useModalScrollLock(isOpen, onClose);

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      data-lenor-modal="true"
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[9990] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-hidden"
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        data-lenis-prevent
        tabIndex={-1}
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
        className={`bg-neutral-950 border border-neutral-800 rounded-3xl w-full ${maxWidth} ${
          compactHeader ? 'p-6 space-y-4' : 'p-6 sm:p-8 space-y-6'
        } max-h-[90vh] overflow-y-auto overscroll-contain no-scrollbar shadow-2xl text-white focus:outline-none`}
      >
        <div
          className={`flex items-center justify-between ${
            compactHeader ? 'pb-3' : 'pb-4'
          } border-b border-neutral-800`}
        >
          {title}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body
  );
};

export const AdminPage: React.FC = () => {
  // Auth state
  const [session, setSession] = useState<any>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  // Active Tab
  const [activeTab, setActiveTab] = useState<AdminTab>('students');
  const [copiedSql, setCopiedSql] = useState(false);
  const [seeding, setSeeding] = useState(false);

  // Data states
  const [students, setStudents] = useState<PlacedStudent[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [mentors, setMentors] = useState<FacultyMentor[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [stories, setStories] = useState<SuccessStory[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [campaigns, setCampaigns] = useState<CampaignItem[]>([]);
  const [jobs, setJobs] = useState<JobOpening[]>([]);
  const [gallery, setGallery] = useState<PastEventGalleryItem[]>([]);
  const [posters, setPosters] = useState<PlacementPoster[]>([]);
  const [equipments, setEquipments] = useState<EquipmentItem[]>([]);
  const [equipmentSectionFilter, setEquipmentSectionFilter] = useState<'all' | EquipmentSection>('all');
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [faqCategoryFilter, setFaqCategoryFilter] = useState<string>('All');
  const [storyVideos, setStoryVideos] = useState<StoryVideoItem[]>([]);
  const [enrolments, setEnrolments] = useState<EnrolmentRecord[]>([]);
  const [enrolmentFilter, setEnrolmentFilter] = useState<'all' | EnrolmentStatus>('all');
  const [draggedMentorId, setDraggedMentorId] = useState<string | null>(null);
  const [savingMentorOrder, setSavingMentorOrder] = useState(false);
  const [draggedStudentId, setDraggedStudentId] = useState<string | null>(null);
  const [savingStudentOrder, setSavingStudentOrder] = useState(false);
  const [draggedPosterId, setDraggedPosterId] = useState<string | null>(null);
  const [savingPosterOrder, setSavingPosterOrder] = useState(false);

  const [loadingData, setLoadingData] = useState(false);
  const [operationMsg, setOperationMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);

  // --------------------------------------------------------------------------
  // Modal States & Forms
  // --------------------------------------------------------------------------

  // 1. Student Card Modal
  const [studentModalOpen, setStudentModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<PlacedStudent | null>(null);
  const [studentForm, setStudentForm] = useState<Omit<PlacedStudent, 'id'>>({
    name: '',
    role: '',
    company: '',
    category: 'Photography',
    location: 'Kerala, India',
    batch: 'MMP 105',
    careerStatus: 'Working Professional',
    instagram: '',
    portfolioUrl: '',
    portfolioType: 'instagram',
    drivePhotoId: '',
    driveLogoId: '',
    cardImage: '/assets/careers/students/st-01.webp',
    cardPreset: 'gold',
  });

  // 2. Program (Course) Modal
  const [programModalOpen, setProgramModalOpen] = useState(false);
  const [editingProgram, setEditingProgram] = useState<Program | null>(null);
  const [programForm, setProgramForm] = useState<Omit<Program, 'id'>>({
    name: '',
    duration: '1 Year',
    badge: 'Flagship · 100% Placement Assurance',
    modulesCount: '7 Core Modules',
    description: '',
    featured: false,
    price: '₹ 1,49,825/-',
    installments: 'Flexible installments available',
    modules: [],
    highlights: [],
    category: 'Flagship',
    track: 'flagship',
    certification: 'MESC under NSDC + Lenor Academy Certificate',
    eligibility: 'Plus Two / 10th Pass',
    batchSize: 'Max 28–30 students',
    softwareCount: '8+ Softwares',
  });
  const [programModulesText, setProgramModulesText] = useState('');
  const [programHighlightsText, setProgramHighlightsText] = useState('');

  // 3. Mentor Modal
  const [mentorModalOpen, setMentorModalOpen] = useState(false);
  const [editingMentor, setEditingMentor] = useState<FacultyMentor | null>(null);
  const [mentorForm, setMentorForm] = useState<Omit<FacultyMentor, 'id'>>({
    name: '',
    designation: 'Senior Mentor - Cinematography',
    experience: '6 Years Experience',
    badge: 'Senior Faculty',
    specialisations: [],
    specialisationText: '',
    tools: [],
    quote: '',
    image: '/assets/mentors/jibin-m.jpg',
  });
  const [mentorSpecsText, setMentorSpecsText] = useState('');
  const [mentorToolsText, setMentorToolsText] = useState('');

  // 4. Event Modal
  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);
  const [eventForm, setEventForm] = useState<Omit<EventItem, 'id'>>({
    brand: '',
    title: '',
    category: 'Workshops',
    date: 'Upcoming Batch 2027',
    time: '10:00 AM – 04:00 PM',
    venue: 'Makkaraparamba Main Campus',
    description: '',
    image: '/assets/events/fashion-photography-masterclass.webp',
    status: 'Upcoming',
    registrationOpen: true,
    buttonText: 'Register Free',
    spotsLeft: 25,
  });

  // 5. Success Story Modal
  const [storyModalOpen, setStoryModalOpen] = useState(false);
  const [editingStory, setEditingStory] = useState<SuccessStory | null>(null);
  const [storyForm, setStoryForm] = useState<Omit<SuccessStory, 'id'>>({
    studentName: '',
    category: 'Photography',
    course: '1-Year Media Master Programme',
    batch: 'Batch 2024',
    quote: '',
    joinedYear: '2023',
    learnedModule: 'Advanced Lighting & Cinematography',
    currentRole: 'Commercial Photographer',
    currentCompany: 'Studio Lenor',
    location: 'Kerala, India',
    image: '/assets/careers/students/st-01.webp',
    imageAlt: '',
    detailedStory: '',
    instagram: '',
  });

  // 6. Blog Post Modal
  const [blogModalOpen, setBlogModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [blogForm, setBlogForm] = useState<Omit<BlogPost, 'id'>>({
    title: '',
    category: 'Photography',
    readTime: '4 min read',
    date: 'Nov 2027',
    summary: '',
    author: 'Lenor Faculty',
    authorRole: 'Senior Department Head',
    image: '/assets/events/fashion-photography-masterclass.webp',
    imageAlt: '',
    featured: false,
    content: [],
  });
  const [blogContentText, setBlogContentText] = useState('');

  // 7. Campaign Modal
  const [campaignModalOpen, setCampaignModalOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<CampaignItem | null>(null);
  const [campaignForm, setCampaignForm] = useState<Omit<CampaignItem, 'id'>>({
    title: '',
    description: '',
    date: 'Dec 2027',
    badge: 'Upcoming',
    status: 'Upcoming',
    buttonText: 'Learn More',
    image: '/assets/campaigns/studio-lighting-blitz.webp',
  });

  // 8. Job Opening Modal
  const [jobModalOpen, setJobModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<JobOpening | null>(null);
  const [jobForm, setJobForm] = useState<Omit<JobOpening, 'id'>>({
    title: '',
    craft: 'Cinematography',
    type: 'Full-Time · On-Campus',
    location: 'Makkaraparamba, Malappuram',
    description: '',
    requirements: [],
  });
  const [jobReqsText, setJobReqsText] = useState('');

  // 9. Gallery Modal
  const [galleryModalOpen, setGalleryModalOpen] = useState(false);
  const [galleryForm, setGalleryForm] = useState<Omit<PastEventGalleryItem, 'id'>>({
    title: '',
    category: 'Onam Celebration',
    categoryLabel: 'Campus Celebration',
    image: '',
    caption: '',
    dateBadge: 'Batch 2025',
    aspect: 'landscape',
  });

  // 10. Poster Modal
  const [posterModalOpen, setPosterModalOpen] = useState(false);
  const [posterForm, setPosterForm] = useState<Omit<PlacementPoster, 'id'>>({
    name: '',
    role: '',
    company: '',
    category: 'Videography',
    type: 'Placed',
    location: 'Kerala, India',
    isGulf: false,
    posterImage: '',
    highlight: '',
    instagram: '',
  });

  // 11. Equipment Modal
  const [equipmentModalOpen, setEquipmentModalOpen] = useState(false);
  const [editingEquipment, setEditingEquipment] = useState<EquipmentItem | null>(null);
  const [equipmentForm, setEquipmentForm] = useState<Omit<EquipmentItem, 'id'>>({
    section: 'camera',
    name: '',
    brand: 'Sony',
    model: '',
    category: 'Mirrorless Camera',
    badge: '',
    quantity: 1,
  });

  // 12. FAQ Modal
  const [faqModalOpen, setFaqModalOpen] = useState(false);
  const [editingFaq, setEditingFaq] = useState<FAQItem | null>(null);
  const [faqForm, setFaqForm] = useState<Omit<FAQItem, 'id'>>({
    question: '',
    answer: '',
    category: 'Courses & Eligibility',
  });

  // 13. Student Video Story Modal
  const [storyVideoModalOpen, setStoryVideoModalOpen] = useState(false);
  const [editingStoryVideo, setEditingStoryVideo] = useState<StoryVideoItem | null>(null);
  const [storyVideoForm, setStoryVideoForm] = useState<Omit<StoryVideoItem, 'id'>>({
    studentName: '',
    roleOrBatch: 'Media Master Programme',
    description: '',
    instagramHandle: '@',
    instagramUrl: '',
    videoUrl: '',
    posterUrl: '',
  });

  // --------------------------------------------------------------------------
  // Auth listener
  // --------------------------------------------------------------------------
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setAuthLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setAuthLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  // --------------------------------------------------------------------------
  // Data Loader
  // --------------------------------------------------------------------------
  const loadAllData = async () => {
    setLoadingData(true);
    try {
      const [st, ev, sc, gl, po, pr, me, bl, ca, jo, eq, fq, sv, enr] = await Promise.all([
        fetchPlacedStudents(),
        fetchEvents(),
        fetchSuccessStories(),
        fetchPastEventsGallery(),
        fetchPlacementPosters(),
        fetchPrograms(),
        fetchMentors(),
        fetchBlogPosts(),
        fetchCampaigns(),
        fetchJobOpenings(),
        fetchEquipments(),
        fetchFaqs(),
        fetchStoryVideos(),
        getEnrolments(),
      ]);
      setStudents(st);
      setEvents(ev);
      setStories(sc);
      setGallery(gl);
      setPosters(po);
      setPrograms(pr);
      setMentors(me);
      setBlogs(bl);
      setCampaigns(ca);
      setJobs(jo);
      setEquipments(eq);
      setFaqs(fq);
      setStoryVideos(sv);
      setEnrolments(enr);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!isSupabaseConfigured()) {
      setAuthError('Supabase is not configured yet in .env file.');
      return;
    }

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password.trim(),
      });
      if (error) throw error;
    } catch (err: any) {
      setAuthError(err.message || 'Failed to sign in');
    }
  };

  const handleLogout = async () => {
    if (isSupabaseConfigured()) {
      await supabase.auth.signOut();
    }
    setSession(null);
  };

  const notify = (text: string, type: 'success' | 'error' = 'success') => {
    setOperationMsg({ text, type });
    setTimeout(() => setOperationMsg(null), 5000);
  };

  const handleSeedData = async () => {
    if (!window.confirm('Import all initial academy data (10 courses, 8 mentors, blogs, campaigns, jobs, equipments, FAQs, story videos, students) into Supabase?')) return;
    setSeeding(true);
    try {
      const counts = await seedInitialDataToSupabase();
      notify(`Successfully imported: ${counts.programs} courses, ${counts.mentors} mentors, ${counts.blogs} blogs, ${counts.campaigns} campaigns, ${counts.jobs} jobs, ${counts.equipments} equipments, ${counts.faqs} FAQs, ${counts.storyVideos} story videos, ${counts.students} students!`);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Import failed', 'error');
    } finally {
      setSeeding(false);
    }
  };

  // Upload handler
  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    folder: 'students' | 'events' | 'gallery' | 'stories' | 'posters' | 'mentors' | 'blogs' | 'campaigns' | 'story-videos',
    onSuccess: (url: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!isSupabaseConfigured()) {
      notify('Supabase is not configured. Please enter URL directly.', 'error');
      return;
    }

    setUploadingImage(true);
    try {
      const url = await uploadMediaFile(file, folder);
      onSuccess(url);
      notify('Image uploaded successfully to Supabase Storage!');
    } catch (err: any) {
      notify(err.message || 'Failed to upload image', 'error');
    } finally {
      setUploadingImage(false);
    }
  };

  // --------------------------------------------------------------------------
  // 1. Students Handlers
  // --------------------------------------------------------------------------
  const handleOpenStudentModal = (student?: PlacedStudent) => {
    if (student) {
      setEditingStudent(student);
      setStudentForm({ ...student });
    } else {
      setEditingStudent(null);
      setStudentForm({
        name: '',
        role: '',
        company: '',
        category: 'Photography',
        location: 'Kerala, India',
        batch: 'MMP 105',
        careerStatus: 'Working Professional',
        instagram: '',
        portfolioUrl: '',
        portfolioType: 'instagram',
        drivePhotoId: '',
        driveLogoId: '',
        cardImage: '/assets/careers/students/st-01.webp',
        cardPreset: 'gold',
      });
    }
    setStudentModalOpen(true);
  };

  const handleSaveStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingStudent) {
        await updatePlacedStudent(editingStudent.id, studentForm);
        notify(`Updated card for ${studentForm.name}`);
      } else {
        await addPlacedStudent(studentForm);
        notify(`Added new card for ${studentForm.name}`);
      }
      setStudentModalOpen(false);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Operation failed', 'error');
    }
  };

  const handleDeleteStudent = async (student: PlacedStudent) => {
    if (!window.confirm(`Delete ${student.name}'s card?`)) return;
    try {
      await deletePlacedStudent(student.id);
      notify(`Deleted card for ${student.name}`);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Delete failed', 'error');
    }
  };

  // --------------------------------------------------------------------------
  // 2. Program (Course) Handlers
  // --------------------------------------------------------------------------
  const handleOpenProgramModal = (prog?: Program) => {
    if (prog) {
      setEditingProgram(prog);
      setProgramForm({ ...prog });
      setProgramModulesText(prog.modules?.join('\n') || '');
      setProgramHighlightsText(prog.highlights?.join('\n') || '');
    } else {
      setEditingProgram(null);
      setProgramForm({
        name: '',
        duration: '1 Year',
        badge: 'Flagship · 100% Placement Assurance',
        modulesCount: '7 Core Modules',
        description: '',
        featured: false,
        price: '₹ 1,49,825/-',
        installments: 'Flexible installment options available',
        modules: [],
        highlights: [],
        category: 'Flagship',
        track: 'flagship',
        certification: 'MESC under NSDC + Lenor Academy Certificate',
        eligibility: 'Plus Two / 10th Pass',
        batchSize: 'Max 28–30 students',
        softwareCount: '8+ Softwares',
      });
      setProgramModulesText('');
      setProgramHighlightsText('');
    }
    setProgramModalOpen(true);
  };

  const handleSaveProgram = async (e: React.FormEvent) => {
    e.preventDefault();
    const modules = programModulesText
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean);
    const highlights = programHighlightsText
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean);

    const payload = {
      ...programForm,
      modules,
      highlights,
    };

    try {
      if (editingProgram) {
        await updateProgram(editingProgram.id, payload);
        notify(`Updated course "${payload.name}"`);
      } else {
        await addProgram(payload);
        notify(`Added new course "${payload.name}"`);
      }
      setProgramModalOpen(false);
      loadAllData();
    } catch (err: any) {
      const msg = String(err?.message || 'Save course failed');
      if (msg.includes('schema cache') || msg.includes('does not exist')) {
        notify('The "programs" table is not created in Supabase yet. Open "Setup & SQL" tab, copy the SQL, and run it in Supabase SQL Editor.', 'error');
      } else {
        notify(msg, 'error');
      }
    }
  };

  const handleDeleteProgram = async (prog: Program) => {
    if (!window.confirm(`Delete course "${prog.name}"?`)) return;
    try {
      await deleteProgram(prog.id);
      notify(`Deleted course "${prog.name}"`);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Delete course failed', 'error');
    }
  };

  // --------------------------------------------------------------------------
  // 3. Mentors Handlers
  // --------------------------------------------------------------------------
  const handleOpenMentorModal = (mentor?: FacultyMentor) => {
    if (mentor) {
      setEditingMentor(mentor);
      setMentorForm({ ...mentor });
      setMentorSpecsText(mentor.specialisations?.join('\n') || '');
      setMentorToolsText(mentor.tools?.join(', ') || '');
    } else {
      setEditingMentor(null);
      setMentorForm({
        name: '',
        designation: 'Senior Faculty - Cinematography',
        experience: '6 Years Experience',
        badge: 'Head of Department',
        specialisations: [],
        specialisationText: '',
        tools: [],
        quote: '',
        image: '/assets/mentors/jibin-m.jpg',
      });
      setMentorSpecsText('');
      setMentorToolsText('');
    }
    setMentorModalOpen(true);
  };

  const handleSaveMentor = async (e: React.FormEvent) => {
    e.preventDefault();
    const specialisations = mentorSpecsText
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean);
    const tools = mentorToolsText
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    const payload = {
      ...mentorForm,
      specialisations,
      tools,
    };

    try {
      if (editingMentor) {
        await updateMentor(editingMentor.id, payload);
        notify(`Updated mentor profile for ${payload.name}`);
      } else {
        await addMentor(payload);
        notify(`Added mentor profile for ${payload.name}`);
      }
      setMentorModalOpen(false);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Save mentor failed', 'error');
    }
  };

  const handleDeleteMentor = async (mentor: FacultyMentor) => {
    if (!window.confirm(`Delete mentor profile for ${mentor.name}?`)) return;
    try {
      await deleteMentor(mentor.id);
      notify(`Deleted mentor profile for ${mentor.name}`);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Delete failed', 'error');
    }
  };

  // --------------------------------------------------------------------------
  // 4. Events Handlers
  // --------------------------------------------------------------------------
  const handleOpenEventModal = (event?: EventItem) => {
    if (event) {
      setEditingEvent(event);
      setEventForm({ ...event });
    } else {
      setEditingEvent(null);
      setEventForm({
        brand: '',
        title: '',
        category: 'Workshops',
        date: 'Upcoming Batch 2027',
        time: '10:00 AM – 04:00 PM',
        venue: 'Makkaraparamba Main Campus',
        description: '',
        image: '/assets/events/fashion-photography-masterclass.webp',
        status: 'Upcoming',
        registrationOpen: true,
        buttonText: 'Register Free',
        spotsLeft: 25,
      });
    }
    setEventModalOpen(true);
  };

  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingEvent) {
        await updateEvent(editingEvent.id, eventForm);
        notify(`Updated event "${eventForm.title}"`);
      } else {
        await addEvent(eventForm);
        notify(`Added event "${eventForm.title}"`);
      }
      setEventModalOpen(false);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Save event failed', 'error');
    }
  };

  const handleDeleteEvent = async (event: EventItem) => {
    if (!window.confirm(`Delete event "${event.title}"?`)) return;
    try {
      await deleteEvent(event.id);
      notify(`Deleted event "${event.title}"`);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Delete event failed', 'error');
    }
  };

  // --------------------------------------------------------------------------
  // 5. Success Stories Handlers
  // --------------------------------------------------------------------------
  const handleOpenStoryModal = (story?: SuccessStory) => {
    if (story) {
      setEditingStory(story);
      setStoryForm({ ...story });
    } else {
      setEditingStory(null);
      setStoryForm({
        studentName: '',
        category: 'Photography',
        course: '1-Year Media Master Programme',
        batch: 'Batch 2024',
        quote: '',
        joinedYear: '2023',
        learnedModule: 'Cinematography & Lighting',
        currentRole: 'Commercial Photographer',
        currentCompany: 'Studio Productions',
        location: 'Kerala, India',
        image: '/assets/careers/students/st-01.webp',
        imageAlt: '',
        detailedStory: '',
        instagram: '',
      });
    }
    setStoryModalOpen(true);
  };

  const handleSaveStory = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingStory) {
        await updateSuccessStory(editingStory.id, storyForm);
        notify(`Updated story for ${storyForm.studentName}`);
      } else {
        await addSuccessStory(storyForm);
        notify(`Added story for ${storyForm.studentName}`);
      }
      setStoryModalOpen(false);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Save story failed', 'error');
    }
  };

  const handleDeleteStory = async (story: SuccessStory) => {
    if (!window.confirm(`Delete story for ${story.studentName}?`)) return;
    try {
      await deleteSuccessStory(story.id);
      notify(`Deleted story for ${story.studentName}`);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Delete failed', 'error');
    }
  };

  // --------------------------------------------------------------------------
  // 6. Blog Posts Handlers
  // --------------------------------------------------------------------------
  const handleOpenBlogModal = (blog?: BlogPost) => {
    if (blog) {
      setEditingBlog(blog);
      setBlogForm({ ...blog });
      setBlogContentText(blog.content?.join('\n\n') || '');
    } else {
      setEditingBlog(null);
      setBlogForm({
        title: '',
        category: 'Photography',
        readTime: '4 min read',
        date: 'Nov 2027',
        summary: '',
        author: 'Faculty Team',
        authorRole: 'Lenor Academy Faculty',
        image: '/assets/events/fashion-photography-masterclass.webp',
        imageAlt: '',
        featured: false,
        content: [],
      });
      setBlogContentText('');
    }
    setBlogModalOpen(true);
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    const content = blogContentText
      .split('\n\n')
      .map(p => p.trim())
      .filter(Boolean);

    const payload = {
      ...blogForm,
      content,
    };

    try {
      if (editingBlog) {
        await updateBlogPost(editingBlog.id, payload);
        notify(`Updated blog "${payload.title}"`);
      } else {
        await addBlogPost(payload);
        notify(`Added blog "${payload.title}"`);
      }
      setBlogModalOpen(false);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Save blog failed', 'error');
    }
  };

  const handleDeleteBlog = async (blog: BlogPost) => {
    if (!window.confirm(`Delete blog post "${blog.title}"?`)) return;
    try {
      await deleteBlogPost(blog.id);
      notify(`Deleted blog "${blog.title}"`);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Delete failed', 'error');
    }
  };

  // --------------------------------------------------------------------------
  // 7. Campaigns Handlers
  // --------------------------------------------------------------------------
  const handleOpenCampaignModal = (camp?: CampaignItem) => {
    if (camp) {
      setEditingCampaign(camp);
      setCampaignForm({ ...camp });
    } else {
      setEditingCampaign(null);
      setCampaignForm({
        title: '',
        description: '',
        date: 'Dec 2027',
        badge: 'Upcoming',
        status: 'Upcoming',
        buttonText: 'Learn More',
        image: '/assets/campaigns/studio-lighting-blitz.webp',
      });
    }
    setCampaignModalOpen(true);
  };

  const handleSaveCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingCampaign) {
        await updateCampaign(editingCampaign.id, campaignForm);
        notify(`Updated campaign "${campaignForm.title}"`);
      } else {
        await addCampaign(campaignForm);
        notify(`Added campaign "${campaignForm.title}"`);
      }
      setCampaignModalOpen(false);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Save campaign failed', 'error');
    }
  };

  const handleDeleteCampaign = async (camp: CampaignItem) => {
    if (!window.confirm(`Delete campaign "${camp.title}"?`)) return;
    try {
      await deleteCampaign(camp.id);
      notify(`Deleted campaign "${camp.title}"`);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Delete failed', 'error');
    }
  };

  // --------------------------------------------------------------------------
  // 8. Job Openings Handlers
  // --------------------------------------------------------------------------
  const handleOpenJobModal = (job?: JobOpening) => {
    if (job) {
      setEditingJob(job);
      setJobForm({ ...job });
      setJobReqsText(job.requirements?.join('\n') || '');
    } else {
      setEditingJob(null);
      setJobForm({
        title: '',
        craft: 'Cinematography',
        type: 'Full-Time · On-Campus',
        location: 'Makkaraparamba, Malappuram',
        description: '',
        requirements: [],
      });
      setJobReqsText('');
    }
    setJobModalOpen(true);
  };

  const handleSaveJob = async (e: React.FormEvent) => {
    e.preventDefault();
    const requirements = jobReqsText
      .split('\n')
      .map(r => r.trim())
      .filter(Boolean);

    const payload = {
      ...jobForm,
      requirements,
    };

    try {
      if (editingJob) {
        await updateJobOpening(editingJob.id, payload);
        notify(`Updated job opening "${payload.title}"`);
      } else {
        await addJobOpening(payload);
        notify(`Added job opening "${payload.title}"`);
      }
      setJobModalOpen(false);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Save job opening failed', 'error');
    }
  };

  const handleDeleteJob = async (job: JobOpening) => {
    if (!window.confirm(`Delete job opening "${job.title}"?`)) return;
    try {
      await deleteJobOpening(job.id);
      notify(`Deleted job opening "${job.title}"`);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Delete failed', 'error');
    }
  };

  // --------------------------------------------------------------------------
  // 8b. Equipments Handlers
  // --------------------------------------------------------------------------
  const EQUIPMENT_SECTION_LABELS: Record<EquipmentSection, string> = {
    camera: 'Camera Bodies',
    lens: 'Prime & Zoom Lenses',
    studio: 'Studio Lighting & Grip',
    product_lab: 'Product Lab & FX Staging',
  };

  const EQUIPMENT_CATEGORY_PRESETS: Record<EquipmentSection, string[]> = {
    camera: ['Mirrorless Camera', 'Cinema Mirrorless', 'APS-C Camera', 'Vlog & Creator Camera', 'DSLR Camera'],
    lens: ['Standard Prime', 'Portrait Prime', 'Wide Prime', 'Cine Prime', 'Telephoto Zoom', 'Standard Zoom'],
    studio: ['Strobes & Flash', 'Continuous Light', 'Modifiers & Shapers', 'Grip & Support', 'Backdrops & Surfaces'],
    product_lab: ['Tripods & Support', 'Modifiers & Diffusers', 'Tabletop Backdrops', 'Staging, Grip & FX'],
  };

  const handleOpenEquipmentModal = (eq?: EquipmentItem) => {
    if (eq) {
      setEditingEquipment(eq);
      setEquipmentForm({
        section: eq.section,
        name: eq.name,
        brand: eq.brand || '',
        model: eq.model || '',
        category: eq.category || '',
        badge: eq.badge || '',
        quantity: eq.quantity || 1,
        sortOrder: eq.sortOrder,
      });
    } else {
      const defaultSection: EquipmentSection = equipmentSectionFilter === 'all' ? 'camera' : equipmentSectionFilter;
      setEditingEquipment(null);
      setEquipmentForm({
        section: defaultSection,
        name: '',
        brand: defaultSection === 'camera' ? 'Sony' : defaultSection === 'lens' ? 'Nikkor Z' : defaultSection === 'studio' ? 'Godox' : 'Digitek',
        model: '',
        category: EQUIPMENT_CATEGORY_PRESETS[defaultSection][0],
        badge: '',
        quantity: 1,
      });
    }
    setEquipmentModalOpen(true);
  };

  const handleSaveEquipment = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: Omit<EquipmentItem, 'id'> = {
      ...equipmentForm,
      name: equipmentForm.name.trim(),
      brand: equipmentForm.brand.trim(),
      model: equipmentForm.model?.trim() || '',
      category: equipmentForm.category.trim(),
      badge: equipmentForm.badge?.trim() || '',
      quantity: Math.max(0, Number(equipmentForm.quantity) || 1),
    };

    try {
      if (editingEquipment) {
        await updateEquipment(editingEquipment.id, payload);
        notify(`Updated "${payload.name}"`);
      } else {
        await addEquipment(payload);
        notify(`Added equipment "${payload.name}"`);
      }
      setEquipmentModalOpen(false);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Save equipment failed', 'error');
    }
  };

  const handleDeleteEquipment = async (eq: EquipmentItem) => {
    if (!window.confirm(`Delete equipment "${eq.name}" (${eq.quantity} units)?`)) return;
    try {
      await deleteEquipment(eq.id);
      notify(`Deleted equipment "${eq.name}"`);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Delete failed', 'error');
    }
  };

  // --------------------------------------------------------------------------
  // 8c. FAQs Handlers
  // --------------------------------------------------------------------------
  const FAQ_CATEGORY_PRESETS = [
    'Campuses & Travel',
    'Equipment & Labs',
    'Courses & Eligibility',
    'Placement & Career',
    'Fees & EMI',
    'Hostel & Food',
  ];

  const handleOpenFaqModal = (faq?: FAQItem) => {
    if (faq) {
      setEditingFaq(faq);
      setFaqForm({
        question: faq.question,
        answer: faq.answer,
        category: faq.category || 'Courses & Eligibility',
        sortOrder: faq.sortOrder,
      });
    } else {
      setEditingFaq(null);
      setFaqForm({
        question: '',
        answer: '',
        category: faqCategoryFilter === 'All' ? 'Courses & Eligibility' : faqCategoryFilter,
      });
    }
    setFaqModalOpen(true);
  };

  const handleSaveFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: Omit<FAQItem, 'id'> = {
      ...faqForm,
      question: faqForm.question.trim(),
      answer: faqForm.answer.trim(),
      category: faqForm.category.trim() || 'Courses & Eligibility',
    };

    try {
      if (editingFaq) {
        await updateFaq(editingFaq.id, payload);
        notify(`Updated FAQ "${payload.question.slice(0, 40)}..."`);
      } else {
        await addFaq(payload);
        notify(`Added FAQ "${payload.question.slice(0, 40)}..."`);
      }
      setFaqModalOpen(false);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Save FAQ failed', 'error');
    }
  };

  const handleDeleteFaq = async (faq: FAQItem) => {
    if (!canDelete) return;
    if (!window.confirm(`Delete FAQ "${faq.question}"?`)) return;
    try {
      await deleteFaq(faq.id);
      notify('Deleted FAQ');
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Delete failed', 'error');
    }
  };

  // --------------------------------------------------------------------------
  // 8d. Student Video Stories Handlers
  // --------------------------------------------------------------------------
  const handleOpenStoryVideoModal = (sv?: StoryVideoItem) => {
    if (sv) {
      setEditingStoryVideo(sv);
      setStoryVideoForm({
        studentName: sv.studentName,
        roleOrBatch: sv.roleOrBatch || '',
        description: sv.description || '',
        instagramHandle: sv.instagramHandle || '',
        instagramUrl: sv.instagramUrl || '',
        videoUrl: sv.videoUrl,
        posterUrl: sv.posterUrl || '',
        sortOrder: sv.sortOrder,
      });
    } else {
      setEditingStoryVideo(null);
      setStoryVideoForm({
        studentName: '',
        roleOrBatch: 'Media Master Programme',
        description: '',
        instagramHandle: '@',
        instagramUrl: '',
        videoUrl: '',
        posterUrl: '',
      });
    }
    setStoryVideoModalOpen(true);
  };

  const handleSaveStoryVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    const rawHandle = storyVideoForm.instagramHandle.trim();
    const cleanHandle = rawHandle ? (rawHandle.startsWith('@') ? rawHandle : `@${rawHandle}`) : '@lenoracademy';
    const payload: Omit<StoryVideoItem, 'id'> = {
      ...storyVideoForm,
      studentName: storyVideoForm.studentName.trim(),
      roleOrBatch: storyVideoForm.roleOrBatch?.trim() || '',
      description: storyVideoForm.description.trim(),
      instagramHandle: cleanHandle,
      instagramUrl:
        storyVideoForm.instagramUrl?.trim() ||
        `https://instagram.com/${cleanHandle.replace(/^@/, '')}`,
      videoUrl: storyVideoForm.videoUrl.trim(),
      posterUrl: storyVideoForm.posterUrl?.trim() || '',
    };

    try {
      if (editingStoryVideo) {
        await updateStoryVideo(editingStoryVideo.id, payload);
        notify(`Updated story video "${payload.studentName}"`);
      } else {
        await addStoryVideo(payload);
        notify(`Added story video "${payload.studentName}"`);
      }
      setStoryVideoModalOpen(false);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Save story video failed', 'error');
    }
  };

  const handleDeleteStoryVideo = async (sv: StoryVideoItem) => {
    if (!canDelete) return;
    if (!window.confirm(`Delete video story "${sv.studentName}"?`)) return;
    try {
      await deleteStoryVideo(sv.id);
      notify(`Deleted video story "${sv.studentName}"`);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Delete failed', 'error');
    }
  };

  // --------------------------------------------------------------------------
  // 9. Gallery Handlers
  // --------------------------------------------------------------------------
  const handleSaveGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addPastEventGalleryItem(galleryForm);
      notify(`Added gallery photo "${galleryForm.title}"`);
      setGalleryModalOpen(false);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Failed to add photo', 'error');
    }
  };

  const handleDeleteGallery = async (item: PastEventGalleryItem) => {
    if (!window.confirm(`Delete photo "${item.title}"?`)) return;
    try {
      await deletePastEventGalleryItem(item.id);
      notify(`Deleted photo`);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Failed to delete photo', 'error');
    }
  };

  // --------------------------------------------------------------------------
  // 10. Posters Handlers
  // --------------------------------------------------------------------------
  const handleSavePoster = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addPlacementPoster(posterForm);
      notify(`Added placement flyer for ${posterForm.name}`);
      setPosterModalOpen(false);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Failed to add flyer', 'error');
    }
  };

  const handleDeletePoster = async (poster: PlacementPoster) => {
    if (!window.confirm(`Delete flyer for ${poster.name}?`)) return;
    try {
      await deletePlacementPoster(poster.id);
      notify(`Deleted flyer`);
      loadAllData();
    } catch (err: any) {
      notify(err.message || 'Failed to delete flyer', 'error');
    }
  };

  // Auth Guard & Role Check
  const isAuthenticated = !!session;
  const userRole = String(session?.user?.app_metadata?.role || 'admin').toLowerCase();
  const isAddOnlyRole = ['editor', 'add_only', 'contributor', 'staff'].includes(userRole);
  const canDelete = !isAddOnlyRole;

  if (authLoading) {
    return (
      <div className="h-[100dvh] overflow-hidden bg-black flex items-center justify-center text-white">
        <RefreshCw className="w-8 h-8 animate-spin text-white/50" />
      </div>
    );
  }

  // LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <div className="h-[100dvh] overflow-hidden bg-black text-white flex flex-col justify-center items-center px-4 pt-14 pb-4">
        <div className="w-full max-w-md max-h-[calc(100dvh-5rem)] overflow-y-auto no-scrollbar p-6 sm:p-7 rounded-3xl bg-neutral-950 border border-neutral-800 shadow-2xl space-y-4">
          <div className="text-center space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-neutral-300 text-xs font-mono">
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              <span>Lenor Control Center</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">Admin Login</h1>
            <p className="text-xs text-neutral-400">
              Sign in with your Supabase credentials to manage courses, mentors, cards, events &amp; careers.
            </p>
          </div>

          <div className={`p-2.5 rounded-xl border text-xs flex items-center gap-2.5 ${
            isSupabaseConfigured() 
              ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300' 
              : 'bg-amber-950/40 border-amber-500/30 text-amber-300'
          }`}>
            <Database className="w-4 h-4 shrink-0" />
            <span>
              {isSupabaseConfigured() 
                ? 'Supabase backend is configured and ready.' 
                : 'Supabase credentials not detected in .env file.'}
            </span>
          </div>

          {authError && (
            <div className="p-3 rounded-xl bg-red-950/50 border border-red-500/30 text-red-300 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-3">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-1">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@lenoracademy.com"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-white transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-white transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-white text-black font-extrabold uppercase tracking-wider text-sm hover:bg-neutral-200 transition-colors shadow-lg cursor-pointer"
            >
              Sign In to Admin
            </button>
          </form>

          <div className="text-center pt-1">
            <Link to="/" className="text-xs text-neutral-500 hover:text-white transition-colors">
              &larr; Back to Lenor Academy website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // ADMIN DASHBOARD
  // --------------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-black text-white pt-12 pb-24">
      {/* Toast Notification */}
      {operationMsg && typeof document !== 'undefined' && createPortal(
        <div className={`fixed top-4 right-4 z-[9999] px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 text-sm font-medium border ${
          operationMsg.type === 'success'
            ? 'bg-emerald-950 text-emerald-200 border-emerald-500/40'
            : 'bg-red-950 text-red-200 border-red-500/40'
        }`}>
          {operationMsg.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertCircle className="w-4 h-4 text-red-400" />}
          <span>{operationMsg.text}</span>
          <button onClick={() => setOperationMsg(null)} className="ml-2 hover:opacity-75">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>,
        document.body
      )}

      {/* Header */}
      <header className="sticky top-12 z-40 bg-black/85 backdrop-blur-xl border-b border-neutral-800">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white text-black font-black flex items-center justify-center text-base">
              L
            </div>
            <div>
              <div className="text-sm font-black uppercase tracking-tight flex items-center gap-2">
                <span>Lenor Control Center</span>
                {isAddOnlyRole && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[10px] font-mono uppercase tracking-wider">
                    Add-Only Mode
                  </span>
                )}
              </div>
              <div className="text-[11px] text-neutral-400 font-mono">
                {isSupabaseConfigured() ? 'Supabase Connected' : 'Local Fallback Mode'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={loadAllData}
              disabled={loadingData}
              className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors cursor-pointer"
              title="Refresh Data"
            >
              <RefreshCw className={`w-4 h-4 ${loadingData ? 'animate-spin' : ''}`} />
            </button>

            <Link
              to="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs font-semibold text-neutral-300 hover:text-white hover:bg-neutral-800 transition-colors"
            >
              <span>View Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-950/40 border border-red-500/30 text-xs font-semibold text-red-300 hover:bg-red-900/60 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-8 space-y-8">
        
        {/* Top Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 flex flex-col justify-between">
            <div className="text-xs font-mono uppercase text-neutral-400 flex items-center justify-between">
              <span>Courses</span>
              <BookOpen className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <div className="text-2xl font-black text-white mt-2">{programs.length}</div>
          </div>

          <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 flex flex-col justify-between">
            <div className="text-xs font-mono uppercase text-neutral-400 flex items-center justify-between">
              <span>Mentors</span>
              <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <div className="text-2xl font-black text-white mt-2">{mentors.length}</div>
          </div>

          <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 flex flex-col justify-between">
            <div className="text-xs font-mono uppercase text-neutral-400 flex items-center justify-between">
              <span>Cards</span>
              <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
            </div>
            <div className="text-2xl font-black text-white mt-2">{students.length}</div>
          </div>

          <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 flex flex-col justify-between">
            <div className="text-xs font-mono uppercase text-neutral-400 flex items-center justify-between">
              <span>Events</span>
              <Calendar className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div className="text-2xl font-black text-white mt-2">{events.length}</div>
          </div>

          <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 flex flex-col justify-between">
            <div className="text-xs font-mono uppercase text-neutral-400 flex items-center justify-between">
              <span>Blogs</span>
              <FileText className="w-3.5 h-3.5 text-purple-400" />
            </div>
            <div className="text-2xl font-black text-white mt-2">{blogs.length}</div>
          </div>

          <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 flex flex-col justify-between">
            <div className="text-xs font-mono uppercase text-neutral-400 flex items-center justify-between">
              <span>Careers</span>
              <Briefcase className="w-3.5 h-3.5 text-rose-400" />
            </div>
            <div className="text-2xl font-black text-white mt-2">{jobs.length}</div>
          </div>
        </div>

        {/* Tab Buttons Bar */}
        <div className="flex flex-wrap items-center gap-2 border-b border-neutral-800 pb-4">
          <button
            onClick={() => setActiveTab('programs')}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'programs' ? 'bg-white text-black shadow-lg' : 'bg-neutral-900 text-neutral-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Courses ({programs.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('mentors')}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'mentors' ? 'bg-white text-black shadow-lg' : 'bg-neutral-900 text-neutral-400 hover:text-white'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Mentors ({mentors.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('students')}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'students' ? 'bg-white text-black shadow-lg' : 'bg-neutral-900 text-neutral-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Placement Cards ({students.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('events')}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'events' ? 'bg-white text-black shadow-lg' : 'bg-neutral-900 text-neutral-400 hover:text-white'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Events ({events.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('stories')}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'stories' ? 'bg-white text-black shadow-lg' : 'bg-neutral-900 text-neutral-400 hover:text-white'
            }`}
          >
            <Star className="w-3.5 h-3.5" />
            <span>Stories ({stories.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('story_videos')}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'story_videos' ? 'bg-white text-black shadow-lg' : 'bg-neutral-900 text-neutral-400 hover:text-white'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            <span>Story Videos ({storyVideos.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('blogs')}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'blogs' ? 'bg-white text-black shadow-lg' : 'bg-neutral-900 text-neutral-400 hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Blogs ({blogs.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('campaigns')}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'campaigns' ? 'bg-white text-black shadow-lg' : 'bg-neutral-900 text-neutral-400 hover:text-white'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Campaigns ({campaigns.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('jobs')}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'jobs' ? 'bg-white text-black shadow-lg' : 'bg-neutral-900 text-neutral-400 hover:text-white'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Careers ({jobs.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('equipments')}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'equipments' ? 'bg-white text-black shadow-lg' : 'bg-neutral-900 text-neutral-400 hover:text-white'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Equipments ({equipments.reduce((s, e) => s + e.quantity, 0)})</span>
          </button>

          <button
            onClick={() => setActiveTab('faqs')}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'faqs' ? 'bg-white text-black shadow-lg' : 'bg-neutral-900 text-neutral-400 hover:text-white'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>FAQs ({faqs.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('gallery')}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'gallery' ? 'bg-white text-black shadow-lg' : 'bg-neutral-900 text-neutral-400 hover:text-white'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Gallery ({gallery.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('posters')}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'posters' ? 'bg-white text-black shadow-lg' : 'bg-neutral-900 text-neutral-400 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Flyers ({posters.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('enrolments')}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'enrolments' ? 'bg-emerald-400 text-black shadow-lg' : 'bg-neutral-900 text-emerald-400 hover:text-white'
            }`}
          >
            <Inbox className="w-3.5 h-3.5" />
            <span>Enrolments ({enrolments.length})</span>
          </button>

          {canDelete && (
            <button
              onClick={() => setActiveTab('setup')}
              className={`ml-auto px-3.5 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'setup' ? 'bg-amber-400 text-black shadow-lg' : 'bg-neutral-900 text-neutral-400 hover:text-white'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>Setup &amp; SQL</span>
            </button>
          )}
        </div>

        {/* --------------------------------------------------------------------
            TAB: COURSES / PROGRAMMES
            -------------------------------------------------------------------- */}
        {activeTab === 'programs' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">Academic Programmes &amp; Courses</h2>
                <p className="text-xs text-neutral-400 mt-0.5">Manage course fees, durations, modules, and highlights.</p>
              </div>
              <button
                onClick={() => handleOpenProgramModal()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors cursor-pointer shadow-lg"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Course</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {programs.map((prog) => (
                <div key={prog.id} className="rounded-2xl border border-neutral-800 bg-neutral-950 p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/30 text-[10px] font-mono">
                        {prog.duration} · {prog.category}
                      </span>
                      <span className="text-sm font-black text-amber-400">{prog.price}</span>
                    </div>

                    <h3 className="text-lg font-bold text-white leading-snug">{prog.name}</h3>
                    <p className="text-xs text-neutral-400 line-clamp-2">{prog.description}</p>

                    <div className="pt-2 border-t border-neutral-900 space-y-1 text-[11px] text-neutral-300 font-mono">
                      <div>📋 {prog.modulesCount}</div>
                      <div>🎓 {prog.certification || 'Certified'}</div>
                      <div>👥 {prog.batchSize || 'Standard Batch'}</div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-neutral-500">{prog.id}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenProgramModal(prog)}
                        className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                        title="Edit Course"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      {canDelete && (
                        <button
                          onClick={() => handleDeleteProgram(prog)}
                          className="p-2 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-300 transition-colors cursor-pointer"
                          title="Delete Course"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --------------------------------------------------------------------
            TAB: FACULTY MENTORS
            -------------------------------------------------------------------- */}
        {activeTab === 'mentors' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">Faculty Mentors &amp; Department Heads</h2>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Drag cards or use the arrows to rearrange the exact display order on the website.
                  {savingMentorOrder && <span className="ml-2 text-amber-400 font-bold">Saving order...</span>}
                </p>
              </div>
              <button
                onClick={() => handleOpenMentorModal()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors cursor-pointer shadow-lg"
              >
                <Plus className="w-4 h-4" />
                <span>Add Mentor Profile</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mentors.map((mentor, idx) => {
                const moveMentor = async (fromIdx: number, toIdx: number) => {
                  if (toIdx < 0 || toIdx >= mentors.length || fromIdx === toIdx) return;
                  const next = [...mentors];
                  const [moved] = next.splice(fromIdx, 1);
                  next.splice(toIdx, 0, moved);
                  setMentors(next);
                  setSavingMentorOrder(true);
                  try {
                    await reorderMentors(next.map((m) => m.id));
                    notify('Updated faculty display order');
                  } catch (err: any) {
                    notify(err.message || 'Failed to save faculty order', 'error');
                  } finally {
                    setSavingMentorOrder(false);
                  }
                };

                return (
                  <div
                    key={mentor.id}
                    draggable
                    onDragStart={() => setDraggedMentorId(mentor.id)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={async () => {
                      if (!draggedMentorId || draggedMentorId === mentor.id) return;
                      const fromIdx = mentors.findIndex((m) => m.id === draggedMentorId);
                      setDraggedMentorId(null);
                      if (fromIdx !== -1) {
                        await moveMentor(fromIdx, idx);
                      }
                    }}
                    onDragEnd={() => setDraggedMentorId(null)}
                    className={`rounded-2xl border bg-neutral-950 p-6 flex flex-col justify-between space-y-4 transition-all ${
                      draggedMentorId === mentor.id
                        ? 'border-amber-400 opacity-60 scale-[0.98]'
                        : 'border-neutral-800 hover:border-neutral-700'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-neutral-900">
                        <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-400 cursor-grab active:cursor-grabbing">
                          <GripVertical className="w-3.5 h-3.5 text-neutral-500" />
                          <span>Position #{idx + 1}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={idx === 0 || savingMentorOrder}
                            onClick={() => moveMentor(idx, idx - 1)}
                            title="Move earlier"
                            className="p-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 disabled:opacity-30 text-neutral-300 hover:text-white transition-colors cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ArrowLeft className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === mentors.length - 1 || savingMentorOrder}
                            onClick={() => moveMentor(idx, idx + 1)}
                            title="Move later"
                            className="p-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 disabled:opacity-30 text-neutral-300 hover:text-white transition-colors cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <img
                          src={mentor.image}
                          alt={mentor.name}
                          className="w-16 h-20 object-cover rounded-xl bg-neutral-800 shrink-0 border border-neutral-700"
                        />
                        <div className="space-y-1">
                          <h3 className="font-bold text-white text-base leading-snug">{mentor.name}</h3>
                          <div className="text-xs text-neutral-400">{mentor.designation}</div>
                          <div className="text-xs text-amber-400 font-mono">{mentor.experience}</div>
                          <span className="inline-block px-2 py-0.5 rounded-md bg-white/10 text-[10px] text-neutral-300">
                            {mentor.badge}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-neutral-300 italic bg-neutral-900/60 p-3 rounded-xl border border-neutral-800/80">
                      &ldquo;{mentor.quote}&rdquo;
                    </p>

                    <div className="pt-2 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-500 font-mono">
                      <span className="truncate max-w-[160px]">{mentor.tools?.join(', ')}</span>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => handleOpenMentorModal(mentor)}
                          className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        {canDelete && (
                          <button
                            onClick={() => handleDeleteMentor(mentor)}
                            className="p-2 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-300 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* --------------------------------------------------------------------
            TAB: PLACED STUDENTS (HOLO CARDS)
            -------------------------------------------------------------------- */}
        {activeTab === 'students' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Search students by name, company, batch..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-white"
                />
              </div>

              <button
                onClick={() => handleOpenStudentModal()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors cursor-pointer shadow-lg"
              >
                <Plus className="w-4 h-4" />
                <span>Add Student Card</span>
              </button>
            </div>

            {/* Students Table */}
            <div className="flex items-center justify-between text-xs text-neutral-400">
              <span>
                Drag rows or use the arrows to rearrange how Placement Cards appear on the website.
                {savingStudentOrder && <span className="ml-2 text-amber-400 font-bold">Saving order...</span>}
              </span>
            </div>
            <div className="rounded-2xl border border-neutral-800 bg-neutral-950 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-neutral-900 text-neutral-400 text-xs font-mono uppercase tracking-wider border-b border-neutral-800">
                    <tr>
                      <th className="py-3 px-4">Order</th>
                      <th className="py-3 px-4">Student</th>
                      <th className="py-3 px-4">Role &amp; Company</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Batch</th>
                      <th className="py-3 px-4">Foil Preset</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-800/60">
                    {students.map((st, idx) => {
                      const moveStudent = async (fromIdx: number, toIdx: number) => {
                        if (toIdx < 0 || toIdx >= students.length || fromIdx === toIdx) return;
                        const next = [...students];
                        const [moved] = next.splice(fromIdx, 1);
                        next.splice(toIdx, 0, moved);
                        setStudents(next);
                        setSavingStudentOrder(true);
                        try {
                          await reorderPlacedStudents(next.map((item) => item.id));
                          notify('Updated placement card display order');
                        } catch (err: any) {
                          notify(err.message || 'Failed to save placement card order', 'error');
                        } finally {
                          setSavingStudentOrder(false);
                        }
                      };

                      return (
                        <tr
                          key={st.id}
                          draggable
                          onDragStart={() => setDraggedStudentId(st.id)}
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={async () => {
                            if (!draggedStudentId || draggedStudentId === st.id) return;
                            const fromIdx = students.findIndex((item) => item.id === draggedStudentId);
                            setDraggedStudentId(null);
                            if (fromIdx !== -1) {
                              await moveStudent(fromIdx, idx);
                            }
                          }}
                          onDragEnd={() => setDraggedStudentId(null)}
                          className={`hover:bg-neutral-900/40 transition-colors ${
                            draggedStudentId === st.id ? 'opacity-50 bg-neutral-900' : ''
                          }`}
                        >
                          <td className="py-3.5 px-4">
                            <div className="inline-flex items-center gap-1.5">
                              <GripVertical className="w-3.5 h-3.5 text-neutral-500 cursor-grab active:cursor-grabbing" />
                              <span className="font-mono text-xs font-bold text-amber-400 w-7">#{idx + 1}</span>
                              <button
                                type="button"
                                disabled={idx === 0 || savingStudentOrder}
                                onClick={() => moveStudent(idx, idx - 1)}
                                title="Move up"
                                className="p-1 rounded bg-neutral-900 hover:bg-neutral-800 disabled:opacity-30 text-neutral-300 hover:text-white cursor-pointer disabled:cursor-not-allowed"
                              >
                                <ArrowUp className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                disabled={idx === students.length - 1 || savingStudentOrder}
                                onClick={() => moveStudent(idx, idx + 1)}
                                title="Move down"
                                className="p-1 rounded bg-neutral-900 hover:bg-neutral-800 disabled:opacity-30 text-neutral-300 hover:text-white cursor-pointer disabled:cursor-not-allowed"
                              >
                                <ArrowDown className="w-3 h-3" />
                              </button>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={st.cardImage}
                                alt={st.name}
                                className="w-10 h-12 object-cover rounded-lg bg-neutral-800 border border-neutral-700"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src = '/assets/careers/students/st-01.webp';
                                }}
                              />
                              <div>
                                <div className="font-bold text-white">{st.name}</div>
                                <div className="text-xs text-neutral-400 font-mono">{st.id}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="text-white font-medium">{st.role}</div>
                            <div className="text-xs text-neutral-400">{st.company}</div>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="px-2.5 py-1 rounded-full bg-white/10 text-neutral-200 text-xs font-medium">
                              {st.category}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-mono text-xs text-neutral-300">{st.batch}</td>
                          <td className="py-3.5 px-4">
                            <span className="px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-mono uppercase">
                              {st.cardPreset}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                onClick={() => handleOpenStudentModal(st)}
                                className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                                title="Edit Card"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              {canDelete && (
                                <button
                                  onClick={() => handleDeleteStudent(st)}
                                  className="p-2 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-300 transition-colors cursor-pointer"
                                  title="Delete Card"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* --------------------------------------------------------------------
            TAB: EVENTS & WORKSHOPS
            -------------------------------------------------------------------- */}
        {activeTab === 'events' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold">Workshops, Camps &amp; Ceremonies</h2>
                <p className="text-xs text-neutral-400 mt-0.5">Manage live events displayed on the Events page.</p>
              </div>
              <button
                onClick={() => handleOpenEventModal()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors cursor-pointer shadow-lg"
              >
                <Plus className="w-4 h-4" />
                <span>Add Event</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((ev) => (
                <div key={ev.id} className="rounded-2xl border border-neutral-800 bg-neutral-950 p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/30 text-[11px] font-mono">
                        {ev.category}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono ${
                        ev.status === 'Upcoming' ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30' : 'bg-neutral-800 text-neutral-400'
                      }`}>
                        {ev.status}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white leading-snug">{ev.title}</h3>
                    <p className="text-xs text-neutral-400 line-clamp-2">{ev.description}</p>
                    
                    <div className="space-y-1 text-xs text-neutral-300 font-mono">
                      <div>📅 {ev.date} · {ev.time}</div>
                      <div>📍 {ev.venue}</div>
                      <div>👥 {ev.spotsLeft ?? 'Open'} Spots Remaining</div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-neutral-500">ID: {ev.id}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenEventModal(ev)}
                        className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      {canDelete && (
                        <button
                          onClick={() => handleDeleteEvent(ev)}
                          className="p-2 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-300 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --------------------------------------------------------------------
            TAB: SUCCESS STORIES
            -------------------------------------------------------------------- */}
        {activeTab === 'stories' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold">Graduate Success Stories</h2>
                <p className="text-xs text-neutral-400 mt-0.5">Alumni journeys featured on the Success Stories showcase.</p>
              </div>
              <button
                onClick={() => handleOpenStoryModal()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors cursor-pointer shadow-lg"
              >
                <Plus className="w-4 h-4" />
                <span>Add Success Story</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {stories.map((st) => (
                <div key={st.id} className="rounded-2xl border border-neutral-800 bg-neutral-950 p-5 flex flex-col justify-between space-y-4">
                  <div className="flex items-start gap-4">
                    <img
                      src={st.image}
                      alt={st.studentName}
                      className="w-16 h-20 object-cover rounded-xl bg-neutral-800 shrink-0 border border-neutral-700"
                    />
                    <div className="space-y-1">
                      <h3 className="font-bold text-white text-base leading-snug">{st.studentName}</h3>
                      <div className="text-xs text-neutral-400">{st.currentRole}</div>
                      <div className="text-xs text-amber-400 font-mono">@{st.currentCompany}</div>
                      <div className="text-[11px] text-neutral-500 font-mono">{st.batch} · {st.course}</div>
                    </div>
                  </div>

                  <p className="text-xs text-neutral-300 italic bg-neutral-900/60 p-3 rounded-xl border border-neutral-800/80">
                    &ldquo;{st.quote}&rdquo;
                  </p>

                  <div className="pt-2 flex items-center justify-between text-xs text-neutral-500 font-mono">
                    <span>{st.category}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenStoryModal(st)}
                        className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      {canDelete && (
                        <button
                          onClick={() => handleDeleteStory(st)}
                          className="p-2 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-300 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --------------------------------------------------------------------
            TAB: BLOG ARTICLES
            -------------------------------------------------------------------- */}
        {activeTab === 'blogs' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold">Studio Notes &amp; Blog Posts</h2>
                <p className="text-xs text-neutral-400 mt-0.5">Publish articles, craft advice, and guides for the Blog page.</p>
              </div>
              <button
                onClick={() => handleOpenBlogModal()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors cursor-pointer shadow-lg"
              >
                <Plus className="w-4 h-4" />
                <span>Write Blog Post</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogs.map((b) => (
                <div key={b.id} className="rounded-2xl border border-neutral-800 bg-neutral-950 p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/30 font-mono">
                        {b.category}
                      </span>
                      <span className="text-neutral-400 font-mono">{b.readTime}</span>
                    </div>

                    <h3 className="text-base font-bold text-white line-clamp-2">{b.title}</h3>
                    <p className="text-xs text-neutral-400 line-clamp-3">{b.summary}</p>
                    
                    <div className="text-[11px] text-neutral-400 font-mono pt-1">
                      By {b.author} · {b.date}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-neutral-800 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-neutral-500">{b.id}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenBlogModal(b)}
                        className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      {canDelete && (
                        <button
                          onClick={() => handleDeleteBlog(b)}
                          className="p-2 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-300 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --------------------------------------------------------------------
            TAB: CAMPAIGNS
            -------------------------------------------------------------------- */}
        {activeTab === 'campaigns' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold">Campaigns &amp; Special Camps</h2>
                <p className="text-xs text-neutral-400 mt-0.5">Outreach camps, open studio days, and retrospective showcases.</p>
              </div>
              <button
                onClick={() => handleOpenCampaignModal()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors cursor-pointer shadow-lg"
              >
                <Plus className="w-4 h-4" />
                <span>Add Campaign</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {campaigns.map((camp) => (
                <div key={camp.id} className="rounded-2xl border border-neutral-800 bg-neutral-950 p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] ${
                        camp.status === 'Upcoming' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-neutral-800 text-neutral-400'
                      }`}>
                        {camp.status}
                      </span>
                      <span className="text-neutral-400 font-mono">{camp.date}</span>
                    </div>

                    <h3 className="text-base font-bold text-white">{camp.title}</h3>
                    <p className="text-xs text-neutral-400 line-clamp-3">{camp.description}</p>
                  </div>

                  <div className="pt-3 border-t border-neutral-800 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-neutral-500">{camp.id}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenCampaignModal(camp)}
                        className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      {canDelete && (
                        <button
                          onClick={() => handleDeleteCampaign(camp)}
                          className="p-2 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-300 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --------------------------------------------------------------------
            TAB: CAREERS / JOB OPENINGS
            -------------------------------------------------------------------- */}
        {activeTab === 'jobs' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold">Faculty &amp; Staff Job Openings</h2>
                <p className="text-xs text-neutral-400 mt-0.5">Post career opportunities for faculty and instructors on the Careers page.</p>
              </div>
              <button
                onClick={() => handleOpenJobModal()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors cursor-pointer shadow-lg"
              >
                <Plus className="w-4 h-4" />
                <span>Post Job Opening</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.map((job) => (
                <div key={job.id} className="rounded-2xl border border-neutral-800 bg-neutral-950 p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="px-2.5 py-0.5 rounded-full bg-rose-500/15 text-rose-300 border border-rose-500/30 font-mono text-[10px]">
                        {job.craft}
                      </span>
                      <span className="text-neutral-400 font-mono text-[11px]">{job.type}</span>
                    </div>

                    <h3 className="text-base font-bold text-white">{job.title}</h3>
                    <div className="text-xs text-neutral-400 font-mono">📍 {job.location}</div>
                    <p className="text-xs text-neutral-300 line-clamp-3">{job.description}</p>
                  </div>

                  <div className="pt-3 border-t border-neutral-800 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-neutral-500">{job.requirements?.length || 0} reqs</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenJobModal(job)}
                        className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      {canDelete && (
                        <button
                          onClick={() => handleDeleteJob(job)}
                          className="p-2 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-300 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --------------------------------------------------------------------
            TAB: EQUIPMENTS & GEAR INVENTORY
            -------------------------------------------------------------------- */}
        {activeTab === 'equipments' && (() => {
          const totalUnits = equipments.reduce((sum, e) => sum + e.quantity, 0);
          const q = searchQuery.trim().toLowerCase();
          const filteredEquipments = equipments.filter((eq) => {
            if (equipmentSectionFilter !== 'all' && eq.section !== equipmentSectionFilter) return false;
            if (!q) return true;
            return (
              eq.name.toLowerCase().includes(q) ||
              eq.brand.toLowerCase().includes(q) ||
              (eq.model || '').toLowerCase().includes(q) ||
              eq.category.toLowerCase().includes(q) ||
              (eq.badge || '').toLowerCase().includes(q)
            );
          });

          const sectionTabs: { id: 'all' | EquipmentSection; label: string; count: number }[] = [
            { id: 'all', label: 'All Gear', count: totalUnits },
            { id: 'camera', label: 'Cameras', count: equipments.filter(e => e.section === 'camera').reduce((s, e) => s + e.quantity, 0) },
            { id: 'lens', label: 'Lenses', count: equipments.filter(e => e.section === 'lens').reduce((s, e) => s + e.quantity, 0) },
            { id: 'studio', label: 'Studio Lighting & Grip', count: equipments.filter(e => e.section === 'studio').reduce((s, e) => s + e.quantity, 0) },
            { id: 'product_lab', label: 'Product Lab & FX', count: equipments.filter(e => e.section === 'product_lab').reduce((s, e) => s + e.quantity, 0) },
          ];

          return (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-xl font-bold">Studio Equipments &amp; Gear Fleet</h2>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    Manage cameras, lenses, studio strobes, and product lab assets displayed on the Facilities page ({totalUnits} total units across {equipments.length} entries).
                  </p>
                </div>
                <button
                  onClick={() => handleOpenEquipmentModal()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors cursor-pointer shadow-lg shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Equipment</span>
                </button>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {sectionTabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setEquipmentSectionFilter(tab.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                        equipmentSectionFilter === tab.id
                          ? 'bg-amber-400 text-black font-bold shadow-sm'
                          : 'bg-neutral-900 text-neutral-300 border border-neutral-800 hover:border-neutral-600'
                      }`}
                    >
                      {tab.label} ({tab.count})
                    </button>
                  ))}
                </div>

                <div className="relative w-full lg:w-72">
                  <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search camera, lens, brand..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-white focus:outline-none focus:border-neutral-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredEquipments.map((eq) => (
                  <div key={eq.id} className="rounded-2xl border border-neutral-800 bg-neutral-950 p-4 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 font-mono text-[10px] font-bold uppercase">
                          {EQUIPMENT_SECTION_LABELS[eq.section]}
                        </span>
                        <span className="px-2 py-0.5 rounded-lg bg-neutral-900 border border-neutral-800 text-white font-mono text-xs font-black">
                          x{eq.quantity}
                        </span>
                      </div>

                      <h3 className="text-sm font-bold text-white leading-snug">{eq.name}</h3>

                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-neutral-400">
                        {eq.brand && (
                          <span className="px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-200">
                            {eq.brand}
                          </span>
                        )}
                        {eq.category && (
                          <span className="text-neutral-400">{eq.category}</span>
                        )}
                      </div>

                      {(eq.model || eq.badge) && (
                        <div className="text-[11px] text-neutral-400 font-mono truncate">
                          {eq.model || eq.badge}
                        </div>
                      )}
                    </div>

                    <div className="pt-2.5 border-t border-neutral-800 flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleOpenEquipmentModal(eq)}
                        className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                        title="Edit Equipment"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      {canDelete && (
                        <button
                          onClick={() => handleDeleteEquipment(eq)}
                          className="p-2 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-300 transition-colors cursor-pointer"
                          title="Delete Equipment"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {/* --------------------------------------------------------------------
            TAB: STUDENT VIDEO STORIES (REELS)
            -------------------------------------------------------------------- */}
        {activeTab === 'story_videos' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-xl font-bold">Student Video Stories (Reels)</h2>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Manage vertical student testimonial videos, brief explanations, and Instagram IDs on the Success Stories page.
                </p>
              </div>
              <button
                onClick={() => handleOpenStoryVideoModal()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors cursor-pointer shadow-lg shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Add Video Story</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {storyVideos.map((sv) => (
                <div key={sv.id} className="rounded-2xl border border-neutral-800 bg-neutral-950 overflow-hidden flex flex-col justify-between">
                  <div className="aspect-[9/12] bg-black relative overflow-hidden border-b border-neutral-800">
                    <video
                      src={sv.videoUrl.includes('#') ? sv.videoUrl : `${sv.videoUrl}#t=0.1`}
                      poster={sv.posterUrl}
                      preload="metadata"
                      controls
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-white">{sv.studentName}</h3>
                        {sv.roleOrBatch && (
                          <div className="text-[11px] font-mono text-amber-400">{sv.roleOrBatch}</div>
                        )}
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-neutral-900 border border-neutral-800 text-[10px] font-mono text-neutral-300">
                        {sv.instagramHandle || '@lenoracademy'}
                      </span>
                    </div>

                    <p className="text-xs text-neutral-400 line-clamp-2">{sv.description}</p>

                    <div className="pt-2.5 border-t border-neutral-800 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-neutral-500">{sv.id}</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleOpenStoryVideoModal(sv)}
                          className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                          title="Edit Video Story"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        {canDelete && (
                          <button
                            onClick={() => handleDeleteStoryVideo(sv)}
                            className="p-2 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-300 transition-colors cursor-pointer"
                            title="Delete Video Story"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --------------------------------------------------------------------
            TAB: FAQs (FREQUENTLY ASKED QUESTIONS)
            -------------------------------------------------------------------- */}
        {activeTab === 'faqs' && (() => {
          const allFaqCats = ['All', ...Array.from(new Set([...FAQ_CATEGORY_PRESETS, ...faqs.map(f => f.category).filter(Boolean)]))];
          const q = searchQuery.trim().toLowerCase();
          const filteredFaqs = faqs.filter((faq) => {
            if (faqCategoryFilter !== 'All' && faq.category !== faqCategoryFilter) return false;
            if (!q) return true;
            return (
              faq.question.toLowerCase().includes(q) ||
              faq.answer.toLowerCase().includes(q) ||
              faq.category.toLowerCase().includes(q)
            );
          });

          return (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-xl font-bold">Frequently Asked Questions (FAQs)</h2>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    Manage official academy answers on campuses, equipment, fees, EMI, hostel, and placements ({faqs.length} items).
                  </p>
                </div>
                <button
                  onClick={() => handleOpenFaqModal()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors cursor-pointer shadow-lg shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add FAQ</span>
                </button>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {allFaqCats.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFaqCategoryFilter(cat)}
                      className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                        faqCategoryFilter === cat
                          ? 'bg-amber-400 text-black font-bold shadow-sm'
                          : 'bg-neutral-900 text-neutral-300 border border-neutral-800 hover:border-neutral-600'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="relative w-full lg:w-72">
                  <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search questions or answers..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-white focus:outline-none focus:border-neutral-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredFaqs.map((faq) => (
                  <div key={faq.id} className="rounded-2xl border border-neutral-800 bg-neutral-950 p-5 flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 font-mono text-[10px] font-bold uppercase">
                        {faq.category}
                      </span>
                      <h3 className="text-sm font-bold text-white leading-snug">{faq.question}</h3>
                      <p className="text-xs text-neutral-400 leading-relaxed line-clamp-4">{faq.answer}</p>
                    </div>

                    <div className="pt-3 border-t border-neutral-800 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-neutral-500">{faq.id}</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleOpenFaqModal(faq)}
                          className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                          title="Edit FAQ"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        {canDelete && (
                          <button
                            onClick={() => handleDeleteFaq(faq)}
                            className="p-2 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-300 transition-colors cursor-pointer"
                            title="Delete FAQ"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {/* --------------------------------------------------------------------
            TAB: CAMPUS GALLERY
            -------------------------------------------------------------------- */}
        {activeTab === 'gallery' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold">Campus Life Gallery Photos</h2>
                <p className="text-xs text-neutral-400 mt-0.5">Photos from Onam celebrations, turf leagues, and cultural fests.</p>
              </div>
              <button
                onClick={() => setGalleryModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors cursor-pointer shadow-lg"
              >
                <Plus className="w-4 h-4" />
                <span>Add Gallery Photo</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {gallery.map((item) => (
                <div key={item.id} className="relative group rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800 aspect-[4/3]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-3">
                    <span className="text-[10px] font-mono uppercase text-amber-400">{item.category}</span>
                    <h4 className="text-xs font-bold text-white truncate">{item.title}</h4>
                    <span className="text-[10px] text-neutral-400">{item.dateBadge}</span>
                  </div>

                  {canDelete && (
                    <button
                      onClick={() => handleDeleteGallery(item)}
                      className="absolute top-2 right-2 p-2 rounded-lg bg-black/70 hover:bg-red-900 text-white transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
                      title="Delete Photo"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-red-400" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --------------------------------------------------------------------
            TAB: PLACEMENT FLYERS / POSTERS
            -------------------------------------------------------------------- */}
        {activeTab === 'posters' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">Placement Announcement Flyers</h2>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Drag flyers or use the arrows to rearrange their display order on the website.
                  {savingPosterOrder && <span className="ml-2 text-amber-400 font-bold">Saving order...</span>}
                </p>
              </div>
              <button
                onClick={() => setPosterModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors cursor-pointer shadow-lg"
              >
                <Plus className="w-4 h-4" />
                <span>Add Placement Flyer</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {posters.map((poster, idx) => {
                const movePoster = async (fromIdx: number, toIdx: number) => {
                  if (toIdx < 0 || toIdx >= posters.length || fromIdx === toIdx) return;
                  const next = [...posters];
                  const [moved] = next.splice(fromIdx, 1);
                  next.splice(toIdx, 0, moved);
                  setPosters(next);
                  setSavingPosterOrder(true);
                  try {
                    await reorderPlacementPosters(next.map((p) => p.id));
                    notify('Updated placement flyer display order');
                  } catch (err: any) {
                    notify(err.message || 'Failed to save flyer order (run schema_posters_sort_order.sql in Supabase)', 'error');
                  } finally {
                    setSavingPosterOrder(false);
                  }
                };

                return (
                  <div
                    key={poster.id}
                    draggable
                    onDragStart={() => setDraggedPosterId(poster.id)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={async () => {
                      if (!draggedPosterId || draggedPosterId === poster.id) return;
                      const fromIdx = posters.findIndex((p) => p.id === draggedPosterId);
                      setDraggedPosterId(null);
                      if (fromIdx !== -1) {
                        await movePoster(fromIdx, idx);
                      }
                    }}
                    onDragEnd={() => setDraggedPosterId(null)}
                    className={`relative group rounded-2xl overflow-hidden bg-neutral-900 border aspect-[3/4] transition-all ${
                      draggedPosterId === poster.id
                        ? 'border-amber-400 opacity-60 scale-[0.97]'
                        : 'border-neutral-800 hover:border-neutral-600'
                    }`}
                  >
                    <img
                      src={poster.posterImage}
                      alt={poster.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/60 flex flex-col justify-between p-3">
                      <div className="flex items-center justify-between gap-1">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/75 text-[10px] font-mono font-bold text-amber-400 cursor-grab active:cursor-grabbing">
                          <GripVertical className="w-3 h-3 text-neutral-400" />
                          <span>#{idx + 1}</span>
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={idx === 0 || savingPosterOrder}
                            onClick={() => movePoster(idx, idx - 1)}
                            title="Move earlier"
                            className="p-1.5 rounded-lg bg-black/75 hover:bg-black disabled:opacity-30 text-white cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ArrowLeft className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === posters.length - 1 || savingPosterOrder}
                            onClick={() => movePoster(idx, idx + 1)}
                            title="Move later"
                            className="p-1.5 rounded-lg bg-black/75 hover:bg-black disabled:opacity-30 text-white cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ArrowRight className="w-3 h-3" />
                          </button>
                          {canDelete && (
                            <button
                              onClick={() => handleDeletePoster(poster)}
                              className="p-1.5 rounded-lg bg-black/75 hover:bg-red-900 text-white transition-colors cursor-pointer"
                              title="Delete Poster"
                            >
                              <Trash2 className="w-3 h-3 text-red-400" />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col">
                        <span className="text-[10px] font-mono uppercase text-amber-400">{poster.category}</span>
                        <h4 className="text-xs font-bold text-white truncate">{poster.name}</h4>
                        <span className="text-[10px] text-neutral-300 truncate">{poster.company}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* --------------------------------------------------------------------
            TAB: STUDENT ENROLMENTS & LEADS
            -------------------------------------------------------------------- */}
        {activeTab === 'enrolments' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {(['all', 'new', 'contacted', 'enrolled', 'archived'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setEnrolmentFilter(status)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      enrolmentFilter === status
                        ? 'bg-white text-black'
                        : 'bg-neutral-900 text-neutral-400 hover:text-white'
                    }`}
                  >
                    {status === 'all'
                      ? `All (${enrolments.length})`
                      : `${status} (${enrolments.filter((e) => e.status === status).length})`}
                  </button>
                ))}
              </div>

              {enrolments.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const headers = ['Name', 'Phone', 'Email', 'Programme', 'Campus', 'Hostel', 'EMI', 'Status', 'Submitted At'];
                    const rows = enrolments.map((e) => [
                      e.name,
                      e.phone,
                      e.email,
                      e.programName,
                      e.campus === 'ernakulam' ? 'Kochi' : 'Malappuram',
                      e.needHostel ? 'Yes' : 'No',
                      e.needEMI ? 'Yes' : 'No',
                      e.status,
                      e.createdAt,
                    ]);
                    const csv = [headers, ...rows]
                      .map((r) => r.map((v) => `"${String(v || '').replace(/"/g, '""')}"`).join(','))
                      .join('\n');
                    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `lenor-enrolments-${new Date().toISOString().slice(0, 10)}.csv`;
                    a.click();
                    URL.revokeObjectURL(url);
                  }}
                  className="px-4 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2 cursor-pointer self-start sm:self-auto"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              )}
            </div>

            {enrolments.filter((e) => enrolmentFilter === 'all' || e.status === enrolmentFilter).length === 0 ? (
              <div className="p-10 rounded-3xl bg-neutral-950 border border-neutral-800 text-center space-y-2">
                <Inbox className="w-8 h-8 text-neutral-600 mx-auto" />
                <div className="text-sm font-bold text-white">No student applications yet</div>
                <p className="text-xs text-neutral-400">
                  New student applications submitted via the Enrol form will appear here.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {enrolments
                  .filter((e) => {
                    const matchesFilter = enrolmentFilter === 'all' || e.status === enrolmentFilter;
                    const q = searchQuery.trim().toLowerCase();
                    const matchesSearch =
                      !q ||
                      e.name.toLowerCase().includes(q) ||
                      e.phone.toLowerCase().includes(q) ||
                      e.programName.toLowerCase().includes(q);
                    return matchesFilter && matchesSearch;
                  })
                  .map((item) => (
                    <div
                      key={item.id}
                      className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-base font-black text-white">{item.name}</div>
                          <div className="text-xs text-amber-400 font-bold mt-0.5">{item.programName}</div>
                        </div>
                        <select
                          value={item.status}
                          onChange={async (e) => {
                            const nextStatus = e.target.value as EnrolmentStatus;
                            await updateEnrolmentStatus(item.id, nextStatus);
                            setEnrolments((prev) =>
                              prev.map((x) => (x.id === item.id ? { ...x, status: nextStatus } : x))
                            );
                          }}
                          className="px-2.5 py-1 rounded-lg bg-neutral-900 border border-neutral-700 text-xs font-bold text-white uppercase cursor-pointer"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="enrolled">Enrolled</option>
                          <option value="archived">Archived</option>
                        </select>
                      </div>

                      <div className="text-xs text-neutral-300 space-y-1">
                        <div>
                          <strong>Phone:</strong>{' '}
                          <a href={`tel:${item.phone}`} className="text-emerald-400 hover:underline">
                            {item.phone}
                          </a>{' '}
                          ·{' '}
                          <a
                            href={`https://wa.me/${item.phone.replace(/[^0-9]/g, '')}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[#25D366] hover:underline"
                          >
                            WhatsApp ↗
                          </a>
                        </div>
                        {item.email && (
                          <div>
                            <strong>Email:</strong> {item.email}
                          </div>
                        )}
                        <div>
                          <strong>Campus:</strong>{' '}
                          {item.campus === 'ernakulam' ? 'Kochi (Madavana)' : 'Malappuram (Makkaraparamba)'}
                        </div>
                        <div className="flex items-center gap-2 pt-1 flex-wrap">
                          {item.needHostel && (
                            <span className="px-2 py-0.5 rounded-full bg-neutral-800 text-[10px] font-bold text-neutral-200">
                              Hostel Requested
                            </span>
                          )}
                          {item.needEMI && (
                            <span className="px-2 py-0.5 rounded-full bg-neutral-800 text-[10px] font-bold text-neutral-200">
                              Bajaj EMI
                            </span>
                          )}
                          <span className="text-[10px] text-neutral-500">
                            {new Date(item.createdAt).toLocaleString()}
                          </span>
                        </div>
                      </div>

                      {canDelete && (
                        <div className="pt-2 border-t border-neutral-800/80 flex justify-end">
                          <button
                            type="button"
                            onClick={async () => {
                              await deleteEnrolment(item.id);
                              setEnrolments((prev) => prev.filter((x) => x.id !== item.id));
                            }}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-red-400 hover:text-red-300 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}

        {/* --------------------------------------------------------------------
            TAB: SUPABASE SETUP & SQL
            -------------------------------------------------------------------- */}
        {activeTab === 'setup' && (
          <div className="max-w-4xl space-y-8">
            <div className="p-6 rounded-3xl bg-neutral-950 border border-neutral-800 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>Import All Existing Academy Records to Supabase</span>
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1">
                    Synchronize all 10 courses, 8 mentors, blogs, campaigns, careers, equipments, FAQs, story videos, 17 holographic student cards, and 54 flyers into Supabase in 1 click.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSeedData}
                  disabled={seeding}
                  className="px-5 py-2.5 rounded-xl bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider hover:bg-amber-300 transition-colors shadow-lg cursor-pointer flex items-center gap-2 shrink-0"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${seeding ? 'animate-spin' : ''}`} />
                  <span>{seeding ? 'Syncing...' : 'Sync All 13 Sections'}</span>
                </button>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-neutral-950 border border-neutral-800 space-y-4">
              <div className="flex items-center gap-3">
                <Database className="w-6 h-6 text-amber-400" />
                <h2 className="text-xl font-bold uppercase tracking-tight">Run Extended Tables in Supabase</h2>
              </div>
              <p className="text-sm text-neutral-300 leading-relaxed">
                To enable adding courses, mentors, blogs, campaigns, and jobs, run the SQL script below in your Supabase SQL Editor.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(`-- Extended Tables SQL for Courses, Mentors, Blogs, Campaigns, Careers
CREATE TABLE IF NOT EXISTS public.programs (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  duration TEXT NOT NULL,
  badge TEXT NOT NULL,
  modules_count TEXT NOT NULL,
  description TEXT NOT NULL,
  featured BOOLEAN NOT NULL DEFAULT false,
  price TEXT NOT NULL,
  installments TEXT,
  modules JSONB NOT NULL DEFAULT '[]'::jsonb,
  highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
  category TEXT,
  track TEXT,
  certification TEXT,
  eligibility TEXT,
  batch_size TEXT,
  software_count TEXT,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS public.faculty_mentors (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  designation TEXT NOT NULL,
  experience TEXT NOT NULL,
  badge TEXT NOT NULL,
  specialisations JSONB NOT NULL DEFAULT '[]'::jsonb,
  specialisation_text TEXT,
  tools JSONB NOT NULL DEFAULT '[]'::jsonb,
  quote TEXT NOT NULL,
  image TEXT NOT NULL,
  image_position TEXT DEFAULT 'center 30%',
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS public.blog_posts (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Photography', 'Videography', 'Editing', 'Design', 'Careers')),
  read_time TEXT NOT NULL,
  date TEXT NOT NULL,
  summary TEXT NOT NULL,
  author TEXT NOT NULL,
  author_role TEXT NOT NULL,
  image TEXT NOT NULL,
  image_alt TEXT,
  featured BOOLEAN NOT NULL DEFAULT false,
  content JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS public.campaigns (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  date TEXT NOT NULL,
  badge TEXT,
  status TEXT NOT NULL DEFAULT 'Upcoming' CHECK (status IN ('Upcoming', 'Past')),
  button_text TEXT DEFAULT 'Learn More',
  image TEXT,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS public.job_openings (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  craft TEXT NOT NULL,
  "type" TEXT NOT NULL,
  location TEXT NOT NULL,
  description TEXT NOT NULL,
  requirements JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faculty_mentors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_openings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read programs" ON public.programs;
DROP POLICY IF EXISTS "Admin write programs" ON public.programs;
DROP POLICY IF EXISTS "Allow all programs" ON public.programs;
CREATE POLICY "Allow all programs" ON public.programs FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read faculty_mentors" ON public.faculty_mentors;
DROP POLICY IF EXISTS "Admin write faculty_mentors" ON public.faculty_mentors;
DROP POLICY IF EXISTS "Allow all faculty_mentors" ON public.faculty_mentors;
CREATE POLICY "Allow all faculty_mentors" ON public.faculty_mentors FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read blog_posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Admin write blog_posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Allow all blog_posts" ON public.blog_posts;
CREATE POLICY "Allow all blog_posts" ON public.blog_posts FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read campaigns" ON public.campaigns;
DROP POLICY IF EXISTS "Admin write campaigns" ON public.campaigns;
DROP POLICY IF EXISTS "Allow all campaigns" ON public.campaigns;
CREATE POLICY "Allow all campaigns" ON public.campaigns FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read job_openings" ON public.job_openings;
DROP POLICY IF EXISTS "Admin write job_openings" ON public.job_openings;
DROP POLICY IF EXISTS "Allow all job_openings" ON public.job_openings;
CREATE POLICY "Allow all job_openings" ON public.job_openings FOR ALL USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.equipments (
  id TEXT PRIMARY KEY,
  section TEXT NOT NULL CHECK (section IN ('camera', 'lens', 'studio', 'product_lab')),
  name TEXT NOT NULL,
  brand TEXT NOT NULL DEFAULT '',
  model TEXT,
  category TEXT NOT NULL DEFAULT '',
  badge TEXT,
  quantity INT NOT NULL DEFAULT 1,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.equipments ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow all equipments" ON public.equipments;
CREATE POLICY "Allow all equipments" ON public.equipments FOR ALL USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.faqs (
  id TEXT PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Courses & Eligibility',
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow all faqs" ON public.faqs;
CREATE POLICY "Allow all faqs" ON public.faqs FOR ALL USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.story_videos (
  id TEXT PRIMARY KEY,
  student_name TEXT NOT NULL,
  role_or_batch TEXT,
  description TEXT NOT NULL DEFAULT '',
  instagram_handle TEXT NOT NULL DEFAULT '',
  instagram_url TEXT,
  video_url TEXT NOT NULL,
  poster_url TEXT,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.story_videos ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow all story_videos" ON public.story_videos;
CREATE POLICY "Allow all story_videos" ON public.story_videos FOR ALL USING (true) WITH CHECK (true);

GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;`);
                  setCopiedSql(true);
                  setTimeout(() => setCopiedSql(false), 3000);
                }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-black text-xs font-mono font-bold transition-colors cursor-pointer"
                >
                  {copiedSql ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedSql ? 'Copied to Clipboard!' : 'Copy Extended SQL Script'}</span>
                </button>
                <a
                  href="https://supabase.com/dashboard/project/vmlrwchglskyjupzpjzp/sql/new"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-neutral-900 border border-neutral-700 hover:border-white text-white text-xs font-mono font-bold transition-colors"
                >
                  <span>Open Supabase SQL Editor</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ======================================================================
          MODAL: ADD / EDIT COURSE (PROGRAM)
          ====================================================================== */}
      <AdminModal
        isOpen={programModalOpen}
        onClose={() => setProgramModalOpen(false)}
        maxWidth="max-w-2xl"
        title={
          <h2 className="text-xl font-black uppercase tracking-tight">
            {editingProgram ? 'Edit Course / Programme' : 'Add New Course / Programme'}
          </h2>
        }
      >

            <form onSubmit={handleSaveProgram} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Course Name *</label>
                  <input
                    type="text"
                    required
                    value={programForm.name}
                    onChange={(e) => setProgramForm({ ...programForm, name: e.target.value })}
                    placeholder="e.g. Media Master Programme"
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Duration *</label>
                  <input
                    type="text"
                    required
                    value={programForm.duration}
                    onChange={(e) => setProgramForm({ ...programForm, duration: e.target.value })}
                    placeholder="e.g. 1 Year / 6 Months"
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Price / Fee *</label>
                  <input
                    type="text"
                    required
                    value={programForm.price}
                    onChange={(e) => setProgramForm({ ...programForm, price: e.target.value })}
                    placeholder="e.g. ₹ 1,49,825/-"
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Category</label>
                  <select
                    value={programForm.category || 'Flagship'}
                    onChange={(e) => setProgramForm({ ...programForm, category: e.target.value as any })}
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  >
                    <option value="Flagship">Flagship</option>
                    <option value="Diploma">Diploma</option>
                    <option value="Fast-Track">Fast-Track</option>
                    <option value="Crash Course">Crash Course</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Track</label>
                  <select
                    value={programForm.track || 'flagship'}
                    onChange={(e) => setProgramForm({ ...programForm, track: e.target.value as any })}
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  >
                    <option value="flagship">Flagship &amp; Long-Term</option>
                    <option value="diploma">3-Month Diploma</option>
                    <option value="short">Fast-Track &amp; Short</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Badge Text *</label>
                  <input
                    type="text"
                    required
                    value={programForm.badge}
                    onChange={(e) => setProgramForm({ ...programForm, badge: e.target.value })}
                    placeholder="e.g. Flagship Comprehensive"
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Modules Count *</label>
                  <input
                    type="text"
                    required
                    value={programForm.modulesCount}
                    onChange={(e) => setProgramForm({ ...programForm, modulesCount: e.target.value })}
                    placeholder="e.g. 7 Core Modules"
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Description *</label>
                <textarea
                  required
                  rows={2}
                  value={programForm.description}
                  onChange={(e) => setProgramForm({ ...programForm, description: e.target.value })}
                  placeholder="Comprehensive description of the course..."
                  className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Certification</label>
                <input
                  type="text"
                  value={programForm.certification || ''}
                  onChange={(e) => setProgramForm({ ...programForm, certification: e.target.value })}
                  placeholder="MESC NSDC + Lenor Academy Certificate"
                  className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">
                  Syllabus Modules (1 per line)
                </label>
                <textarea
                  rows={4}
                  value={programModulesText}
                  onChange={(e) => setProgramModulesText(e.target.value)}
                  placeholder="Module 01: Photography Basics&#10;Module 02: Cinematography&#10;Module 03: Video Editing..."
                  className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">
                  Highlights &amp; Perks (1 per line)
                </label>
                <textarea
                  rows={3}
                  value={programHighlightsText}
                  onChange={(e) => setProgramHighlightsText(e.target.value)}
                  placeholder="100% Placement Assurance&#10;Cinema camera training on RED Epic&#10;Drone Simulator Lab..."
                  className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white font-mono"
                />
              </div>

              <div className="pt-3 flex justify-end gap-3 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setProgramModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-neutral-900 text-xs text-neutral-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-white text-black font-extrabold text-xs uppercase"
                >
                  Save Course
                </button>
              </div>
            </form>
      </AdminModal>

      {/* ======================================================================
          MODAL: ADD / EDIT MENTOR
          ====================================================================== */}
      <AdminModal
        isOpen={mentorModalOpen}
        onClose={() => setMentorModalOpen(false)}
        maxWidth="max-w-xl"
        title={
          <h2 className="text-xl font-black uppercase tracking-tight">
            {editingMentor ? 'Edit Faculty Mentor' : 'Add Faculty Mentor'}
          </h2>
        }
      >

            <form onSubmit={handleSaveMentor} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={mentorForm.name}
                    onChange={(e) => setMentorForm({ ...mentorForm, name: e.target.value })}
                    placeholder="e.g. Jibin M"
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Designation *</label>
                  <input
                    type="text"
                    required
                    value={mentorForm.designation}
                    onChange={(e) => setMentorForm({ ...mentorForm, designation: e.target.value })}
                    placeholder="Vice Principal / Senior Mentor"
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Experience *</label>
                  <input
                    type="text"
                    required
                    value={mentorForm.experience}
                    onChange={(e) => setMentorForm({ ...mentorForm, experience: e.target.value })}
                    placeholder="e.g. 6 Years Experience"
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Badge</label>
                  <input
                    type="text"
                    value={mentorForm.badge}
                    onChange={(e) => setMentorForm({ ...mentorForm, badge: e.target.value })}
                    placeholder="Vice Principal · 6 Yrs Exp"
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
              </div>

              {/* Photo Upload */}
              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Mentor Portrait Photo *</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={stripImageView(mentorForm.image)}
                    onChange={(e) => setMentorForm({ ...mentorForm, image: e.target.value })}
                    placeholder="/assets/mentors/... or uploaded URL"
                    className="flex-1 px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                  <label className="px-3.5 py-2 rounded-xl bg-neutral-800 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer">
                    <UploadCloud className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleFileUpload(e, 'mentors', (url) =>
                          setMentorForm((prev) => ({ ...prev, image: url }))
                        )
                      }
                    />
                  </label>
                </div>
                <div className="mt-2.5">
                  <ImageViewControl
                    value={mentorForm.image}
                    aspectClass="aspect-[4/5] max-w-[150px]"
                    fallbackPosition={mentorForm.imagePosition}
                    onChange={(nextUrl) => setMentorForm((prev) => ({ ...prev, image: nextUrl }))}
                    onPositionTextChange={(pos) => setMentorForm((prev) => ({ ...prev, imagePosition: pos }))}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Quote *</label>
                <textarea
                  required
                  rows={2}
                  value={mentorForm.quote}
                  onChange={(e) => setMentorForm({ ...mentorForm, quote: e.target.value })}
                  placeholder="Mentor philosophy / quote..."
                  className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">
                  Tools &amp; Softwares (comma separated)
                </label>
                <input
                  type="text"
                  value={mentorToolsText}
                  onChange={(e) => setMentorToolsText(e.target.value)}
                  placeholder="Adobe Premiere Pro, DaVinci Resolve, Photoshop"
                  className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">
                  Specialisation Summary Paragraph (Optional)
                </label>
                <textarea
                  rows={2}
                  value={mentorForm.specialisationText || ''}
                  onChange={(e) => setMentorForm({ ...mentorForm, specialisationText: e.target.value })}
                  placeholder="Short bio or specialisation summary displayed above the skill pills..."
                  className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">
                  Specialisation Skill Pills (1 per line)
                </label>
                <textarea
                  rows={3}
                  value={mentorSpecsText}
                  onChange={(e) => setMentorSpecsText(e.target.value)}
                  placeholder="Video Editing and Post-Production&#10;Colour Correction and Colour Grading&#10;Audio Editing and Sound Sync..."
                  className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white font-mono"
                />
              </div>

              <div className="pt-3 flex justify-end gap-3 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setMentorModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-neutral-900 text-xs text-neutral-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-white text-black font-extrabold text-xs uppercase"
                >
                  Save Mentor
                </button>
              </div>
            </form>
      </AdminModal>

      {/* ======================================================================
          MODAL: ADD / EDIT BLOG POST
          ====================================================================== */}
      <AdminModal
        isOpen={blogModalOpen}
        onClose={() => setBlogModalOpen(false)}
        maxWidth="max-w-2xl"
        title={
          <h2 className="text-xl font-black uppercase tracking-tight">
            {editingBlog ? 'Edit Blog Post' : 'Write New Blog Post'}
          </h2>
        }
      >

            <form onSubmit={handleSaveBlog} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Article Title *</label>
                <input
                  type="text"
                  required
                  value={blogForm.title}
                  onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                  placeholder="e.g. Master Low-Light Cinematography on Location"
                  className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Category *</label>
                  <select
                    value={blogForm.category}
                    onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value as any })}
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  >
                    <option value="Photography">Photography</option>
                    <option value="Videography">Videography</option>
                    <option value="Editing">Editing</option>
                    <option value="Design">Design</option>
                    <option value="Careers">Careers</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Read Time *</label>
                  <input
                    type="text"
                    required
                    value={blogForm.readTime}
                    onChange={(e) => setBlogForm({ ...blogForm, readTime: e.target.value })}
                    placeholder="e.g. 5 min read"
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Publish Date *</label>
                  <input
                    type="text"
                    required
                    value={blogForm.date}
                    onChange={(e) => setBlogForm({ ...blogForm, date: e.target.value })}
                    placeholder="e.g. Nov 24, 2027"
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Author Name *</label>
                  <input
                    type="text"
                    required
                    value={blogForm.author}
                    onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })}
                    placeholder="e.g. Shahin Kr"
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Author Role *</label>
                  <input
                    type="text"
                    required
                    value={blogForm.authorRole}
                    onChange={(e) => setBlogForm({ ...blogForm, authorRole: e.target.value })}
                    placeholder="HOD - Photography"
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
              </div>

              {/* Cover Image */}
              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Cover Image *</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={stripImageView(blogForm.image)}
                    onChange={(e) => setBlogForm({ ...blogForm, image: e.target.value })}
                    placeholder="/assets/... or uploaded URL"
                    className="flex-1 px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                  <label className="px-3.5 py-2 rounded-xl bg-neutral-800 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer">
                    <UploadCloud className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleFileUpload(e, 'blogs', (url) =>
                          setBlogForm((prev) => ({ ...prev, image: url }))
                        )
                      }
                    />
                  </label>
                </div>
                <div className="mt-2.5">
                  <ImageViewControl
                    value={blogForm.image}
                    aspectClass="aspect-[16/9]"
                    onChange={(nextUrl) => setBlogForm((prev) => ({ ...prev, image: nextUrl }))}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Summary / Lead *</label>
                <textarea
                  required
                  rows={2}
                  value={blogForm.summary}
                  onChange={(e) => setBlogForm({ ...blogForm, summary: e.target.value })}
                  placeholder="Short introductory summary for card view..."
                  className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">
                  Full Article Content (paragraphs separated by blank line)
                </label>
                <textarea
                  rows={6}
                  value={blogContentText}
                  onChange={(e) => setBlogContentText(e.target.value)}
                  placeholder="Paragraph 1 text...&#10;&#10;Paragraph 2 text...&#10;&#10;Paragraph 3 text..."
                  className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="blog-featured"
                  checked={blogForm.featured}
                  onChange={(e) => setBlogForm({ ...blogForm, featured: e.target.checked })}
                  className="rounded bg-neutral-900 border-neutral-800"
                />
                <label htmlFor="blog-featured" className="text-xs text-neutral-300 cursor-pointer">
                  Pin as Featured Hero Article
                </label>
              </div>

              <div className="pt-3 flex justify-end gap-3 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setBlogModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-neutral-900 text-xs text-neutral-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-white text-black font-extrabold text-xs uppercase"
                >
                  Publish Article
                </button>
              </div>
            </form>
      </AdminModal>

      {/* ======================================================================
          MODAL: ADD / EDIT CAMPAIGN
          ====================================================================== */}
      <AdminModal
        isOpen={campaignModalOpen}
        onClose={() => setCampaignModalOpen(false)}
        maxWidth="max-w-md"
        compactHeader
        title={
          <h2 className="text-lg font-black uppercase">
            {editingCampaign ? 'Edit Campaign' : 'Add Campaign / Camp'}
          </h2>
        }
      >

            <form onSubmit={handleSaveCampaign} className="space-y-3">
              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Campaign Title *</label>
                <input
                  type="text"
                  required
                  value={campaignForm.title}
                  onChange={(e) => setCampaignForm({ ...campaignForm, title: e.target.value })}
                  placeholder="e.g. Learn what you love"
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Status *</label>
                  <select
                    value={campaignForm.status}
                    onChange={(e) => setCampaignForm({ ...campaignForm, status: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  >
                    <option value="Upcoming">Upcoming (Active)</option>
                    <option value="Past">Past (Retrospective)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Date / Year *</label>
                  <input
                    type="text"
                    required
                    value={campaignForm.date}
                    onChange={(e) => setCampaignForm({ ...campaignForm, date: e.target.value })}
                    placeholder="e.g. 12 Nov 2027 / 2025"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Description *</label>
                <textarea
                  required
                  rows={3}
                  value={campaignForm.description}
                  onChange={(e) => setCampaignForm({ ...campaignForm, description: e.target.value })}
                  placeholder="Description of the initiative or camp..."
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Badge Text</label>
                <input
                  type="text"
                  value={campaignForm.badge || ''}
                  onChange={(e) => setCampaignForm({ ...campaignForm, badge: e.target.value })}
                  placeholder="e.g. Upcoming / Studio Lighting Blitz · 2025"
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                />
              </div>

              {/* Image for past retrospective */}
              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Cover Image (for Past Retrospective)</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={stripImageView(campaignForm.image)}
                    onChange={(e) => setCampaignForm({ ...campaignForm, image: e.target.value })}
                    placeholder="/assets/campaigns/... or upload"
                    className="flex-1 px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                  <label className="px-3 py-2 rounded-xl bg-neutral-800 text-xs font-bold text-white flex items-center gap-1 cursor-pointer">
                    <UploadCloud className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleFileUpload(e, 'campaigns', (url) =>
                          setCampaignForm((prev) => ({ ...prev, image: url }))
                        )
                      }
                    />
                  </label>
                </div>
                {campaignForm.image && (
                  <div className="mt-2.5">
                    <ImageViewControl
                      value={campaignForm.image}
                      aspectClass="aspect-[16/10]"
                      onChange={(nextUrl) => setCampaignForm((prev) => ({ ...prev, image: nextUrl }))}
                    />
                  </div>
                )}
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setCampaignModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-neutral-900 text-xs text-neutral-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-white text-black font-extrabold text-xs uppercase"
                >
                  Save Campaign
                </button>
              </div>
            </form>
      </AdminModal>

      {/* ======================================================================
          MODAL: ADD / EDIT JOB OPENING
          ====================================================================== */}
      <AdminModal
        isOpen={jobModalOpen}
        onClose={() => setJobModalOpen(false)}
        maxWidth="max-w-md"
        compactHeader
        title={
          <h2 className="text-lg font-black uppercase">
            {editingJob ? 'Edit Career Opening' : 'Post Career Opening'}
          </h2>
        }
      >

            <form onSubmit={handleSaveJob} className="space-y-3">
              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Job Title *</label>
                <input
                  type="text"
                  required
                  value={jobForm.title}
                  onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                  placeholder="e.g. Senior Cinematography Faculty"
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Craft Discipline *</label>
                  <input
                    type="text"
                    required
                    value={jobForm.craft}
                    onChange={(e) => setJobForm({ ...jobForm, craft: e.target.value })}
                    placeholder="e.g. Cinematography / Editing"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Employment Type *</label>
                  <input
                    type="text"
                    required
                    value={jobForm.type}
                    onChange={(e) => setJobForm({ ...jobForm, type: e.target.value })}
                    placeholder="Full-Time · On-Campus"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Campus Location *</label>
                <input
                  type="text"
                  required
                  value={jobForm.location}
                  onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                  placeholder="Makkaraparamba, Malappuram"
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Role Description *</label>
                <textarea
                  required
                  rows={3}
                  value={jobForm.description}
                  onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
                  placeholder="Key responsibilities and teaching drills..."
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">
                  Requirements (1 per line)
                </label>
                <textarea
                  rows={3}
                  value={jobReqsText}
                  onChange={(e) => setJobReqsText(e.target.value)}
                  placeholder="3+ years commercial industry experience&#10;Proficiency in RED / Sony cinema rigs&#10;Strong communication skills..."
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white font-mono"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setJobModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-neutral-900 text-xs text-neutral-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-white text-black font-extrabold text-xs uppercase"
                >
                  Post Job
                </button>
              </div>
            </form>
      </AdminModal>

      {/* ======================================================================
          MODAL: ADD / EDIT EQUIPMENT
          ====================================================================== */}
      <AdminModal
        isOpen={equipmentModalOpen}
        onClose={() => setEquipmentModalOpen(false)}
        maxWidth="max-w-lg"
        compactHeader
        title={
          <h2 className="text-lg font-black uppercase">
            {editingEquipment ? 'Edit Equipment' : 'Add Equipment / Gear'}
          </h2>
        }
      >
        <form onSubmit={handleSaveEquipment} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Gear Section *</label>
              <select
                value={equipmentForm.section}
                onChange={(e) => {
                  const nextSection = e.target.value as EquipmentSection;
                  setEquipmentForm({
                    ...equipmentForm,
                    section: nextSection,
                    category: EQUIPMENT_CATEGORY_PRESETS[nextSection][0] || equipmentForm.category,
                  });
                }}
                className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
              >
                <option value="camera">01 · Camera Bodies</option>
                <option value="lens">02 · Prime &amp; Zoom Lenses</option>
                <option value="studio">03 · Studio Lighting &amp; Grip</option>
                <option value="product_lab">04 · Product Lab &amp; FX Staging</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Quantity (Units) *</label>
              <input
                type="number"
                required
                min={0}
                value={equipmentForm.quantity}
                onChange={(e) => setEquipmentForm({ ...equipmentForm, quantity: Math.max(0, parseInt(e.target.value, 10) || 0) })}
                className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Equipment / Asset Name *</label>
            <input
              type="text"
              required
              value={equipmentForm.name}
              onChange={(e) => setEquipmentForm({ ...equipmentForm, name: e.target.value })}
              placeholder="e.g. Sony FX3 Cinema Line or Pocket Location Strobe"
              className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Brand / Mount</label>
              <input
                type="text"
                list="equipment-brands-list"
                value={equipmentForm.brand}
                onChange={(e) => setEquipmentForm({ ...equipmentForm, brand: e.target.value })}
                placeholder="e.g. Sony, Nikon, Godox, RED..."
                className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
              />
              <datalist id="equipment-brands-list">
                {Array.from(
                  new Set([
                    'Sony',
                    'Nikon',
                    'Canon',
                    'Nikkor Z',
                    'Sony / E-Mount',
                    'E-Mount',
                    'Godox',
                    'Manfrotto',
                    'Digitek',
                    'Kodak',
                    'Jenie',
                    ...equipments.map(e => e.brand).filter(Boolean),
                  ])
                ).map(b => (
                  <option key={b} value={b} />
                ))}
              </datalist>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Category *</label>
              <input
                type="text"
                required
                list="equipment-categories-list"
                value={equipmentForm.category}
                onChange={(e) => setEquipmentForm({ ...equipmentForm, category: e.target.value })}
                placeholder="Pick preset or type custom category"
                className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
              />
              <datalist id="equipment-categories-list">
                {Array.from(
                  new Set([
                    ...EQUIPMENT_CATEGORY_PRESETS[equipmentForm.section],
                    ...equipments.filter(e => e.section === equipmentForm.section).map(e => e.category).filter(Boolean),
                  ])
                ).map(c => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Model Spec (Studio / Lab)</label>
              <input
                type="text"
                value={equipmentForm.model || ''}
                onChange={(e) => setEquipmentForm({ ...equipmentForm, model: e.target.value })}
                placeholder="e.g. AD 200 PRO, BLP Gobo"
                className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Highlight Tag (Camera / Lens)</label>
              <input
                type="text"
                value={equipmentForm.badge || ''}
                onChange={(e) => setEquipmentForm({ ...equipmentForm, badge: e.target.value })}
                placeholder="e.g. Full-Frame 4K Cinema"
                className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
              />
            </div>
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-neutral-800">
            <button
              type="button"
              onClick={() => setEquipmentModalOpen(false)}
              className="px-4 py-2 rounded-xl bg-neutral-900 text-xs text-neutral-300 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-white text-black font-extrabold text-xs uppercase cursor-pointer"
            >
              {editingEquipment ? 'Save Changes' : 'Add Equipment'}
            </button>
          </div>
        </form>
      </AdminModal>

      {/* ======================================================================
          MODAL: ADD / EDIT FAQ
          ====================================================================== */}
      <AdminModal
        isOpen={faqModalOpen}
        onClose={() => setFaqModalOpen(false)}
        maxWidth="max-w-lg"
        compactHeader
        title={
          <h2 className="text-lg font-black uppercase">
            {editingFaq ? 'Edit FAQ' : 'Add New FAQ'}
          </h2>
        }
      >
        <form onSubmit={handleSaveFaq} className="space-y-3">
          <div>
            <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Category *</label>
            <input
              type="text"
              required
              list="faq-categories-list"
              value={faqForm.category}
              onChange={(e) => setFaqForm({ ...faqForm, category: e.target.value })}
              placeholder="Pick category or type a custom one"
              className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
            />
            <datalist id="faq-categories-list">
              {Array.from(new Set([...FAQ_CATEGORY_PRESETS, ...faqs.map(f => f.category).filter(Boolean)])).map(cat => (
                <option key={cat} value={cat} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Question *</label>
            <input
              type="text"
              required
              value={faqForm.question}
              onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
              placeholder="e.g. What are the hostel facilities and fees?"
              className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Answer *</label>
            <textarea
              required
              rows={5}
              value={faqForm.answer}
              onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
              placeholder="Write a clear, detailed answer..."
              className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white leading-relaxed"
            />
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-neutral-800">
            <button
              type="button"
              onClick={() => setFaqModalOpen(false)}
              className="px-4 py-2 rounded-xl bg-neutral-900 text-xs text-neutral-300 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-white text-black font-extrabold text-xs uppercase cursor-pointer"
            >
              {editingFaq ? 'Save Changes' : 'Add FAQ'}
            </button>
          </div>
        </form>
      </AdminModal>

      {/* ======================================================================
          MODAL: ADD / EDIT STUDENT VIDEO STORY
          ====================================================================== */}
      <AdminModal
        isOpen={storyVideoModalOpen}
        onClose={() => setStoryVideoModalOpen(false)}
        maxWidth="max-w-lg"
        compactHeader
        title={
          <h2 className="text-lg font-black uppercase">
            {editingStoryVideo ? 'Edit Video Story' : 'Add Student Video Story'}
          </h2>
        }
      >
        <form onSubmit={handleSaveStoryVideo} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Student Name *</label>
              <input
                type="text"
                required
                value={storyVideoForm.studentName}
                onChange={(e) => setStoryVideoForm({ ...storyVideoForm, studentName: e.target.value })}
                placeholder="e.g. Muhammed Ameen"
                className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Course / Role / Batch</label>
              <input
                type="text"
                value={storyVideoForm.roleOrBatch || ''}
                onChange={(e) => setStoryVideoForm({ ...storyVideoForm, roleOrBatch: e.target.value })}
                placeholder="e.g. Media Master Programme"
                className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Instagram ID *</label>
              <input
                type="text"
                required
                value={storyVideoForm.instagramHandle}
                onChange={(e) => setStoryVideoForm({ ...storyVideoForm, instagramHandle: e.target.value })}
                placeholder="@username"
                className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Instagram Link (Optional)</label>
              <input
                type="url"
                value={storyVideoForm.instagramUrl || ''}
                onChange={(e) => setStoryVideoForm({ ...storyVideoForm, instagramUrl: e.target.value })}
                placeholder="https://instagram.com/username"
                className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Brief Explanation *</label>
            <textarea
              required
              rows={2}
              value={storyVideoForm.description}
              onChange={(e) => setStoryVideoForm({ ...storyVideoForm, description: e.target.value })}
              placeholder="Short 1–2 line summary of the student's journey..."
              className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Video URL or Upload MP4 *</label>
            <div className="flex gap-2">
              <input
                type="text"
                required
                value={storyVideoForm.videoUrl}
                onChange={(e) => setStoryVideoForm({ ...storyVideoForm, videoUrl: e.target.value })}
                placeholder="/assets/success-videos/IMG_4156.MP4 or https://..."
                className="flex-1 px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
              />
              <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-xs font-bold text-white cursor-pointer shrink-0">
                <UploadCloud className="w-3.5 h-3.5" />
                <span>{uploadingImage ? 'Uploading...' : 'Upload MP4'}</span>
                <input
                  type="file"
                  accept="video/mp4,video/webm,video/quicktime"
                  className="hidden"
                  onChange={(e) =>
                    handleFileUpload(e, 'story-videos', (url) =>
                      setStoryVideoForm((prev) => ({ ...prev, videoUrl: url }))
                    )
                  }
                />
              </label>
            </div>
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-neutral-800">
            <button
              type="button"
              onClick={() => setStoryVideoModalOpen(false)}
              className="px-4 py-2 rounded-xl bg-neutral-900 text-xs text-neutral-300 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-white text-black font-extrabold text-xs uppercase cursor-pointer"
            >
              {editingStoryVideo ? 'Save Changes' : 'Add Video Story'}
            </button>
          </div>
        </form>
      </AdminModal>

      {/* ======================================================================
          MODAL: ADD / EDIT PLACED STUDENT CARD
          ====================================================================== */}
      <AdminModal
        isOpen={studentModalOpen}
        onClose={() => setStudentModalOpen(false)}
        maxWidth="max-w-4xl"
        title={
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h2 className="text-xl font-black uppercase tracking-tight">
              {editingStudent ? 'Edit Holographic Card' : 'Create New Holographic Card'}
            </h2>
          </div>
        }
      >

            <form onSubmit={handleSaveStudent} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Student Name *</label>
                    <input
                      type="text"
                      required
                      value={studentForm.name}
                      onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-sm text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Role / Designation *</label>
                    <input
                      type="text"
                      required
                      value={studentForm.role}
                      onChange={(e) => setStudentForm({ ...studentForm, role: e.target.value })}
                      placeholder="e.g. Cinematographer"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-sm text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Company / Studio *</label>
                    <input
                      type="text"
                      required
                      value={studentForm.company}
                      onChange={(e) => setStudentForm({ ...studentForm, company: e.target.value })}
                      placeholder="e.g. Lenor Weddings"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-sm text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Category *</label>
                    <select
                      value={studentForm.category}
                      onChange={(e) => setStudentForm({ ...studentForm, category: e.target.value as any })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-sm text-white"
                    >
                      <option value="Photography">Photography</option>
                      <option value="Videography">Videography</option>
                      <option value="Editing">Editing</option>
                      <option value="Design">Design</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Batch *</label>
                    <input
                      type="text"
                      required
                      value={studentForm.batch}
                      onChange={(e) => setStudentForm({ ...studentForm, batch: e.target.value })}
                      placeholder="e.g. MMP 105"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-sm text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Location</label>
                    <input
                      type="text"
                      value={studentForm.location}
                      onChange={(e) => setStudentForm({ ...studentForm, location: e.target.value })}
                      placeholder="e.g. Kerala, India"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-sm text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Status</label>
                    <select
                      value={studentForm.careerStatus}
                      onChange={(e) => setStudentForm({ ...studentForm, careerStatus: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-sm text-white"
                    >
                      <option value="Working Professional">Working Professional</option>
                      <option value="Own Studio / Agency">Own Studio / Founder</option>
                      <option value="Freelance Professional">Freelance Professional</option>
                    </select>
                  </div>
                </div>

                {/* Foil Preset */}
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-2">Holographic Foil Preset *</label>
                  <div className="grid grid-cols-4 gap-2">
                    {(['gold', 'bursts', 'stars', 'shards', 'cosmos', 'rainbow', 'swirl', 'glitter'] as const).map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setStudentForm({ ...studentForm, cardPreset: preset })}
                        className={`py-2 px-2.5 rounded-xl text-xs font-mono uppercase tracking-wider text-center border transition-all cursor-pointer ${
                          studentForm.cardPreset === preset
                            ? 'bg-amber-400 text-black border-amber-400 font-bold shadow-lg scale-105'
                            : 'bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-600'
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Card Portrait */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono uppercase text-neutral-400">Card Portrait Image *</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      required
                      value={stripImageView(studentForm.cardImage)}
                      onChange={(e) => setStudentForm({ ...studentForm, cardImage: e.target.value })}
                      placeholder="/assets/careers/students/st-01.webp or Supabase URL"
                      className="flex-1 px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                    />
                    <label className="px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer">
                      <UploadCloud className="w-3.5 h-3.5" />
                      <span>{uploadingImage ? 'Uploading...' : 'Upload'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(e, 'students', (url) =>
                            setStudentForm((prev) => ({ ...prev, cardImage: url }))
                          )
                        }
                      />
                    </label>
                  </div>
                  <ImageViewControl
                    value={studentForm.cardImage}
                    hidePreview
                    onChange={(nextUrl) => setStudentForm((prev) => ({ ...prev, cardImage: nextUrl }))}
                  />
                </div>

                <div className="pt-4 flex items-center justify-end gap-3 border-t border-neutral-800">
                  <button
                    type="button"
                    onClick={() => setStudentModalOpen(false)}
                    className="px-5 py-2.5 rounded-xl bg-neutral-900 text-neutral-300 text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-white text-black font-extrabold text-xs uppercase tracking-wider shadow-lg cursor-pointer"
                  >
                    {editingStudent ? 'Save Changes' : 'Create Card'}
                  </button>
                </div>
              </div>

              {/* Preview */}
              <div className="lg:col-span-5 flex flex-col items-center">
                <span className="text-[11px] font-mono uppercase text-neutral-400 mb-3 tracking-widest flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-amber-400" />
                  <span>Interactive Card Preview</span>
                </span>
                <div className="w-full max-w-[280px]">
                  <StudentHoloCard
                    student={{
                      ...studentForm,
                      id: editingStudent?.id || 'preview-card',
                    }}
                  />
                </div>
              </div>
            </form>
      </AdminModal>

      {/* ======================================================================
          MODAL: ADD / EDIT EVENT
          ====================================================================== */}
      <AdminModal
        isOpen={eventModalOpen}
        onClose={() => setEventModalOpen(false)}
        maxWidth="max-w-xl"
        title={
          <h2 className="text-xl font-black uppercase tracking-tight">
            {editingEvent ? 'Edit Event' : 'Add New Event'}
          </h2>
        }
      >

            <form onSubmit={handleSaveEvent} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Event Title *</label>
                <input
                  type="text"
                  required
                  value={eventForm.title}
                  onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                  placeholder="e.g. Sony Alpha Cinema Masterclass"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Category *</label>
                  <select
                    value={eventForm.category}
                    onChange={(e) => setEventForm({ ...eventForm, category: e.target.value as any })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-sm text-white"
                  >
                    <option value="Workshops">Workshops</option>
                    <option value="Camps">Camps</option>
                    <option value="Ceremonies">Ceremonies</option>
                    <option value="Open days">Open days</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Status</label>
                  <select
                    value={eventForm.status}
                    onChange={(e) => setEventForm({ ...eventForm, status: e.target.value as any })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-sm text-white"
                  >
                    <option value="Upcoming">Upcoming</option>
                    <option value="Past">Past</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Date *</label>
                  <input
                    type="text"
                    required
                    value={eventForm.date}
                    onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                    placeholder="e.g. Nov 28, 2027"
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Time *</label>
                  <input
                    type="text"
                    required
                    value={eventForm.time}
                    onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })}
                    placeholder="e.g. 10:00 AM – 04:00 PM"
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Venue *</label>
                <input
                  type="text"
                  required
                  value={eventForm.venue}
                  onChange={(e) => setEventForm({ ...eventForm, venue: e.target.value })}
                  placeholder="Makkaraparamba Main Campus, Malappuram"
                  className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Description *</label>
                <textarea
                  required
                  rows={3}
                  value={eventForm.description}
                  onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                  placeholder="Brief description of hands-on sessions..."
                  className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setEventModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-neutral-900 text-xs text-neutral-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-white text-black font-extrabold text-xs uppercase"
                >
                  Save Event
                </button>
              </div>
            </form>
      </AdminModal>

      {/* ======================================================================
          MODAL: ADD / EDIT STORY
          ====================================================================== */}
      <AdminModal
        isOpen={storyModalOpen}
        onClose={() => setStoryModalOpen(false)}
        maxWidth="max-w-xl"
        title={
          <h2 className="text-xl font-black uppercase tracking-tight">
            {editingStory ? 'Edit Success Story' : 'Add Success Story'}
          </h2>
        }
      >

            <form onSubmit={handleSaveStory} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Student Name *</label>
                  <input
                    type="text"
                    required
                    value={storyForm.studentName}
                    onChange={(e) => setStoryForm({ ...storyForm, studentName: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Category *</label>
                  <select
                    value={storyForm.category}
                    onChange={(e) => setStoryForm({ ...storyForm, category: e.target.value as any })}
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  >
                    <option value="Photography">Photography</option>
                    <option value="Videography">Videography</option>
                    <option value="Video Editing">Video Editing</option>
                    <option value="Design">Design</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Current Role *</label>
                  <input
                    type="text"
                    required
                    value={storyForm.currentRole}
                    onChange={(e) => setStoryForm({ ...storyForm, currentRole: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Company *</label>
                  <input
                    type="text"
                    required
                    value={storyForm.currentCompany}
                    onChange={(e) => setStoryForm({ ...storyForm, currentCompany: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Student Portrait Photo *</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={stripImageView(storyForm.image)}
                    onChange={(e) => setStoryForm({ ...storyForm, image: e.target.value })}
                    placeholder="/assets/... or uploaded URL"
                    className="flex-1 px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                  <label className="px-3.5 py-2 rounded-xl bg-neutral-800 text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer">
                    <UploadCloud className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleFileUpload(e, 'stories', (url) =>
                          setStoryForm((prev) => ({ ...prev, image: url }))
                        )
                      }
                    />
                  </label>
                </div>
                <div className="mt-2.5">
                  <ImageViewControl
                    value={storyForm.image}
                    aspectClass="aspect-[4/5] max-w-[150px]"
                    fallbackPosition={storyForm.imagePosition}
                    onChange={(nextUrl) => setStoryForm((prev) => ({ ...prev, image: nextUrl }))}
                    onPositionTextChange={(pos) => setStoryForm((prev) => ({ ...prev, imagePosition: pos }))}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Quote *</label>
                <textarea
                  required
                  rows={2}
                  value={storyForm.quote}
                  onChange={(e) => setStoryForm({ ...storyForm, quote: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setStoryModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-neutral-900 text-xs text-neutral-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-white text-black font-extrabold text-xs uppercase"
                >
                  Save Story
                </button>
              </div>
            </form>
      </AdminModal>

      {/* ======================================================================
          MODAL: ADD GALLERY PHOTO
          ====================================================================== */}
      <AdminModal
        isOpen={galleryModalOpen}
        onClose={() => setGalleryModalOpen(false)}
        maxWidth="max-w-md"
        compactHeader
        title={<h2 className="text-lg font-black uppercase">Add Campus Life Photo</h2>}
      >

            <form onSubmit={handleSaveGallery} className="space-y-3">
              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Photo Title *</label>
                <input
                  type="text"
                  required
                  value={galleryForm.title}
                  onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                  placeholder="e.g. Onam Traditional Chenda Melam"
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Category / Fest Name *</label>
                  <input
                    type="text"
                    required
                    list="gallery-category-options"
                    value={galleryForm.category}
                    onChange={(e) => {
                      const val = e.target.value;
                      setGalleryForm({ ...galleryForm, category: val, categoryLabel: val });
                    }}
                    placeholder="Pick or type custom name..."
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                  <datalist id="gallery-category-options">
                    {Array.from(
                      new Set(['Onam Celebration', 'Sports League', 'Cultural Fest', ...gallery.map((g) => g.category)])
                    ).map((cat) => (
                      <option key={cat} value={cat} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Date Badge</label>
                  <input
                    type="text"
                    value={galleryForm.dateBadge}
                    onChange={(e) => setGalleryForm({ ...galleryForm, dateBadge: e.target.value })}
                    placeholder="e.g. September 2025"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
              </div>

              {/* Quick Category Pills (including previously added custom names) */}
              <div className="flex flex-wrap gap-1.5">
                {Array.from(
                  new Set(['Onam Celebration', 'Sports League', 'Cultural Fest', ...gallery.map((g) => g.category)])
                ).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setGalleryForm({ ...galleryForm, category: cat, categoryLabel: cat })}
                    className={`px-2 py-1 rounded-lg text-[10px] font-mono border transition-colors cursor-pointer ${
                      galleryForm.category === cat
                        ? 'bg-white text-black border-white font-bold'
                        : 'bg-neutral-900 text-neutral-400 border-neutral-800 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Image URL / Upload *</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={stripImageView(galleryForm.image)}
                    onChange={(e) => setGalleryForm({ ...galleryForm, image: e.target.value })}
                    placeholder="URL or upload"
                    className="flex-1 px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                  <label className="px-3 py-2 rounded-xl bg-neutral-800 text-xs font-bold text-white flex items-center gap-1 cursor-pointer">
                    <UploadCloud className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleFileUpload(e, 'gallery', (url) =>
                          setGalleryForm((prev) => ({ ...prev, image: url }))
                        )
                      }
                    />
                  </label>
                </div>
                {galleryForm.image && (
                  <div className="mt-2.5">
                    <ImageViewControl
                      value={galleryForm.image}
                      aspectClass="aspect-[4/3]"
                      onChange={(nextUrl) => setGalleryForm((prev) => ({ ...prev, image: nextUrl }))}
                    />
                  </div>
                )}
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setGalleryModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-neutral-900 text-xs text-neutral-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-white text-black font-extrabold text-xs uppercase"
                >
                  Save Photo
                </button>
              </div>
            </form>
      </AdminModal>

      {/* ======================================================================
          MODAL: ADD PLACEMENT FLYER
          ====================================================================== */}
      <AdminModal
        isOpen={posterModalOpen}
        onClose={() => setPosterModalOpen(false)}
        maxWidth="max-w-md"
        compactHeader
        title={<h2 className="text-lg font-black uppercase">Add Placement Announcement Flyer</h2>}
      >

            <form onSubmit={handleSavePoster} className="space-y-3">
              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Student Name *</label>
                <input
                  type="text"
                  required
                  value={posterForm.name}
                  onChange={(e) => setPosterForm({ ...posterForm, name: e.target.value })}
                  placeholder="e.g. Nishmal"
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Role *</label>
                  <input
                    type="text"
                    required
                    value={posterForm.role}
                    onChange={(e) => setPosterForm({ ...posterForm, role: e.target.value })}
                    placeholder="Junior Videographer"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Company *</label>
                  <input
                    type="text"
                    required
                    value={posterForm.company}
                    onChange={(e) => setPosterForm({ ...posterForm, company: e.target.value })}
                    placeholder="Skillage"
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Instagram Handle (Optional)</label>
                <input
                  type="text"
                  value={posterForm.instagram || ''}
                  onChange={(e) => setPosterForm({ ...posterForm, instagram: e.target.value })}
                  placeholder="@student_handle or https://instagram.com/..."
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-neutral-400 mb-1">Flyer Image *</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={stripImageView(posterForm.posterImage)}
                    onChange={(e) => setPosterForm({ ...posterForm, posterImage: e.target.value })}
                    placeholder="/assets/careers/placements/... or uploaded URL"
                    className="flex-1 px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                  <label className="px-3 py-2 rounded-xl bg-neutral-800 text-xs font-bold text-white flex items-center gap-1 cursor-pointer">
                    <UploadCloud className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleFileUpload(e, 'posters', (url) =>
                          setPosterForm((prev) => ({ ...prev, posterImage: url }))
                        )
                      }
                    />
                  </label>
                </div>
                {posterForm.posterImage && (
                  <div className="mt-2.5">
                    <ImageViewControl
                      value={posterForm.posterImage}
                      aspectClass="aspect-[4/5] max-w-[150px]"
                      fallbackPosition="center top"
                      onChange={(nextUrl) => setPosterForm((prev) => ({ ...prev, posterImage: nextUrl }))}
                    />
                  </div>
                )}
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setPosterModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-neutral-900 text-xs text-neutral-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-white text-black font-extrabold text-xs uppercase"
                >
                  Save Flyer
                </button>
              </div>
            </form>
      </AdminModal>
    </div>
  );
};
