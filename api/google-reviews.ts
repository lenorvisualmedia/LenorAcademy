export const config = {
  runtime: 'edge',
};

interface GooglePlaceReview {
  rating?: number;
  text?: { text?: string };
  authorAttribution?: { displayName?: string };
  relativePublishTimeDescription?: string;
  publishTime?: string;
}

interface CampusReviewItem {
  author: string;
  text: string;
  time: string;
  rating: number;
  publishTime?: string;
}

interface CampusReviewPayload {
  rating: number | null;
  reviewCount: number | null;
  reviewText: string | null;
  reviewAuthor: string | null;
  reviewTime: string | null;
  reviews: CampusReviewItem[];
}

async function fetchPlaceDetails(placeId: string, apiKey: string): Promise<CampusReviewPayload | null> {
  if (!placeId || !apiKey) return null;

  const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?fields=rating,userRatingCount,reviews`;
  const res = await fetch(url, {
    headers: {
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': 'rating,userRatingCount,reviews',
    },
  });

  if (!res.ok) return null;
  const data = await res.json();
  const rawReviews: GooglePlaceReview[] = Array.isArray(data?.reviews) ? data.reviews : [];
  const filteredReviews: CampusReviewItem[] = rawReviews
    .filter((r) => (r.rating ?? 0) === 5 && Boolean(r.text?.text?.trim()))
    .sort((a, b) => {
      const tA = a.publishTime ? Date.parse(a.publishTime) : 0;
      const tB = b.publishTime ? Date.parse(b.publishTime) : 0;
      return tB - tA;
    })
    .slice(0, 5)
    .map((r) => ({
      author: r.authorAttribution?.displayName || 'Lenor Student',
      text: r.text?.text?.trim() || '',
      time: r.relativePublishTimeDescription || 'Recent Review',
      rating: r.rating ?? 5,
      publishTime: r.publishTime,
    }));
  const topReview = filteredReviews[0] || null;

  return {
    rating: typeof data?.rating === 'number' ? data.rating : null,
    reviewCount: typeof data?.userRatingCount === 'number' ? data.userRatingCount : null,
    reviewText: topReview?.text || null,
    reviewAuthor: topReview?.author || null,
    reviewTime: topReview?.time || null,
    reviews: filteredReviews,
  };
}

export default async function handler() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY || '';
  const malappuramPlaceId = process.env.GOOGLE_PLACE_ID_MALAPPURAM || '';
  const kochiPlaceId = process.env.GOOGLE_PLACE_ID_KOCHI || '';

  if (!apiKey || (!malappuramPlaceId && !kochiPlaceId)) {
    return new Response(
      JSON.stringify({ live: false, malappuram: null, kochi: null }),
      {
        status: 200,
        headers: {
          'content-type': 'application/json',
          'cache-control': 'public, s-maxage=300',
        },
      }
    );
  }

  try {
    const [malappuram, kochi] = await Promise.all([
      malappuramPlaceId ? fetchPlaceDetails(malappuramPlaceId, apiKey) : Promise.resolve(null),
      kochiPlaceId ? fetchPlaceDetails(kochiPlaceId, apiKey) : Promise.resolve(null),
    ]);

    return new Response(
      JSON.stringify({ live: Boolean(malappuram || kochi), malappuram, kochi }),
      {
        status: 200,
        headers: {
          'content-type': 'application/json',
          'cache-control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        },
      }
    );
  } catch {
    return new Response(
      JSON.stringify({ live: false, malappuram: null, kochi: null }),
      {
        status: 200,
        headers: { 'content-type': 'application/json' },
      }
    );
  }
}
