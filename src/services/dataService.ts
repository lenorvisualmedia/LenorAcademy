import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { 
  PLACED_STUDENTS, 
  EVENTS_DATA, 
  PAST_EVENTS_GALLERY, 
  SUCCESS_STORIES,
  PROGRAMMES,
  FACULTY_MENTORS,
  BLOG_POSTS,
  CAMPAIGNS_DATA,
  JOB_OPENINGS,
  INITIAL_EQUIPMENTS,
  FAQS,
  INITIAL_STORY_VIDEOS,
  PlacedStudent, 
  EventItem, 
  PastEventGalleryItem, 
  SuccessStory,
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
import { PLACEMENT_POSTERS, PlacementPoster } from '../data/placementPostersData';

/**
 * Ensures an empty Supabase table is populated with initial static records before
 * adding/editing/deleting a single item, so fallback data never appears to vanish.
 */
const ensureTableSeeded = async (table: string, buildRows: () => any[]): Promise<void> => {
  if (!isSupabaseConfigured()) return;
  try {
    const { count, error } = await supabase
      .from(table)
      .select('id', { count: 'exact', head: true });
    if (error || (count !== null && count > 0)) return;
    const rows = buildRows();
    if (rows.length > 0) {
      await supabase.from(table).upsert(rows, { onConflict: 'id' });
    }
  } catch (err) {
    console.warn(`[dataService] ensureTableSeeded(${table}) warning:`, err);
  }
};

// ============================================================================
// 1. PLACED STUDENTS
// ============================================================================

export interface PlacedStudentRow {
  id: string;
  name: string;
  role: string;
  company: string;
  category: 'Photography' | 'Videography' | 'Editing' | 'Design';
  location: string;
  batch: string;
  career_status?: string | null;
  instagram: string;
  portfolio_url?: string | null;
  portfolio_type?: 'instagram' | 'behance' | 'portfolio' | 'drive' | 'email' | null;
  drive_photo_id?: string | null;
  drive_logo_id?: string | null;
  avatar?: string | null;
  quote?: string | null;
  card_image: string;
  card_preset: 'bursts' | 'stars' | 'shards' | 'cosmos' | 'rainbow' | 'swirl' | 'glitter' | 'gold';
  sort_order?: number;
  created_at?: string;
  updated_at?: string;
}

const mapRowToPlacedStudent = (row: PlacedStudentRow): PlacedStudent => ({
  id: row.id,
  name: row.name,
  role: row.role,
  company: row.company,
  category: row.category,
  location: row.location,
  batch: row.batch,
  careerStatus: row.career_status || undefined,
  instagram: row.instagram,
  portfolioUrl: row.portfolio_url || undefined,
  portfolioType: row.portfolio_type || undefined,
  drivePhotoId: row.drive_photo_id || undefined,
  driveLogoId: row.drive_logo_id || undefined,
  avatar: row.avatar || undefined,
  quote: row.quote || undefined,
  cardImage: row.card_image,
  cardPreset: row.card_preset,
});

const mapPlacedStudentToRow = (student: PlacedStudent, sortOrder: number = 0): PlacedStudentRow => ({
  id: student.id,
  name: student.name,
  role: student.role,
  company: student.company,
  category: student.category,
  location: student.location,
  batch: student.batch,
  career_status: student.careerStatus || null,
  instagram: student.instagram || '',
  portfolio_url: student.portfolioUrl || null,
  portfolio_type: student.portfolioType || 'instagram',
  drive_photo_id: student.drivePhotoId || null,
  drive_logo_id: student.driveLogoId || null,
  avatar: student.avatar || null,
  quote: student.quote || null,
  card_image: student.cardImage,
  card_preset: student.cardPreset,
  sort_order: sortOrder,
});

export const fetchPlacedStudents = async (): Promise<PlacedStudent[]> => {
  if (!isSupabaseConfigured()) {
    return PLACED_STUDENTS;
  }

  try {
    const { data, error } = await supabase
      .from('placed_students')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('[dataService] fetchPlacedStudents error, falling back to static data:', error.message);
      return PLACED_STUDENTS;
    }

    if (!data || data.length === 0) {
      return PLACED_STUDENTS;
    }

    return (data as PlacedStudentRow[]).map(mapRowToPlacedStudent);
  } catch (err) {
    console.warn('[dataService] fetchPlacedStudents exception:', err);
    return PLACED_STUDENTS;
  }
};

const buildDefaultStudentRows = () =>
  PLACED_STUDENTS.map((st, i) => mapPlacedStudentToRow(st, i));

export const restoreDefaultPlacedStudents = async (): Promise<number> => {
  if (!isSupabaseConfigured()) {
    throw new Error('Supabase is not configured.');
  }
  const rows = buildDefaultStudentRows();
  const { error } = await supabase
    .from('placed_students')
    .upsert(rows, { onConflict: 'id' });
  if (error) {
    throw new Error(error.message);
  }
  return rows.length;
};

export const addPlacedStudent = async (student: Omit<PlacedStudent, 'id'> & { id?: string }): Promise<PlacedStudent> => {
  const newStudent: PlacedStudent = {
    ...student,
    id: student.id || `st-${Date.now().toString().slice(-6)}`,
  };

  if (!isSupabaseConfigured()) {
    console.warn('[dataService] Supabase not configured. Simulated add in local memory.');
    return newStudent;
  }

  await ensureTableSeeded('placed_students', buildDefaultStudentRows);

  const { count } = await supabase
    .from('placed_students')
    .select('id', { count: 'exact', head: true });

  const row = mapPlacedStudentToRow(newStudent, count ?? 0);
  const { data, error } = await supabase
    .from('placed_students')
    .insert([row])
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return mapRowToPlacedStudent(data as PlacedStudentRow);
};

export const updatePlacedStudent = async (id: string, updates: Partial<PlacedStudent>): Promise<PlacedStudent> => {
  if (!isSupabaseConfigured()) {
    throw new Error('Supabase is not configured.');
  }

  await ensureTableSeeded('placed_students', buildDefaultStudentRows);

  const payload: Partial<PlacedStudentRow> = {};
  if (updates.name !== undefined) payload.name = updates.name;
  if (updates.role !== undefined) payload.role = updates.role;
  if (updates.company !== undefined) payload.company = updates.company;
  if (updates.category !== undefined) payload.category = updates.category;
  if (updates.location !== undefined) payload.location = updates.location;
  if (updates.batch !== undefined) payload.batch = updates.batch;
  if (updates.careerStatus !== undefined) payload.career_status = updates.careerStatus;
  if (updates.instagram !== undefined) payload.instagram = updates.instagram;
  if (updates.portfolioUrl !== undefined) payload.portfolio_url = updates.portfolioUrl;
  if (updates.portfolioType !== undefined) payload.portfolio_type = updates.portfolioType;
  if (updates.drivePhotoId !== undefined) payload.drive_photo_id = updates.drivePhotoId;
  if (updates.driveLogoId !== undefined) payload.drive_logo_id = updates.driveLogoId;
  if (updates.avatar !== undefined) payload.avatar = updates.avatar;
  if (updates.quote !== undefined) payload.quote = updates.quote;
  if (updates.cardImage !== undefined) payload.card_image = updates.cardImage;
  if (updates.cardPreset !== undefined) payload.card_preset = updates.cardPreset;

  const { data, error } = await supabase
    .from('placed_students')
    .update(payload)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return mapRowToPlacedStudent(data as PlacedStudentRow);
};

export const deletePlacedStudent = async (id: string): Promise<void> => {
  if (!isSupabaseConfigured()) {
    console.warn('[dataService] Supabase not configured. Simulated delete.');
    return;
  }

  await ensureTableSeeded('placed_students', buildDefaultStudentRows);

  const { error } = await supabase
    .from('placed_students')
    .delete()
    .eq('id', id);

  if (error) {
    throw new Error(error.message);
  }
};

export const reorderPlacedStudents = async (orderedIds: string[]): Promise<void> => {
  if (!isSupabaseConfigured() || orderedIds.length === 0) return;
  await ensureTableSeeded('placed_students', buildDefaultStudentRows);

  const results = await Promise.all(
    orderedIds.map((id, idx) =>
      supabase
        .from('placed_students')
        .update({ sort_order: idx, updated_at: new Date().toISOString() })
        .eq('id', id)
    )
  );

  const firstErr = results.find((r) => r.error)?.error;
  if (firstErr) throw new Error(firstErr.message);
};

// ============================================================================
// 2. EVENTS & WORKSHOPS
// ============================================================================

