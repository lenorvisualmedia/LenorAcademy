import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, User, Sparkles } from 'lucide-react';
import { useBlogPosts } from '../hooks/useAcademyData';
import { InvestmentSection } from '../components/InvestmentSection';
import { PillButton } from '../components/PillButton';

interface BlogPostPageProps {
  onOpenEnrol: (programId?: string) => void;
  onOpenBrochure: () => void;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({
  onOpenEnrol,
  onOpenBrochure,
}) => {
  const { slug } = useParams<{ slug: string }>();
  const { posts } = useBlogPosts();
  const post = posts.find((p) => p.id === slug) || posts[0];

  useEffect(() => {
    if (!post) return;
    const scriptId = 'lenor-blogpost-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    const imageUrl = post.image.startsWith('http')
      ? post.image
      : `https://www.lenoracademy.com${post.image}`;

    scriptEl.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.summary,
      author: {
        '@type': 'Person',
        name: post.author,
      },
      publisher: {
        '@id': 'https://www.lenoracademy.com/#organization',
      },
      mainEntityOfPage: `https://www.lenoracademy.com/blog/${post.id}`,
      image: imageUrl,
    });

    return () => {
      scriptEl?.remove();
    };
  }, [post]);

  if (!post) return null;

  return (
    <div className="space-y-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-8 pt-6 space-y-6">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-neutral-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Articles</span>
        </Link>

        <article className="rounded-[24px] bg-white text-black overflow-hidden border border-neutral-200 shadow-2xl">
          {post.image && (
            <div className="aspect-[16/9] w-full bg-neutral-100 overflow-hidden">
              <img
                src={post.image}
                alt={post.imageAlt || post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-6 sm:p-10 lg:p-12 space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-neutral-600">
              <span className="px-3 py-1 rounded-full bg-neutral-100 border border-neutral-200 font-bold text-black uppercase">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
              <span>·</span>
              <span>{post.date}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1 font-semibold text-black">
                <User className="w-3.5 h-3.5" />
                {post.author}
              </span>
            </div>

            <h1 className="h1 text-3xl sm:text-5xl font-black tracking-tight text-black leading-[1.05]">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg text-neutral-700 font-medium leading-relaxed border-l-4 border-black pl-4">
              {post.summary}
            </p>

            <div className="space-y-4 pt-2 text-sm sm:text-base text-neutral-800 leading-relaxed">
              {post.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-neutral-600">
                Interested in practical training at Malappuram or Kochi?
              </div>
              <PillButton variant="dark" size="sm" onClick={() => onOpenEnrol('media-master')}>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Apply for 2027 Batch</span>
                </span>
              </PillButton>
            </div>
          </div>
        </article>
      </div>

      <div className="px-4 sm:px-8">
        <InvestmentSection onOpenEnrol={onOpenEnrol} onOpenBrochure={onOpenBrochure} />
      </div>
    </div>
  );
};

export default BlogPostPage;
