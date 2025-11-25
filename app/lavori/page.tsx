import { Metadata } from 'next';
import { Section } from '@/components/shared/Section';
import { Card } from '@/components/shared/Card';
import { Badge } from '@/components/ui/badge';
import { jobs } from '@/data/jobs';

export const metadata: Metadata = {
  title: 'Lavori Svolti - Portfolio | Idraulico Ponte Milvio',
  description: 'Scopri i lavori idraulici che abbiamo realizzato a Roma Nord. Case study e progetti completati con successo.',
};

const categoryColors: Record<string, string> = {
  residenziale: 'bg-blue-100 text-blue-700',
  condominio: 'bg-purple-100 text-purple-700',
  commerciale: 'bg-green-100 text-green-700',
};

const categoryLabels: Record<string, string> = {
  residenziale: 'Residenziale',
  condominio: 'Condominio',
  commerciale: 'Commerciale',
};

export default function LavoriPage() {
  return (
    <>
      <Section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-r from-[#003366] to-[#002347] text-white">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">I Nostri Lavori</h1>
          <p className="text-xl text-blue-100">
            Scopri gli interventi che abbiamo realizzato con successo
          </p>
        </div>
      </Section>

      <Section padding="lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {jobs.map((job) => (
            <Card key={job.id} hover className="overflow-hidden">
              <div className="aspect-video bg-gray-200 relative mb-4 rounded-lg overflow-hidden">
                <img
                  src={job.images[0] || 'https://www.acquastop.it/magazine/wp-content/uploads/2024/10/01_NEGOZI_copertina.png'}
                  alt={job.title}
                  className="w-full h-full object-cover"
                />
                <Badge className={`absolute top-4 left-4 ${categoryColors[job.category]}`}>
                  {categoryLabels[job.category]}
                </Badge>
              </div>

              <h3 className="text-xl font-bold text-[#003366] mb-2">{job.title}</h3>
              <p className="text-sm text-gray-500 mb-3">{job.location}</p>

              <p className="text-gray-700 mb-4">{job.description}</p>

              <details className="group cursor-pointer">
                <summary className="font-semibold text-[#003366] hover:text-[#00AAFF]">
                  Dettagli del Progetto
                </summary>
                <div className="mt-4 space-y-3 text-sm text-gray-600">
                  <div>
                    <h4 className="font-bold text-[#003366]">Problema</h4>
                    <p>{job.problem}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#003366]">Soluzione</h4>
                    <p>{job.solution}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#003366]">Durata</h4>
                    <p>{job.duration}</p>
                  </div>
                </div>
              </details>
            </Card>
          ))}
        </div>
      </Section>

      <Section background="gray" padding="lg" className="text-center">
        <h2 className="text-4xl font-bold text-[#003366] mb-4">Storie di Successo</h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-12">
          Questi sono solo alcuni degli interventi realizzati. Ogni progetto è affrontato con professionalità e dedizione.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { stat: '150+', label: 'Interventi Completati' },
            { stat: '99%', label: 'Clienti Soddisfatti' },
            { stat: '50+', label: 'Anni di Esperienza' },
          ].map((item, idx) => (
            <Card key={idx}>
              <div className="text-4xl font-bold text-[#003366] mb-2">{item.stat}</div>
              <p className="text-gray-600">{item.label}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section padding="lg" className="text-center">
        <h2 className="text-4xl font-bold text-[#003366] mb-4">Hai un Problema Idraulico?</h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
          Contattaci per una consulenza gratuita. Faremo il meglio per risolvere il tuo problema idraulico.
        </p>
      </Section>
    </>
  );
}