export interface EventRow {
  id: string;
  brand?: string | null;
  title: string;
  category: 'Workshops' | 'Camps' | 'Ceremonies' | 'Open days';
  date: string;
  time: string;
  venue: string;
  description: string;
  image?: string | null;
  status: 'Upcoming' | 'Past';
  registration_open: boolean;
  button_text?: string | null;
  spots_left?: number | null;
  created_at?: string;
  updated_at?: string;
}

const mapRowToEvent = (row: EventRow): EventItem => ({
  id: row.id,
  brand: row.brand || undefined,
  title: row.title,
  category: row.category,
  date: row.date,
  time: row.time,
  venue: row.venue,
  description: row.description,
  image: row.image || undefined,
  status: row.status,
  registrationOpen: row.registration_open,
  buttonText: row.button_text || undefined,
  spotsLeft: row.spots_left || undefined,
});

const mapEventToRow = (event: EventItem): EventRow => ({
  id: event.id,
  brand: event.brand || null,
  title: event.title,
  category: event.category,
  date: event.date,
  time: event.time,
  venue: event.venue,
  description: event.description,
  image: event.image || null,
  status: event.status,
  registration_open: event.registrationOpen,
  button_text: event.buttonText || null,
  spots_left: event.spotsLeft || null,
});

export const fetchEvents = async (): Promise<EventItem[]> => {
  if (!isSupabaseConfigured()) {
    return EVENTS_DATA;
  }

  try {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('[dataService] fetchEvents error, falling back to static data:', error.message);
      return EVENTS_DATA;
    }

    if (!data || data.length === 0) {
      return EVENTS_DATA;
    }

    return (data as EventRow[]).map(mapRowToEvent);
  } catch (err) {
    console.warn('[dataService] fetchEvents exception:', err);
    return EVENTS_DATA;
  }
};

const buildDefaultEventRows = () => EVENTS_DATA.map(mapEventToRow);

export const addEvent = async (event: Omit<EventItem, 'id'> & { id?: string }): Promise<EventItem> => {
  const newEvent: EventItem = {
    ...event,
    id: event.id || `ev-${Date.now().toString().slice(-6)}`,
  };

  if (!isSupabaseConfigured()) {
    return newEvent;
  }

  await ensureTableSeeded('events', buildDefaultEventRows);

  const row = mapEventToRow(newEvent);
  const { data, error } = await supabase
    .from('events')
    .insert([row])
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return mapRowToEvent(data as EventRow);
};

export const updateEvent = async (id: string, updates: Partial<EventItem>): Promise<EventItem> => {
  if (!isSupabaseConfigured()) {
    throw new Error('Supabase is not configured.');
  }

  await ensureTableSeeded('events', buildDefaultEventRows);

  const payload: Partial<EventRow> = {};
  if (updates.title !== undefined) payload.title = updates.title;
  if (updates.brand !== undefined) payload.brand = updates.brand;
  if (updates.category !== undefined) payload.category = updates.category;
  if (updates.date !== undefined) payload.date = updates.date;
  if (updates.time !== undefined) payload.time = updates.time;
  if (updates.venue !== undefined) payload.venue = updates.venue;
  if (updates.description !== undefined) payload.description = updates.description;
  if (updates.image !== undefined) payload.image = updates.image;
  if (updates.status !== undefined) payload.status = updates.status;
  if (updates.registrationOpen !== undefined) payload.registration_open = updates.registrationOpen;
  if (updates.buttonText !== undefined) payload.button_text = updates.buttonText;
  if (updates.spotsLeft !== undefined) payload.spots_left = updates.spotsLeft;

  const { data, error } = await supabase
    .from('events')
    .update(payload)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return mapRowToEvent(data as EventRow);
};

export const deleteEvent = async (id: string): Promise<void> => {
  if (!isSupabaseConfigured()) return;

  await ensureTableSeeded('events', buildDefaultEventRows);

  const { error } = await supabase
    .from('events')
    .delete()
    .eq('id', id);

  if (error) throw new Error(error.message);
};

// ============================================================================
// 3. PAST EVENTS & CAMPUS LIFE GALLERY
// ============================================================================

export interface PastEventGalleryRow {
  id: string;
  title: string;
  category: string;
  category_label: string;
  image: string;
  caption?: string | null;
  date_badge: string;
  aspect?: 'landscape' | 'portrait' | 'wide' | null;
  sort_order?: number;
  created_at?: string;
}

const DEFAULT_GALLERY_LABELS = new Set(['Campus Event', 'Featured Moment', 'Campus Celebration', 'Cultural Fest']);

const mapRowToPastEvent = (row: PastEventGalleryRow): PastEventGalleryItem => {
  const effectiveCategory =
    row.category === 'Cultural Fest' && row.category_label && !DEFAULT_GALLERY_LABELS.has(row.category_label)
      ? row.category_label
      : row.category;

  return {
    id: row.id,
    title: row.title,
    category: effectiveCategory,
    categoryLabel: row.category_label || effectiveCategory,
    image: row.image,
    caption: row.caption || '',
    dateBadge: row.date_badge,
    aspect: row.aspect || 'landscape',
  };
};

export const fetchPastEventsGallery = async (): Promise<PastEventGalleryItem[]> => {
  if (!isSupabaseConfigured()) {
    return PAST_EVENTS_GALLERY;
  }

  try {
    const { data, error } = await supabase
      .from('past_events_gallery')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('[dataService] fetchPastEventsGallery error, using static data:', error.message);
      return PAST_EVENTS_GALLERY;
    }

    if (!data || data.length === 0) {
      return PAST_EVENTS_GALLERY;
    }

    return (data as PastEventGalleryRow[]).map(mapRowToPastEvent);
  } catch (err) {
    console.warn('[dataService] fetchPastEventsGallery exception:', err);
    return PAST_EVENTS_GALLERY;
  }
};

const buildDefaultGalleryRows = () =>
  PAST_EVENTS_GALLERY.map((g, i) => ({
    id: g.id,
    title: g.title,
    category: g.category,
    category_label: g.categoryLabel,
    image: g.image,
    caption: g.caption || null,
    date_badge: g.dateBadge,
    aspect: g.aspect || 'landscape',
    sort_order: i,
  }));

export const addPastEventGalleryItem = async (
  item: Omit<PastEventGalleryItem, 'id'> & { id?: string }
): Promise<PastEventGalleryItem> => {
  const newItem: PastEventGalleryItem = {
    ...item,
    id: item.id || `peg-${Date.now().toString().slice(-6)}`,
  };

  if (!isSupabaseConfigured()) return newItem;

  await ensureTableSeeded('past_events_gallery', buildDefaultGalleryRows);

  const cleanCategory = newItem.category.trim() || 'Cultural Fest';
  const cleanLabel =
    newItem.categoryLabel && !DEFAULT_GALLERY_LABELS.has(newItem.categoryLabel)
      ? newItem.categoryLabel.trim()
      : cleanCategory;

  const row: PastEventGalleryRow = {
    id: newItem.id,
    title: newItem.title,
    category: cleanCategory,
    category_label: cleanLabel,
    image: newItem.image,
    caption: newItem.caption || null,
    date_badge: newItem.dateBadge,
    aspect: newItem.aspect || 'landscape',
  };

  let { data, error } = await supabase
    .from('past_events_gallery')
    .insert([row])
    .select()
    .single();

  // If the database still has the initial 3-value CHECK constraint, store the custom name
  // in category_label while satisfying the constraint transparently.
  if (error && (error.message.includes('check constraint') || error.code === '23514')) {
    const fallbackRes = await supabase
      .from('past_events_gallery')
      .insert([{ ...row, category: 'Cultural Fest', category_label: cleanCategory }])
      .select()
      .single();
    data = fallbackRes.data;
    error = fallbackRes.error;
  }

  if (error) throw new Error(error.message);

  return mapRowToPastEvent(data as PastEventGalleryRow);
};

export const deletePastEventGalleryItem = async (id: string): Promise<void> => {
  if (!isSupabaseConfigured()) return;
  await ensureTableSeeded('past_events_gallery', buildDefaultGalleryRows);
  const { error } = await supabase
    .from('past_events_gallery')
    .delete()
    .eq('id', id);

  if (error) throw new Error(error.message);
};

// ============================================================================
// 4. SUCCESS STORIES
// ============================================================================

