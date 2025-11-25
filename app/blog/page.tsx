import { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Section } from '@/components/shared/Section';
import { Card } from '@/components/shared/Card';
import { Button } from '@/components/shared/Button';
import { blogPosts } from '@/data/posts';

export const metadata: Metadata = {
  title: 'Blog - Consigli Idraulici | Idraulico Ponte Milvio',
  description: 'Leggi i nostri articoli su manutenzione, emergenze e consigli pratici per l\'impianto idraulico.',
};

export default function BlogPage() {
  return (
    <>
      <Section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-r from-[#003366] to-[#002347] text-white">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Blog</h1>
          <p className="text-xl text-blue-100">
            Consigli e guide per la manutenzione dell'impianto idraulico
          </p>
        </div>
      </Section>

      <Section padding="lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => {
            const date = new Date(post.date);
            const formattedDate = date.toLocaleDateString('it-IT', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            });

            return (
              <Card key={post.id} hover className="flex flex-col">
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-[#FFC857] text-[#003366] text-xs font-bold rounded-full">
                    {post.category}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-[#003366] mb-3">{post.title}</h3>

                <p className="text-gray-600 mb-4 flex-grow">{post.excerpt}</p>

                <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{formattedDate}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span>{post.author}</span>
                    </div>
                  </div>
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center text-[#003366] hover:text-[#00AAFF] font-semibold"
                >
                  Leggi articolo <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Card>
            );
          })}
        </div>
      </Section>

      <Section background="blue" padding="lg" className="text-center">
        <h2 className="text-4xl font-bold text-[#003366] mb-4">Altri Consigli Utili</h2>
        <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
          Per domande specifiche contattaci direttamente. I nostri tecnici sono sempre disponibili per consulenze.
        </p>
        <Button variant="primary" size="lg" href="/contatti">
          Contattaci
        </Button>
      </Section>
    </>
  );
}
