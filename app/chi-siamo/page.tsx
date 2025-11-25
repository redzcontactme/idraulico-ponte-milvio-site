import { Metadata } from 'next';
import { Award, Users, CheckCircle } from 'lucide-react';
import { Section } from '@/components/shared/Section';
import { Card, IconCard } from '@/components/shared/Card';
import { Button } from '@/components/shared/Button';

export const metadata: Metadata = {
  title: 'Chi Siamo - Termoidraulica Mari',
  description: 'Scopri la storia e i valori di Idraulico Ponte Milvio. Esperienza, professionalità e dedizione al servizio.',
};

export default function ChiSiamoPage() {
  return (
    <>
      <Section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-r from-[#003366] to-[#002347] text-white">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Chi Siamo</h1>
          <p className="text-xl text-blue-100">
            Professionisti dell'idraulica a Roma Nord
          </p>
        </div>
      </Section>

      <Section padding="lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-[#003366] mb-6">La Nostra Storia</h2>

            <p className="text-gray-700 mb-4">
              Termoidraulica Mari Ponte Milvio nasce dalla passione e dall'esperienza nel settore idraulico. Da più di 50 anni operiamo nella zona di Roma Nord, guadagnandoci la fiducia di centinaia di famiglie e aziende.
            </p>

            <p className="text-gray-700 mb-4">
              Quello che iniziò come una piccola attività è cresciuto grazie alla dedizione nel fornire servizi di qualità, risolvere problemi complessi e sempre mantenere trasparenza con i nostri clienti.
            </p>

            <p className="text-gray-700 mb-6">
              Oggi siamo un punto di riferimento affidabile per ogni esigenza idraulica a Roma Nord, dalla semplice riparazione all'emergenza notturna, dalle ristrutturazioni ai servizi condominiali.
            </p>

            <div className="space-y-3">
              {[
                'Fondati nel 1970',
                'Team di 5+ tecnici qualificati',
                'Oltre 150 interventi annuali',
                'Certificazioni e assicurazioni',
              ].map((item, idx) => (
                <div key={idx} className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-[#00AAFF]" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src="https://molinarogroup.net/wp-content/uploads/2022/03/idraulicotorino.jpg"
              alt="Il team di Idraulico Ponte Milvio"
              className="rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </Section>

      <Section background="blue" padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#003366] mb-4">I Nostri Valori</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <IconCard
            icon={Award}
            title="Eccellenza Professionale"
            description="Ogni intervento è eseguito con la massima cura e attenzione ai dettagli."
          />
          <IconCard
            icon={Users}
            title="Servizio al Cliente"
            description="Il soddisfacimento del cliente è la nostra priorità principale."
          />
          <IconCard
            icon={CheckCircle}
            title="Trasparenza Totale"
            description="Prezzi chiari e niente sorprese. Sempre onesti e affidabili."
          />
        </div>
      </Section>

      <Section padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#003366] mb-4">Perché Siamo Diversi</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[
            {
              title: 'Tecnici Certificati',
              description: 'Tutti i nostri operai sono qualificati e seguono una formazione continua.',
            },
            {
              title: 'Risposta Rapida',
              description: 'Emergenze gestite in meno di 60 minuti. Sempre disponibili.',
            },
            {
              title: 'Garanzia Estesa',
              description: 'Garanzia di 2 anni sulla manodopera per ogni intervento.',
            },
            {
              title: 'Zona Specializzata',
              description: 'Conosciamo perfettamente Roma Nord e le sue esigenze specifiche.',
            },
            {
              title: 'Preventivi Gratuiti',
              description: 'Sopralluogo e preventivo senza alcun costo o impegno.',
            },
            {
              title: 'Disponibilità 24/7',
              description: 'Nessuna emergenza ci trova impreparati, neanche di notte.',
            },
          ].map((item, idx) => (
            <Card key={idx} hover>
              <h3 className="text-xl font-bold text-[#003366] mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section background="gray" padding="lg" className="text-center">
        <h2 className="text-4xl font-bold text-[#003366] mb-4">Vuoi Conoscerci Meglio?</h2>
        <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
          Contattaci per un sopralluogo gratuito o una consulenza. Saremo felici di aiutarti.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="primary" size="lg" href="/contatti">
            Contattaci
          </Button>
          <Button variant="secondary" size="lg" href="/servizi">
            Scopri i Servizi
          </Button>
        </div>
      </Section>
    </>
  );
}