export interface SuccessStoryRow {
  id: string;
  student_name: string;
  category: 'Photography' | 'Videography' | 'Video Editing' | 'Design';
  course: string;
  batch: string;
  quote: string;
  joined_year: string;
  learned_module: string;
  current_role: string;
  current_company: string;
  location: string;
  image: string;
  image_alt?: string | null;
  detailed_story?: string | null;
  instagram?: string | null;
  image_position?: string | null;
  sort_order?: number;
  created_at?: string;
  updated_at?: string;
}

const mapRowToSuccessStory = (row: SuccessStoryRow): SuccessStory => ({
  id: row.id,
  studentName: row.student_name,
  category: row.category,
  course: row.course,
  batch: row.batch,
  quote: row.quote,
  joinedYear: row.joined_year,
  learnedModule: row.learned_module,
  currentRole: row.current_role,
  currentCompany: row.current_company,
  location: row.location,
  image: row.image,
  imageAlt: row.image_alt || row.student_name,
  detailedStory: row.detailed_story || undefined,
  instagram: row.instagram || undefined,
  imagePosition: row.image_position || undefined,
});

const mapSuccessStoryToRow = (story: SuccessStory): SuccessStoryRow => ({
  id: story.id,
  student_name: story.studentName,
  category: story.category,
  course: story.course,
  batch: story.batch,
  quote: story.quote,
  joined_year: story.joinedYear,
  learned_module: story.learnedModule,
  current_role: story.currentRole,
  current_company: story.currentCompany,
  location: story.location,
  image: story.image,
  image_alt: story.imageAlt || story.studentName,
  detailed_story: story.detailedStory || null,
  instagram: story.instagram || null,
  image_position: story.imagePosition || null,
});

export const fetchSuccessStories = async (): Promise<SuccessStory[]> => {
  if (!isSupabaseConfigured()) {
    return SUCCESS_STORIES;
  }

  try {
    const { data, error } = await supabase
      .from('success_stories')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('[dataService] fetchSuccessStories error, using static fallback:', error.message);
      return SUCCESS_STORIES;
    }

    if (!data || data.length === 0) {
      return SUCCESS_STORIES;
    }

    return (data as SuccessStoryRow[]).map(mapRowToSuccessStory);
  } catch (err) {
    console.warn('[dataService] fetchSuccessStories exception:', err);
    return SUCCESS_STORIES;
  }
};

const buildDefaultStoryRows = () => SUCCESS_STORIES.map(mapSuccessStoryToRow);

export const addSuccessStory = async (story: Omit<SuccessStory, 'id'> & { id?: string }): Promise<SuccessStory> => {
  const newStory: SuccessStory = {
    ...story,
    id: story.id || `ss-${Date.now().toString().slice(-6)}`,
  };

  if (!isSupabaseConfigured()) return newStory;

  await ensureTableSeeded('success_stories', buildDefaultStoryRows);

  const row = mapSuccessStoryToRow(newStory);
  const { data, error } = await supabase
    .from('success_stories')
    .insert([row])
    .select()
    .single();

  if (error) throw new Error(error.message);

  return mapRowToSuccessStory(data as SuccessStoryRow);
};

export const updateSuccessStory = async (id: string, updates: Partial<SuccessStory>): Promise<SuccessStory> => {
  if (!isSupabaseConfigured()) throw new Error('Supabase not configured.');

  await ensureTableSeeded('success_stories', buildDefaultStoryRows);

  const payload: Partial<SuccessStoryRow> = {};
  if (updates.studentName !== undefined) payload.student_name = updates.studentName;
  if (updates.category !== undefined) payload.category = updates.category;
  if (updates.course !== undefined) payload.course = updates.course;
  if (updates.batch !== undefined) payload.batch = updates.batch;
  if (updates.quote !== undefined) payload.quote = updates.quote;
  if (updates.joinedYear !== undefined) payload.joined_year = updates.joinedYear;
  if (updates.learnedModule !== undefined) payload.learned_module = updates.learnedModule;
  if (updates.currentRole !== undefined) payload.current_role = updates.currentRole;
  if (updates.currentCompany !== undefined) payload.current_company = updates.currentCompany;
  if (updates.location !== undefined) payload.location = updates.location;
  if (updates.image !== undefined) payload.image = updates.image;
  if (updates.imageAlt !== undefined) payload.image_alt = updates.imageAlt;
  if (updates.detailedStory !== undefined) payload.detailed_story = updates.detailedStory;
  if (updates.instagram !== undefined) payload.instagram = updates.instagram;
  if (updates.imagePosition !== undefined) payload.image_position = updates.imagePosition;

  const { data, error } = await supabase
    .from('success_stories')
    .update(payload)
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(error.message);

  return mapRowToSuccessStory(data as SuccessStoryRow);
};

export const deleteSuccessStory = async (id: string): Promise<void> => {
  if (!isSupabaseConfigured()) return;
  await ensureTableSeeded('success_stories', buildDefaultStoryRows);
  const { error } = await supabase
    .from('success_stories')
    .delete()
    .eq('id', id);

  if (error) throw new Error(error.message);
};

// ============================================================================
// 5. PLACEMENT POSTERS
// ============================================================================

export interface PlacementPosterRow {
  id: string;
  name: string;
  role: string;
  company: string;
  category: 'All' | 'Videography' | 'Photography' | 'Editing' | 'Design' | 'Faculty' | 'Entrepreneur';
  type: 'Placed' | 'Entrepreneur' | 'Faculty';
  location: string;
  is_gulf: boolean;
  poster_image: string;
  highlight?: string | null;
  instagram?: string | null;
  sort_order?: number;
  created_at?: string;
}

const mapRowToPoster = (row: PlacementPosterRow): PlacementPoster => ({
  id: row.id,
  name: row.name,
  role: row.role,
  company: row.company,
  category: row.category,
  type: row.type,
  location: row.location,
  isGulf: row.is_gulf,
  posterImage: row.poster_image,
  highlight: row.highlight || undefined,
  instagram: row.instagram || undefined,
});

export const fetchPlacementPosters = async (): Promise<PlacementPoster[]> => {
  if (!isSupabaseConfigured()) {
    return PLACEMENT_POSTERS;
  }

  try {
    let { data, error } = await supabase
      .from('placement_posters')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });

    if (error) {
      // Fallback if sort_order column hasn't been added yet
      const fallbackRes = await supabase
        .from('placement_posters')
        .select('*')
        .order('created_at', { ascending: false });
      data = fallbackRes.data;
      error = fallbackRes.error;
    }

    if (error) {
      console.warn('[dataService] fetchPlacementPosters error, using static fallback:', error.message);
      return PLACEMENT_POSTERS;
    }

    if (!data || data.length === 0) {
      return PLACEMENT_POSTERS;
    }

    return (data as PlacementPosterRow[]).map(mapRowToPoster);
  } catch (err) {
    console.warn('[dataService] fetchPlacementPosters exception:', err);
    return PLACEMENT_POSTERS;
  }
};

const buildDefaultPosterRows = () =>
  PLACEMENT_POSTERS.map((p) => ({
    id: p.id,
    name: p.name,
    role: p.role,
    company: p.company,
    category: p.category,
    type: p.type,
    location: p.location,
    is_gulf: !!p.isGulf,
    poster_image: p.posterImage,
    highlight: p.highlight || null,
  }));

export const addPlacementPoster = async (poster: Omit<PlacementPoster, 'id'> & { id?: string }): Promise<PlacementPoster> => {
  const newPoster: PlacementPoster = {
    ...poster,
    id: poster.id || `pl-${Date.now().toString().slice(-6)}`,
  };

  if (!isSupabaseConfigured()) return newPoster;

  await ensureTableSeeded('placement_posters', buildDefaultPosterRows);

  const row: PlacementPosterRow = {
    id: newPoster.id,
    name: newPoster.name,
    role: newPoster.role,
    company: newPoster.company,
    category: newPoster.category,
    type: newPoster.type,
    location: newPoster.location,
    is_gulf: !!newPoster.isGulf,
    poster_image: newPoster.posterImage,
    highlight: newPoster.highlight || null,
    ...(newPoster.instagram?.trim() ? { instagram: newPoster.instagram.trim() } : {}),
  };

  const { data, error } = await supabase
    .from('placement_posters')
    .insert([row])
    .select()
    .single();

  if (error) throw new Error(error.message);

  return mapRowToPoster(data as PlacementPosterRow);
};

export const deletePlacementPoster = async (id: string): Promise<void> => {
  if (!isSupabaseConfigured()) return;
  await ensureTableSeeded('placement_posters', buildDefaultPosterRows);
  const { error } = await supabase
    .from('placement_posters')
    .delete()
    .eq('id', id);

  if (error) throw new Error(error.message);
};

