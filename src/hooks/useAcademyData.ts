import { useState, useEffect, useCallback } from 'react';
import { 
  fetchPlacedStudents, 
  fetchEvents, 
  fetchPastEventsGallery, 
  fetchSuccessStories, 
  fetchPlacementPosters,
  fetchPrograms,
  fetchMentors,
  fetchBlogPosts,
  fetchCampaigns,
  fetchJobOpenings,
  fetchEquipments,
  fetchFaqs,
  fetchStoryVideos
} from '../services/dataService';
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
  FAQItem,
  StoryVideoItem
} from '../data/academyData';
import { PLACEMENT_POSTERS, PlacementPoster } from '../data/placementPostersData';

export function usePlacedStudents() {
  const [students, setStudents] = useState<PlacedStudent[]>(() => PLACED_STUDENTS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchPlacedStudents();
      setStudents(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load placed students');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { students, loading, error, refresh };
}

export function useEvents() {
  const [events, setEvents] = useState<EventItem[]>(() => EVENTS_DATA);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchEvents();
      setEvents(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load events');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { events, loading, error, refresh };
}

export function usePastEventsGallery() {
  const [gallery, setGallery] = useState<PastEventGalleryItem[]>(() => PAST_EVENTS_GALLERY);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchPastEventsGallery();
      setGallery(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load gallery');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { gallery, loading, error, refresh };
}

export function useSuccessStories() {
  const [stories, setStories] = useState<SuccessStory[]>(() => SUCCESS_STORIES);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchSuccessStories();
      setStories(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load success stories');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { stories, loading, error, refresh };
}

export function usePlacementPosters() {
  const [posters, setPosters] = useState<PlacementPoster[]>(() => PLACEMENT_POSTERS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchPlacementPosters();
      setPosters(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load placement posters');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { posters, loading, error, refresh };
}

export function usePrograms() {
  const [programs, setPrograms] = useState<Program[]>(() => PROGRAMMES);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchPrograms();
      setPrograms(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load programs');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { programs, loading, error, refresh };
}

export function useMentors() {
  const [mentors, setMentors] = useState<FacultyMentor[]>(() => FACULTY_MENTORS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchMentors();
      setMentors(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load mentors');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { mentors, loading, error, refresh };
}

export function useBlogPosts() {
  const [posts, setPosts] = useState<BlogPost[]>(() => BLOG_POSTS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchBlogPosts();
      setPosts(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load blog posts');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { posts, loading, error, refresh };
}

export function useCampaigns() {
  const [campaigns, setCampaigns] = useState<CampaignItem[]>(() => CAMPAIGNS_DATA);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchCampaigns();
      setCampaigns(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load campaigns');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { campaigns, loading, error, refresh };
}

export function useJobOpenings() {
  const [jobs, setJobs] = useState<JobOpening[]>(() => JOB_OPENINGS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchJobOpenings();
      setJobs(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load job openings');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { jobs, loading, error, refresh };
}

export function useEquipments() {
  const [equipments, setEquipments] = useState<EquipmentItem[]>(() => INITIAL_EQUIPMENTS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchEquipments();
      setEquipments(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load equipments');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();

    // ── Supabase Realtime: auto-refresh totals & lists whenever the
    //    admin adds / edits / deletes any equipment row ──────────────
    let channel: ReturnType<typeof import('../lib/supabase').supabase.channel> | null = null;
    import('../lib/supabase').then(({ supabase, isSupabaseConfigured }) => {
      if (!isSupabaseConfigured()) return;
      channel = supabase
        .channel('equipments-realtime')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'equipments' },
          () => { refresh(); }
        )
        .subscribe();
    });

    return () => {
      if (channel) {
        import('../lib/supabase').then(({ supabase }) => {
          supabase.removeChannel(channel!);
        });
      }
    };
  }, [refresh]);

  return { equipments, loading, error, refresh };
}

export function useFaqs() {
  const [faqs, setFaqs] = useState<FAQItem[]>(() => FAQS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchFaqs();
      setFaqs(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load FAQs');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();

    let channel: ReturnType<typeof import('../lib/supabase').supabase.channel> | null = null;
    import('../lib/supabase').then(({ supabase, isSupabaseConfigured }) => {
      if (!isSupabaseConfigured()) return;
      channel = supabase
        .channel('faqs-realtime')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'faqs' },
          () => { refresh(); }
        )
        .subscribe();
    });

    return () => {
      if (channel) {
        import('../lib/supabase').then(({ supabase }) => {
          supabase.removeChannel(channel!);
        });
      }
    };
  }, [refresh]);

  return { faqs, loading, error, refresh };
}

export function useStoryVideos() {
  const [storyVideos, setStoryVideos] = useState<StoryVideoItem[]>(() => INITIAL_STORY_VIDEOS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchStoryVideos();
      setStoryVideos(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load student video stories');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();

    let channel: ReturnType<typeof import('../lib/supabase').supabase.channel> | null = null;
    import('../lib/supabase').then(({ supabase, isSupabaseConfigured }) => {
      if (!isSupabaseConfigured()) return;
      channel = supabase
        .channel('story-videos-realtime')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'story_videos' },
          () => { refresh(); }
        )
        .subscribe();
    });

    return () => {
      if (channel) {
        import('../lib/supabase').then(({ supabase }) => {
          supabase.removeChannel(channel!);
        });
      }
    };
  }, [refresh]);

  return { storyVideos, loading, error, refresh };
}
