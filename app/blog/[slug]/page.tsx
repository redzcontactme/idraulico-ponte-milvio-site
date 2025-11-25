import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Section } from '@/components/shared/Section';
import { Card } from '@/components/shared/Card';
import { Button } from '@/components/shared/Button';
import { blogPosts } from '@/data/posts';

interface Params {
  slug: string;
}

export async function generateStaticParams(): Promise<Params[]> {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    return {
      title: 'Post non trovato',
    };
  }

  return {
    title: `${post.title} - Termoidraulica Mari`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: { params: Params }) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const date = new Date(post.date);
  const formattedDate = date.toLocaleDateString('it-IT', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const otherPosts = blogPosts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <>
      <Section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-r from-[#003366] to-[#002347] text-white">
        <div className="max-w-4xl mx-auto">
          <Link href="/blog" className="flex items-center space-x-2 text-blue-100 hover:text-white mb-6">
            <ArrowLeft className="h-5 w-5" />
            <span>Torna al Blog</span>
          </Link>

          <h1 className="text-5xl md:text-6xl font-bold mb-6">{post.title}</h1>

          <div className="flex items-center space-x-6 text-blue-100">
            <div className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>{formattedDate}</span>
            </div>
            <div className="flex items-center space-x-2">
              <User className="h-5 w-5" />
              <span>{post.author}</span>
            </div>
            <span className="bg-[#FFC857] text-[#003366] px-3 py-1 rounded-full text-sm font-bold">
              {post.category}
            </span>
          </div>
        </div>
      </Section>

      <Section padding="lg">
        <div className="max-w-4xl mx-auto">
          <article className="prose prose-lg max-w-none mb-12">
            <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {post.content}
            </div>
          </article>

          <Card className="bg-blue-50 border-l-4 border-[#00AAFF]">
            <h3 className="text-xl font-bold text-[#003366] mb-3">Hai Domande su Questo Argomento?</h3>
            <p className="text-gray-600 mb-4">
              Contattaci per una consulenza gratuita. I nostri esperti sono disponibili per rispondere a tutte le tue domande.
            </p>
            <Button variant="primary" href="/contatti">
              Contattaci Ora
            </Button>
          </Card>
        </div>
      </Section>

      {otherPosts.length > 0 && (
        <Section background="gray" padding="lg">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-[#003366] mb-12">Articoli Correlati</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {otherPosts.map((relatedPost) => {
                const relatedDate = new Date(relatedPost.date);
                const formattedRelatedDate = relatedDate.toLocaleDateString('it-IT', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                });

                return (
                  <Card key={relatedPost.id} hover className="flex flex-col">
                    <h3 className="text-xl font-bold text-[#003366] mb-3">{relatedPost.title}</h3>
                    <p className="text-gray-600 mb-4 flex-grow">{relatedPost.excerpt}</p>
                    <div className="text-sm text-gray-500 mb-4">{formattedRelatedDate}</div>
                    <Link
                      href={`/blog/${relatedPost.slug}`}
                      className="text-[#003366] hover:text-[#00AAFF] font-semibold"
                    >
                      Leggi articolo →
                    </Link>
                  </Card>
                );
              })}
            </div>
          </div>
        </Section>
      )}
    </>
  );
}