export const reorderPlacementPosters = async (orderedIds: string[]): Promise<void> => {
  if (!isSupabaseConfigured() || orderedIds.length === 0) return;
  await ensureTableSeeded('placement_posters', buildDefaultPosterRows);

  const results = await Promise.all(
    orderedIds.map((id, idx) =>
      supabase
        .from('placement_posters')
        .update({ sort_order: idx })
        .eq('id', id)
    )
  );

  const firstErr = results.find((r) => r.error)?.error;
  if (firstErr) throw new Error(firstErr.message);
};

// ============================================================================
// 6. STORAGE: MEDIA UPLOADS
// ============================================================================

export const uploadMediaFile = async (
  file: File, 
  folder: 'students' | 'events' | 'gallery' | 'stories' | 'posters' | 'mentors' | 'blogs' | 'campaigns' | 'story-videos' = 'students'
): Promise<string> => {
  if (!isSupabaseConfigured()) {
    throw new Error('Supabase is not configured. Please set your credentials in .env to upload media.');
  }

  const cleanName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
  const filePath = `${folder}/${Date.now()}-${cleanName}`;

  const { data, error } = await supabase.storage
    .from('academy-media')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (error) {
    throw new Error(`Upload failed: ${error.message}`);
  }

  const { data: urlData } = supabase.storage
    .from('academy-media')
    .getPublicUrl(data.path);

  return urlData.publicUrl;
};

// ============================================================================
// 7. PROGRAMMES (COURSES)
// ============================================================================

export interface ProgramRow {
  id: string;
  name: string;
  duration: string;
  badge: string;
  modules_count: string;
  description: string;
  featured: boolean;
  price: string;
  installments?: string | null;
  modules: string[];
  highlights: string[];
  category?: 'Flagship' | 'Diploma' | 'Fast-Track' | 'Crash Course' | null;
  track?: 'flagship' | 'diploma' | 'short' | null;
  certification?: string | null;
  eligibility?: string | null;
  batch_size?: string | null;
  software_count?: string | null;
  sort_order?: number;
  created_at?: string;
  updated_at?: string;
}

const mapRowToProgram = (row: ProgramRow): Program => ({
  id: row.id,
  name: row.name,
  duration: row.duration,
  badge: row.badge,
  modulesCount: row.modules_count,
  description: row.description,
  featured: row.featured,
  price: row.price,
  installments: row.installments || '',
  modules: Array.isArray(row.modules) ? row.modules : [],
  highlights: Array.isArray(row.highlights) ? row.highlights : [],
  category: row.category || undefined,
  track: row.track || undefined,
  certification: row.certification || undefined,
  eligibility: row.eligibility || undefined,
  batchSize: row.batch_size || undefined,
  softwareCount: row.software_count || undefined,
});

const mapProgramToRow = (p: Program, sortOrder: number = 0): ProgramRow => ({
  id: p.id,
  name: p.name,
  duration: p.duration,
  badge: p.badge,
  modules_count: p.modulesCount,
  description: p.description,
  featured: p.featured,
  price: p.price,
  installments: p.installments || null,
  modules: p.modules || [],
  highlights: p.highlights || [],
  category: p.category || null,
  track: p.track || null,
  certification: p.certification || null,
  eligibility: p.eligibility || null,
  batch_size: p.batchSize || null,
  software_count: p.softwareCount || null,
  sort_order: sortOrder,
});

export const fetchPrograms = async (): Promise<Program[]> => {
  if (!isSupabaseConfigured()) return PROGRAMMES;

  try {
    const { data, error } = await supabase
      .from('programs')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) return PROGRAMMES;
    return (data as ProgramRow[]).map(mapRowToProgram);
  } catch (err) {
    console.warn('[dataService] fetchPrograms exception:', err);
    return PROGRAMMES;
  }
};

const buildDefaultProgramRows = () => PROGRAMMES.map((p, i) => mapProgramToRow(p, i));

export const addProgram = async (program: Omit<Program, 'id'> & { id?: string }): Promise<Program> => {
  const slug = program.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'prog';
  const newProg: Program = {
    ...program,
    id: program.id || `${slug}-${Date.now().toString().slice(-4)}`,
  };

  if (!isSupabaseConfigured()) return newProg;

  await ensureTableSeeded('programs', buildDefaultProgramRows);

  const row = mapProgramToRow(newProg);
  const { data, error } = await supabase.from('programs').insert([row]).select().single();
  if (error) throw new Error(error.message);
  return mapRowToProgram(data as ProgramRow);
};

export const updateProgram = async (id: string, updates: Partial<Program>): Promise<Program> => {
  if (!isSupabaseConfigured()) throw new Error('Supabase not configured.');

  await ensureTableSeeded('programs', buildDefaultProgramRows);

  const payload: Partial<ProgramRow> = {};
  if (updates.name !== undefined) payload.name = updates.name;
  if (updates.duration !== undefined) payload.duration = updates.duration;
  if (updates.badge !== undefined) payload.badge = updates.badge;
  if (updates.modulesCount !== undefined) payload.modules_count = updates.modulesCount;
  if (updates.description !== undefined) payload.description = updates.description;
  if (updates.featured !== undefined) payload.featured = updates.featured;
  if (updates.price !== undefined) payload.price = updates.price;
  if (updates.installments !== undefined) payload.installments = updates.installments;
  if (updates.modules !== undefined) payload.modules = updates.modules;
  if (updates.highlights !== undefined) payload.highlights = updates.highlights;
  if (updates.category !== undefined) payload.category = updates.category;
  if (updates.track !== undefined) payload.track = updates.track;
  if (updates.certification !== undefined) payload.certification = updates.certification;
  if (updates.eligibility !== undefined) payload.eligibility = updates.eligibility;
  if (updates.batchSize !== undefined) payload.batch_size = updates.batchSize;
  if (updates.softwareCount !== undefined) payload.software_count = updates.softwareCount;

  const { data, error } = await supabase.from('programs').update(payload).eq('id', id).select().single();
  if (error) throw new Error(error.message);
  return mapRowToProgram(data as ProgramRow);
};

export const deleteProgram = async (id: string): Promise<void> => {
  if (!isSupabaseConfigured()) return;
  await ensureTableSeeded('programs', buildDefaultProgramRows);
  const { error } = await supabase.from('programs').delete().eq('id', id);
  if (error) throw new Error(error.message);
};

// ============================================================================
// 8. FACULTY MENTORS
// ============================================================================

export interface FacultyMentorRow {
  id: string;
  name: string;
  designation: string;
  experience: string;
  badge: string;
  specialisations: string[];
  specialisation_text?: string | null;
  tools: string[];
  quote: string;
  image: string;
  image_position?: string | null;
  sort_order?: number;
  created_at?: string;
  updated_at?: string;
}

const mapRowToMentor = (row: FacultyMentorRow): FacultyMentor => ({
  id: row.id,
  name: row.name,
  designation: row.designation,
  experience: row.experience,
  badge: row.badge,
  specialisations: Array.isArray(row.specialisations) ? row.specialisations : [],
  specialisationText: row.specialisation_text || undefined,
  tools: Array.isArray(row.tools) ? row.tools : [],
  quote: row.quote,
  image: row.image,
  imagePosition: row.image_position || undefined,
});

const mapMentorToRow = (m: FacultyMentor, sortOrder: number = 0): FacultyMentorRow => ({
  id: m.id,
  name: m.name,
  designation: m.designation,
  experience: m.experience,
  badge: m.badge,
  specialisations: m.specialisations || [],
  specialisation_text: m.specialisationText || null,
  tools: m.tools || [],
  quote: m.quote,
  image: m.image,
  image_position: m.imagePosition || null,
  sort_order: sortOrder,
});

export const fetchMentors = async (): Promise<FacultyMentor[]> => {
  if (!isSupabaseConfigured()) return FACULTY_MENTORS;

  try {
    const { data, error } = await supabase
      .from('faculty_mentors')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) return FACULTY_MENTORS;
    return (data as FacultyMentorRow[]).map(mapRowToMentor);
  } catch (err) {
    console.warn('[dataService] fetchMentors exception:', err);
    return FACULTY_MENTORS;
  }
};

const buildDefaultMentorRows = () => FACULTY_MENTORS.map((m, i) => mapMentorToRow(m, i));

export const addMentor = async (mentor: Omit<FacultyMentor, 'id'> & { id?: string }): Promise<FacultyMentor> => {
  const slug = mentor.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'mentor';
  const newMentor: FacultyMentor = {
    ...mentor,
    id: mentor.id || `${slug}-${Date.now().toString().slice(-4)}`,
  };

  if (!isSupabaseConfigured()) return newMentor;

  await ensureTableSeeded('faculty_mentors', buildDefaultMentorRows);

  const { count } = await supabase
    .from('faculty_mentors')
    .select('id', { count: 'exact', head: true });

  const row = mapMentorToRow(newMentor, count ?? 0);
  const { data, error } = await supabase.from('faculty_mentors').insert([row]).select().single();
  if (error) throw new Error(error.message);
  return mapRowToMentor(data as FacultyMentorRow);
};

export const updateMentor = async (id: string, updates: Partial<FacultyMentor>): Promise<FacultyMentor> => {
  if (!isSupabaseConfigured()) throw new Error('Supabase not configured.');

  await ensureTableSeeded('faculty_mentors', buildDefaultMentorRows);

  const payload: Partial<FacultyMentorRow> = {};
  if (updates.name !== undefined) payload.name = updates.name;
  if (updates.designation !== undefined) payload.designation = updates.designation;
  if (updates.experience !== undefined) payload.experience = updates.experience;
  if (updates.badge !== undefined) payload.badge = updates.badge;
  if (updates.specialisations !== undefined) payload.specialisations = updates.specialisations;
  if (updates.specialisationText !== undefined) payload.specialisation_text = updates.specialisationText;
  if (updates.tools !== undefined) payload.tools = updates.tools;
  if (updates.quote !== undefined) payload.quote = updates.quote;
  if (updates.image !== undefined) payload.image = updates.image;
  if (updates.imagePosition !== undefined) payload.image_position = updates.imagePosition;

  const { data, error } = await supabase.from('faculty_mentors').update(payload).eq('id', id).select().single();
  if (error) throw new Error(error.message);
  return mapRowToMentor(data as FacultyMentorRow);
};

export const deleteMentor = async (id: string): Promise<void> => {
  if (!isSupabaseConfigured()) return;
  await ensureTableSeeded('faculty_mentors', buildDefaultMentorRows);
  const { error } = await supabase.from('faculty_mentors').delete().eq('id', id);
  if (error) throw new Error(error.message);
};

export const reorderMentors = async (orderedIds: string[]): Promise<void> => {
  if (!isSupabaseConfigured() || orderedIds.length === 0) return;
  await ensureTableSeeded('faculty_mentors', buildDefaultMentorRows);

  const results = await Promise.all(
    orderedIds.map((id, idx) =>
      supabase
        .from('faculty_mentors')
        .update({ sort_order: idx, updated_at: new Date().toISOString() })
        .eq('id', id)
    )
  );

  const firstErr = results.find((r) => r.error)?.error;
  if (firstErr) throw new Error(firstErr.message);
};

// ============================================================================
// 9. BLOG POSTS
// ============================================================================

export interface BlogPostRow {
  id: string;
  title: string;
  category: 'Photography' | 'Videography' | 'Editing' | 'Design' | 'Careers';
  read_time: string;
  date: string;
  summary: string;
  author: string;
  author_role: string;
  image: string;
  image_alt?: string | null;
  featured: boolean;
  content: string[];
  sort_order?: number;
  created_at?: string;
  updated_at?: string;
}

const mapRowToBlogPost = (row: BlogPostRow): BlogPost => ({
  id: row.id,
  title: row.title,
  category: row.category,
  readTime: row.read_time,
  date: row.date,
  summary: row.summary,
  author: row.author,
  authorRole: row.author_role,
  image: row.image,
  imageAlt: row.image_alt || row.title,
  featured: row.featured,
  content: Array.isArray(row.content) ? row.content : [],
});

const mapBlogPostToRow = (b: BlogPost, sortOrder: number = 0): BlogPostRow => ({
  id: b.id,
  title: b.title,
  category: b.category,
  read_time: b.readTime,
  date: b.date,
  summary: b.summary,
  author: b.author,
  author_role: b.authorRole,
  image: b.image,
  image_alt: b.imageAlt || b.title,
  featured: !!b.featured,
  content: b.content || [],
  sort_order: sortOrder,
});

export const fetchBlogPosts = async (): Promise<BlogPost[]> => {
  if (!isSupabaseConfigured()) return BLOG_POSTS;

  try {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) return BLOG_POSTS;
    return (data as BlogPostRow[]).map(mapRowToBlogPost);
  } catch (err) {
    console.warn('[dataService] fetchBlogPosts exception:', err);
    return BLOG_POSTS;
  }
};

const buildDefaultBlogRows = () => BLOG_POSTS.map((b, i) => mapBlogPostToRow(b, i));

export const addBlogPost = async (post: Omit<BlogPost, 'id'> & { id?: string }): Promise<BlogPost> => {
  const newPost: BlogPost = {
    ...post,
    id: post.id || `blog-${Date.now().toString().slice(-6)}`,
  };

  if (!isSupabaseConfigured()) return newPost;

  await ensureTableSeeded('blog_posts', buildDefaultBlogRows);

  const row = mapBlogPostToRow(newPost);
  const { data, error } = await supabase.from('blog_posts').insert([row]).select().single();
  if (error) throw new Error(error.message);
  return mapRowToBlogPost(data as BlogPostRow);
};

export const updateBlogPost = async (id: string, updates: Partial<BlogPost>): Promise<BlogPost> => {
  if (!isSupabaseConfigured()) throw new Error('Supabase not configured.');

  await ensureTableSeeded('blog_posts', buildDefaultBlogRows);

  const payload: Partial<BlogPostRow> = {};
  if (updates.title !== undefined) payload.title = updates.title;
  if (updates.category !== undefined) payload.category = updates.category;
  if (updates.readTime !== undefined) payload.read_time = updates.readTime;
  if (updates.date !== undefined) payload.date = updates.date;
  if (updates.summary !== undefined) payload.summary = updates.summary;
  if (updates.author !== undefined) payload.author = updates.author;
  if (updates.authorRole !== undefined) payload.author_role = updates.authorRole;
  if (updates.image !== undefined) payload.image = updates.image;
  if (updates.imageAlt !== undefined) payload.image_alt = updates.imageAlt;
  if (updates.featured !== undefined) payload.featured = updates.featured;
  if (updates.content !== undefined) payload.content = updates.content;

  const { data, error } = await supabase.from('blog_posts').update(payload).eq('id', id).select().single();
  if (error) throw new Error(error.message);
  return mapRowToBlogPost(data as BlogPostRow);
};

export const deleteBlogPost = async (id: string): Promise<void> => {
  if (!isSupabaseConfigured()) return;
  await ensureTableSeeded('blog_posts', buildDefaultBlogRows);
  const { error } = await supabase.from('blog_posts').delete().eq('id', id);
  if (error) throw new Error(error.message);
};

// ============================================================================
// 10. CAMPAIGNS & OUTREACH INITIATIVES
// ============================================================================

export interface CampaignRow {
  id: string;
  title: string;
  description: string;
  date: string;
  badge?: string | null;
  status: 'Upcoming' | 'Past';
  button_text?: string | null;
  image?: string | null;
  sort_order?: number;
  created_at?: string;
  updated_at?: string;
}

const mapRowToCampaign = (row: CampaignRow): CampaignItem => ({
  id: row.id,
  title: row.title,
  description: row.description,
  date: row.date,
  badge: row.badge || undefined,
  status: row.status,
  buttonText: row.button_text || undefined,
  image: row.image || undefined,
  sortOrder: row.sort_order,
});

const mapCampaignToRow = (c: CampaignItem, sortOrder: number = 0): CampaignRow => ({
  id: c.id,
  title: c.title,
  description: c.description,
  date: c.date,
  badge: c.badge || null,
  status: c.status,
  button_text: c.buttonText || null,
  image: c.image || null,
  sort_order: c.sortOrder ?? sortOrder,
});

export const fetchCampaigns = async (): Promise<CampaignItem[]> => {
  if (!isSupabaseConfigured()) return CAMPAIGNS_DATA;

  try {
    const { data, error } = await supabase
      .from('campaigns')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) return CAMPAIGNS_DATA;
    return (data as CampaignRow[]).map(mapRowToCampaign);
  } catch (err) {
    console.warn('[dataService] fetchCampaigns exception:', err);
    return CAMPAIGNS_DATA;
  }
};

const buildDefaultCampaignRows = () => CAMPAIGNS_DATA.map((c, i) => mapCampaignToRow(c, i));

export const addCampaign = async (camp: Omit<CampaignItem, 'id'> & { id?: string }): Promise<CampaignItem> => {
  const newCamp: CampaignItem = {
    ...camp,
    id: camp.id || `camp-${Date.now().toString().slice(-6)}`,
  };

  if (!isSupabaseConfigured()) return newCamp;

  await ensureTableSeeded('campaigns', buildDefaultCampaignRows);

  const row = mapCampaignToRow(newCamp);
  const { data, error } = await supabase.from('campaigns').insert([row]).select().single();
  if (error) throw new Error(error.message);
  return mapRowToCampaign(data as CampaignRow);
};

export const updateCampaign = async (id: string, updates: Partial<CampaignItem>): Promise<CampaignItem> => {
  if (!isSupabaseConfigured()) throw new Error('Supabase not configured.');

  await ensureTableSeeded('campaigns', buildDefaultCampaignRows);

  const payload: Partial<CampaignRow> = {};
  if (updates.title !== undefined) payload.title = updates.title;
  if (updates.description !== undefined) payload.description = updates.description;
  if (updates.date !== undefined) payload.date = updates.date;
  if (updates.badge !== undefined) payload.badge = updates.badge;
  if (updates.status !== undefined) payload.status = updates.status;
  if (updates.buttonText !== undefined) payload.button_text = updates.buttonText;
  if (updates.image !== undefined) payload.image = updates.image;
  if (updates.sortOrder !== undefined) payload.sort_order = updates.sortOrder;

  const { data, error } = await supabase.from('campaigns').update(payload).eq('id', id).select().single();
  if (error) throw new Error(error.message);
  return mapRowToCampaign(data as CampaignRow);
};

export const deleteCampaign = async (id: string): Promise<void> => {
  if (!isSupabaseConfigured()) return;
  await ensureTableSeeded('campaigns', buildDefaultCampaignRows);
  const { error } = await supabase.from('campaigns').delete().eq('id', id);
  if (error) throw new Error(error.message);
};

// ============================================================================
// 11. JOB OPENINGS (CAREERS)
// ============================================================================

export interface JobOpeningRow {
  id: string;
  title: string;
  craft: string;
  type: string;
  location: string;
  description: string;
  requirements: string[];
  sort_order?: number;
  created_at?: string;
  updated_at?: string;
}

const mapRowToJob = (row: JobOpeningRow): JobOpening => ({
  id: row.id,
  title: row.title,
  craft: row.craft,
  type: row.type,
  location: row.location,
  description: row.description,
  requirements: Array.isArray(row.requirements) ? row.requirements : [],
});

const mapJobToRow = (j: JobOpening, sortOrder: number = 0): JobOpeningRow => ({
  id: j.id,
  title: j.title,
  craft: j.craft,
  type: j.type,
  location: j.location,
  description: j.description,
  requirements: j.requirements || [],
  sort_order: sortOrder,
});

export const fetchJobOpenings = async (): Promise<JobOpening[]> => {
  if (!isSupabaseConfigured()) return JOB_OPENINGS;

  try {
    const { data, error } = await supabase
      .from('job_openings')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) return JOB_OPENINGS;
    return (data as JobOpeningRow[]).map(mapRowToJob);
  } catch (err) {
    console.warn('[dataService] fetchJobOpenings exception:', err);
    return JOB_OPENINGS;
  }
};

const buildDefaultJobRows = () => JOB_OPENINGS.map((j, i) => mapJobToRow(j, i));

export const addJobOpening = async (job: Omit<JobOpening, 'id'> & { id?: string }): Promise<JobOpening> => {
  const newJob: JobOpening = {
    ...job,
    id: job.id || `job-${Date.now().toString().slice(-6)}`,
  };

  if (!isSupabaseConfigured()) return newJob;

  await ensureTableSeeded('job_openings', buildDefaultJobRows);

  const row = mapJobToRow(newJob);
  const { data, error } = await supabase.from('job_openings').insert([row]).select().single();
  if (error) throw new Error(error.message);
  return mapRowToJob(data as JobOpeningRow);
};

export const updateJobOpening = async (id: string, updates: Partial<JobOpening>): Promise<JobOpening> => {
  if (!isSupabaseConfigured()) throw new Error('Supabase not configured.');

  await ensureTableSeeded('job_openings', buildDefaultJobRows);

  const payload: Partial<JobOpeningRow> = {};
  if (updates.title !== undefined) payload.title = updates.title;
  if (updates.craft !== undefined) payload.craft = updates.craft;
  if (updates.type !== undefined) payload.type = updates.type;
  if (updates.location !== undefined) payload.location = updates.location;
  if (updates.description !== undefined) payload.description = updates.description;
  if (updates.requirements !== undefined) payload.requirements = updates.requirements;

  const { data, error } = await supabase.from('job_openings').update(payload).eq('id', id).select().single();
  if (error) throw new Error(error.message);
  return mapRowToJob(data as JobOpeningRow);
};

export const deleteJobOpening = async (id: string): Promise<void> => {
  if (!isSupabaseConfigured()) return;
  await ensureTableSeeded('job_openings', buildDefaultJobRows);
  const { error } = await supabase.from('job_openings').delete().eq('id', id);
  if (error) throw new Error(error.message);
};

// ============================================================================
// 12. STUDIO EQUIPMENTS & GEAR INVENTORY
// ============================================================================

export interface EquipmentRow {
  id: string;
  section: EquipmentSection;
  name: string;
  brand: string;
  model?: string | null;
  category: string;
  badge?: string | null;
  quantity: number;
  sort_order?: number;
  created_at?: string;
  updated_at?: string;
}

const mapRowToEquipment = (row: EquipmentRow): EquipmentItem => ({
  id: row.id,
  section: row.section,
  name: row.name,
  brand: row.brand || '',
  model: row.model || undefined,
  category: row.category || '',
  badge: row.badge || undefined,
  quantity: Number(row.quantity) || 1,
  sortOrder: row.sort_order ?? 0,
});

const mapEquipmentToRow = (eq: EquipmentItem, sortOrder: number = 0): EquipmentRow => ({
  id: eq.id,
  section: eq.section,
  name: eq.name,
  brand: eq.brand || '',
  model: eq.model || null,
  category: eq.category || '',
  badge: eq.badge || null,
  quantity: Math.max(0, Number(eq.quantity) || 1),
  sort_order: eq.sortOrder ?? sortOrder,
});

export const fetchEquipments = async (): Promise<EquipmentItem[]> => {
  if (!isSupabaseConfigured()) return INITIAL_EQUIPMENTS;

  try {
    const { data, error } = await supabase
      .from('equipments')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true });

    if (error || !data || data.length === 0) return INITIAL_EQUIPMENTS;
    return (data as EquipmentRow[]).map(mapRowToEquipment);
  } catch (err) {
    console.warn('[dataService] fetchEquipments exception:', err);
    return INITIAL_EQUIPMENTS;
  }
};

const buildDefaultEquipmentRows = () => INITIAL_EQUIPMENTS.map((eq, i) => mapEquipmentToRow(eq, i));

export const addEquipment = async (eq: Omit<EquipmentItem, 'id'> & { id?: string }): Promise<EquipmentItem> => {
  const newEquipment: EquipmentItem = {
    ...eq,
    id: eq.id || `eq-${eq.section}-${Date.now().toString().slice(-6)}`,
  };

  if (!isSupabaseConfigured()) return newEquipment;

  await ensureTableSeeded('equipments', buildDefaultEquipmentRows);

  const row = mapEquipmentToRow(newEquipment, INITIAL_EQUIPMENTS.length + 1);
  const { data, error } = await supabase.from('equipments').insert([row]).select().single();
  if (error) throw new Error(error.message);
  return mapRowToEquipment(data as EquipmentRow);
};

export const updateEquipment = async (id: string, updates: Partial<EquipmentItem>): Promise<EquipmentItem> => {
  if (!isSupabaseConfigured()) throw new Error('Supabase not configured.');

  await ensureTableSeeded('equipments', buildDefaultEquipmentRows);

  const payload: Partial<EquipmentRow> = {};
  if (updates.section !== undefined) payload.section = updates.section;
  if (updates.name !== undefined) payload.name = updates.name;
  if (updates.brand !== undefined) payload.brand = updates.brand;
  if (updates.model !== undefined) payload.model = updates.model || null;
  if (updates.category !== undefined) payload.category = updates.category;
  if (updates.badge !== undefined) payload.badge = updates.badge || null;
  if (updates.quantity !== undefined) payload.quantity = Math.max(0, Number(updates.quantity) || 1);
  if (updates.sortOrder !== undefined) payload.sort_order = updates.sortOrder;

  const { data, error } = await supabase.from('equipments').update(payload).eq('id', id).select().single();
  if (error) throw new Error(error.message);
  return mapRowToEquipment(data as EquipmentRow);
};

export const deleteEquipment = async (id: string): Promise<void> => {
  if (!isSupabaseConfigured()) return;
  await ensureTableSeeded('equipments', buildDefaultEquipmentRows);
  const { error } = await supabase.from('equipments').delete().eq('id', id);
  if (error) throw new Error(error.message);
};

// ============================================================================
// 13. FAQs (FREQUENTLY ASKED QUESTIONS)
// ============================================================================

export interface FaqRow {
  id: string;
  question: string;
  answer: string;
  category: string;
  sort_order?: number;
  created_at?: string;
  updated_at?: string;
}

const mapRowToFaq = (row: FaqRow): FAQItem => ({
  id: row.id,
  question: row.question,
  answer: row.answer,
  category: row.category || 'Courses & Eligibility',
  sortOrder: row.sort_order ?? 0,
});

const mapFaqToRow = (faq: FAQItem, sortOrder: number = 0): FaqRow => ({
  id: faq.id,
  question: faq.question,
  answer: faq.answer,
  category: faq.category || 'Courses & Eligibility',
  sort_order: faq.sortOrder ?? sortOrder,
});

export const fetchFaqs = async (): Promise<FAQItem[]> => {
  if (!isSupabaseConfigured()) return FAQS;

  try {
    const { data, error } = await supabase
      .from('faqs')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true });

    if (error || !data || data.length === 0) return FAQS;
    return (data as FaqRow[]).map(mapRowToFaq);
  } catch (err) {
    console.warn('[dataService] fetchFaqs exception:', err);
    return FAQS;
  }
};

const buildDefaultFaqRows = () => FAQS.map((f, i) => mapFaqToRow(f, i));

export const addFaq = async (faq: Omit<FAQItem, 'id'> & { id?: string }): Promise<FAQItem> => {
  const newFaq: FAQItem = {
    ...faq,
    id: faq.id || `faq-${Date.now().toString().slice(-6)}`,
  };

  if (!isSupabaseConfigured()) return newFaq;

  await ensureTableSeeded('faqs', buildDefaultFaqRows);

  const row = mapFaqToRow(newFaq, FAQS.length + 1);
  const { data, error } = await supabase.from('faqs').insert([row]).select().single();
  if (error) throw new Error(error.message);
  return mapRowToFaq(data as FaqRow);
};

export const updateFaq = async (id: string, updates: Partial<FAQItem>): Promise<FAQItem> => {
  if (!isSupabaseConfigured()) throw new Error('Supabase not configured.');

  await ensureTableSeeded('faqs', buildDefaultFaqRows);

  const payload: Partial<FaqRow> = {};
  if (updates.question !== undefined) payload.question = updates.question;
  if (updates.answer !== undefined) payload.answer = updates.answer;
  if (updates.category !== undefined) payload.category = updates.category;
  if (updates.sortOrder !== undefined) payload.sort_order = updates.sortOrder;

  const { data, error } = await supabase.from('faqs').update(payload).eq('id', id).select().single();
  if (error) throw new Error(error.message);
  return mapRowToFaq(data as FaqRow);
};

export const deleteFaq = async (id: string): Promise<void> => {
  if (!isSupabaseConfigured()) return;
  await ensureTableSeeded('faqs', buildDefaultFaqRows);
  const { error } = await supabase.from('faqs').delete().eq('id', id);
  if (error) throw new Error(error.message);
};

// ============================================================================
// 14. STUDENT VIDEO STORIES (REELS / TESTIMONIALS)
// ============================================================================

export interface StoryVideoRow {
  id: string;
  student_name: string;
  role_or_batch?: string | null;
  description: string;
  instagram_handle: string;
  instagram_url?: string | null;
  video_url: string;
  poster_url?: string | null;
  sort_order?: number;
  created_at?: string;
  updated_at?: string;
}

const mapRowToStoryVideo = (row: StoryVideoRow): StoryVideoItem => ({
  id: row.id,
  studentName: row.student_name,
  roleOrBatch: row.role_or_batch || undefined,
  description: row.description || '',
  instagramHandle: row.instagram_handle || '',
  instagramUrl: row.instagram_url || undefined,
  videoUrl: row.video_url,
  posterUrl: row.poster_url || undefined,
  sortOrder: row.sort_order ?? 0,
});

const mapStoryVideoToRow = (sv: StoryVideoItem, sortOrder: number = 0): StoryVideoRow => ({
  id: sv.id,
  student_name: sv.studentName,
  role_or_batch: sv.roleOrBatch || null,
  description: sv.description || '',
  instagram_handle: sv.instagramHandle || '',
  instagram_url: sv.instagramUrl || null,
  video_url: sv.videoUrl,
  poster_url: sv.posterUrl || null,
  sort_order: sv.sortOrder ?? sortOrder,
});

export const fetchStoryVideos = async (): Promise<StoryVideoItem[]> => {
  if (!isSupabaseConfigured()) return INITIAL_STORY_VIDEOS;

  try {
    const { data, error } = await supabase
      .from('story_videos')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true });

    if (error || !data || data.length === 0) return INITIAL_STORY_VIDEOS;
    return (data as StoryVideoRow[]).map(mapRowToStoryVideo);
  } catch (err) {
    console.warn('[dataService] fetchStoryVideos exception:', err);
    return INITIAL_STORY_VIDEOS;
  }
};

const buildDefaultStoryVideoRows = () => INITIAL_STORY_VIDEOS.map((sv, i) => mapStoryVideoToRow(sv, i));

export const addStoryVideo = async (sv: Omit<StoryVideoItem, 'id'> & { id?: string }): Promise<StoryVideoItem> => {
  const newVideo: StoryVideoItem = {
    ...sv,
    id: sv.id || `sv-${Date.now().toString().slice(-6)}`,
  };

  if (!isSupabaseConfigured()) return newVideo;

  await ensureTableSeeded('story_videos', buildDefaultStoryVideoRows);

  const row = mapStoryVideoToRow(newVideo, INITIAL_STORY_VIDEOS.length + 1);
  const { data, error } = await supabase.from('story_videos').insert([row]).select().single();
  if (error) throw new Error(error.message);
  return mapRowToStoryVideo(data as StoryVideoRow);
};

export const updateStoryVideo = async (id: string, updates: Partial<StoryVideoItem>): Promise<StoryVideoItem> => {
  if (!isSupabaseConfigured()) throw new Error('Supabase not configured.');

  await ensureTableSeeded('story_videos', buildDefaultStoryVideoRows);

  const payload: Partial<StoryVideoRow> = {};
  if (updates.studentName !== undefined) payload.student_name = updates.studentName;
  if (updates.roleOrBatch !== undefined) payload.role_or_batch = updates.roleOrBatch || null;
  if (updates.description !== undefined) payload.description = updates.description;
  if (updates.instagramHandle !== undefined) payload.instagram_handle = updates.instagramHandle;
  if (updates.instagramUrl !== undefined) payload.instagram_url = updates.instagramUrl || null;
  if (updates.videoUrl !== undefined) payload.video_url = updates.videoUrl;
  if (updates.posterUrl !== undefined) payload.poster_url = updates.posterUrl || null;
  if (updates.sortOrder !== undefined) payload.sort_order = updates.sortOrder;

  const { data, error } = await supabase.from('story_videos').update(payload).eq('id', id).select().single();
  if (error) throw new Error(error.message);
  return mapRowToStoryVideo(data as StoryVideoRow);
};

export const deleteStoryVideo = async (id: string): Promise<void> => {
  if (!isSupabaseConfigured()) return;
  await ensureTableSeeded('story_videos', buildDefaultStoryVideoRows);
  const { error } = await supabase.from('story_videos').delete().eq('id', id);
  if (error) throw new Error(error.message);
};

// ============================================================================
// 15. INITIAL DATABASE SEED HELPER (ALL 13 ENTITIES)
// ============================================================================

export const seedInitialDataToSupabase = async (): Promise<{
  students: number;
  events: number;
  stories: number;
  gallery: number;
  posters: number;
  programs: number;
  mentors: number;
  blogs: number;
  campaigns: number;
  jobs: number;
  equipments: number;
  faqs: number;
  storyVideos: number;
}> => {
  if (!isSupabaseConfigured()) throw new Error('Supabase is not configured.');

  // 1. Placed Students
  const studentRows = PLACED_STUDENTS.map((st, i) => mapPlacedStudentToRow(st, i));
  const { error: stErr } = await supabase.from('placed_students').upsert(studentRows, { onConflict: 'id' });
  if (stErr) console.warn('Student seed warning:', stErr.message);

  // 2. Events
  const eventRows = EVENTS_DATA.map(mapEventToRow);
  const { error: evErr } = await supabase.from('events').upsert(eventRows, { onConflict: 'id' });
  if (evErr) console.warn('Events seed warning:', evErr.message);

  // 3. Success Stories
  const storyRows = SUCCESS_STORIES.map(mapSuccessStoryToRow);
  const { error: ssErr } = await supabase.from('success_stories').upsert(storyRows, { onConflict: 'id' });
  if (ssErr) console.warn('Stories seed warning:', ssErr.message);

  // 4. Past Events Gallery
  const galleryRows = PAST_EVENTS_GALLERY.map((g, i) => ({
    id: g.id,
    title: g.title,
    category: g.category,
    category_label: g.categoryLabel,
    image: g.image,
    caption: g.caption || null,
    date_badge: g.dateBadge,
    aspect: g.aspect || 'landscape',
    sort_order: i,
  }));
  const { error: glErr } = await supabase.from('past_events_gallery').upsert(galleryRows, { onConflict: 'id' });
  if (glErr) console.warn('Gallery seed warning:', glErr.message);

  // 5. Placement Posters
  const posterRows = PLACEMENT_POSTERS.map((p) => ({
    id: p.id,
    name: p.name,
    role: p.role,
    company: p.company,
    category: p.category,
    type: p.type,
    location: p.location,
    is_gulf: !!p.isGulf,
    poster_image: p.posterImage,
    highlight: p.highlight || null,
  }));
  const { error: poErr } = await supabase.from('placement_posters').upsert(posterRows, { onConflict: 'id' });
  if (poErr) console.warn('Posters seed warning:', poErr.message);

  // 6. Programmes
  const programRows = PROGRAMMES.map((p, i) => mapProgramToRow(p, i));
  const { error: prErr } = await supabase.from('programs').upsert(programRows, { onConflict: 'id' });
  if (prErr) console.warn('Programs seed warning:', prErr.message);

  // 7. Mentors
  const mentorRows = FACULTY_MENTORS.map((m, i) => mapMentorToRow(m, i));
  const { error: meErr } = await supabase.from('faculty_mentors').upsert(mentorRows, { onConflict: 'id' });
  if (meErr) console.warn('Mentors seed warning:', meErr.message);

  // 8. Blogs
  const blogRows = BLOG_POSTS.map((b, i) => mapBlogPostToRow(b, i));
  const { error: blErr } = await supabase.from('blog_posts').upsert(blogRows, { onConflict: 'id' });
  if (blErr) console.warn('Blogs seed warning:', blErr.message);

  // 9. Campaigns
  const campaignRows = CAMPAIGNS_DATA.map((c, i) => mapCampaignToRow(c, i));
  const { error: caErr } = await supabase.from('campaigns').upsert(campaignRows, { onConflict: 'id' });
  if (caErr) console.warn('Campaigns seed warning:', caErr.message);

  // 10. Job Openings
  const jobRows = JOB_OPENINGS.map((j, i) => mapJobToRow(j, i));
  const { error: joErr } = await supabase.from('job_openings').upsert(jobRows, { onConflict: 'id' });
  if (joErr) console.warn('Job openings seed warning:', joErr.message);

  // 11. Equipments & Gear Inventory
  const equipmentRows = INITIAL_EQUIPMENTS.map((eq, i) => mapEquipmentToRow(eq, i));
  const { error: eqErr } = await supabase.from('equipments').upsert(equipmentRows, { onConflict: 'id' });
  if (eqErr) console.warn('Equipments seed warning:', eqErr.message);

  // 12. FAQs
  const faqRows = FAQS.map((f, i) => mapFaqToRow(f, i));
  const { error: fqErr } = await supabase.from('faqs').upsert(faqRows, { onConflict: 'id' });
  if (fqErr) console.warn('FAQs seed warning:', fqErr.message);

  // 13. Student Video Stories
  const storyVideoRows = INITIAL_STORY_VIDEOS.map((sv, i) => mapStoryVideoToRow(sv, i));
  const { error: svErr } = await supabase.from('story_videos').upsert(storyVideoRows, { onConflict: 'id' });
  if (svErr) console.warn('Story videos seed warning:', svErr.message);

  return {
    students: studentRows.length,
    events: eventRows.length,
    stories: storyRows.length,
    gallery: galleryRows.length,
    posters: posterRows.length,
    programs: programRows.length,
    mentors: mentorRows.length,
    blogs: blogRows.length,
    campaigns: campaignRows.length,
    jobs: jobRows.length,
    equipments: equipmentRows.length,
    faqs: faqRows.length,
    storyVideos: storyVideoRows.length,
  };
};

// ----------------------------------------------------------------------------
// STUDENT ENROLMENT APPLICATIONS
// ----------------------------------------------------------------------------

export type EnrolmentStatus = 'new' | 'contacted' | 'enrolled' | 'archived';

export interface EnrolmentRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  programId: string;
  programName: string;
  campus: string;
  needHostel: boolean;
  needEMI: boolean;
  status: EnrolmentStatus;
  createdAt: string;
}

const LOCAL_ENROLMENTS_KEY = 'lenor_local_enrolments';

const readLocalEnrolments = (): EnrolmentRecord[] => {
  try {
    const raw = localStorage.getItem(LOCAL_ENROLMENTS_KEY);
    return raw ? (JSON.parse(raw) as EnrolmentRecord[]) : [];
  } catch {
    return [];
  }
};

const writeLocalEnrolments = (items: EnrolmentRecord[]) => {
  try {
    localStorage.setItem(LOCAL_ENROLMENTS_KEY, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
};

const mapRowToEnrolment = (row: any): EnrolmentRecord => ({
  id: row.id,
  name: row.name || '',
  phone: row.phone || '',
  email: row.email || '',
  programId: row.program_id || '',
  programName: row.program_name || '',
  campus: row.campus || 'makkaraparamba',
  needHostel: !!row.need_hostel,
  needEMI: !!row.need_emi,
  status: (row.status as EnrolmentStatus) || 'new',
  createdAt: row.created_at || new Date().toISOString(),
});

export const submitEnrolment = async (
  payload: Omit<EnrolmentRecord, 'id' | 'status' | 'createdAt'>
): Promise<{ ok: boolean; savedToSupabase: boolean; record: EnrolmentRecord }> => {
  const record: EnrolmentRecord = {
    ...payload,
    id: `enr-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  let savedToSupabase = false;

  if (isSupabaseConfigured()) {
    const { error } = await supabase.from('enrolments').insert({
      id: record.id,
      name: record.name,
      phone: record.phone,
      email: record.email,
      program_id: record.programId,
      program_name: record.programName,
      campus: record.campus,
      need_hostel: record.needHostel,
      need_emi: record.needEMI,
      status: record.status,
      created_at: record.createdAt,
    });
    if (!error) {
      savedToSupabase = true;
    } else {
      console.warn('Supabase enrolment insert warning:', error.message);
    }
  }

  // Always keep a local backup too in case Supabase table isn't created yet
  const existing = readLocalEnrolments();
  writeLocalEnrolments([record, ...existing]);

  // Fire-and-forget notification endpoint (email via Resend/Web3Forms if configured)
  try {
    await fetch('/api/enrol', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    // ignore network/local-dev errors for optional email hook
  }

  return { ok: true, savedToSupabase, record };
};

export const getEnrolments = async (): Promise<EnrolmentRecord[]> => {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('enrolments')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && Array.isArray(data)) {
      return data.map(mapRowToEnrolment);
    }
  }
  return readLocalEnrolments();
};

export const updateEnrolmentStatus = async (
  id: string,
  status: EnrolmentStatus
): Promise<void> => {
  if (isSupabaseConfigured()) {
    await supabase
      .from('enrolments')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id);
  }
  const updated = readLocalEnrolments().map((item) =>
    item.id === id ? { ...item, status } : item
  );
  writeLocalEnrolments(updated);
};

export const deleteEnrolment = async (id: string): Promise<void> => {
  if (isSupabaseConfigured()) {
    await supabase.from('enrolments').delete().eq('id', id);
  }
  writeLocalEnrolments(readLocalEnrolments().filter((item) => item.id !== id));
};
