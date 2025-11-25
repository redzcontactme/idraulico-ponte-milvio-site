import { Metadata } from 'next';
import { Phone, Zap, CheckCircle, Clock, MapPin } from 'lucide-react';
import { Section } from '@/components/shared/Section';
import { Button } from '@/components/shared/Button';
import { Card, IconCard } from '@/components/shared/Card';
import { PhoneButton } from '@/components/shared/PhoneButton';
import { WhatsAppButton } from '@/components/shared/WhatsAppButton';
import { TestimonialCarousel } from '@/components/shared/TestimonialCarousel';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ContactForm } from '@/components/forms/ContactForm';
import { services } from '@/data/services';
import { testimonials } from '@/data/testimonials';
import { faqs } from '@/data/faqs';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'TermoidraulicaMari - Emergenza 24h | Ponte Milvio',
  description:
    'Termoidraulica Mari, Ponte Milvio. Emergenza 24h, interventi rapidi, preventivi chiari. Perdite, scarichi, caldaie, condominiali. Chiama ora!',
};

const trustPoints = [
  {
    icon: Zap,
    title: 'Intervento Rapido',
    description: 'Arrivo entro 60 minuti nella zona di Ponte Milvio e Roma Nord',
  },
  {
    icon: CheckCircle,
    title: 'Preventivi Trasparenti',
    description: 'Prezzi chiari senza sorprese sul conto finale',
  },
  {
    icon: Clock,
    title: 'Disponibilità 24/7',
    description: 'Emergenze garantite tutti i giorni, 24 ore su 24',
  },
  {
    icon: MapPin,
    title: 'Esperti Locali',
    description: 'Tecnici qualificati e assicurati nella tua zona',
  },
];

export default function Home() {
  return (
    <>
      <Section className="relative pt-32 pb-20 md:pt-40 md:pb-32" background="white">
        <div className="relative">
          <div className="absolute inset-0 -z-10 opacity-5">
            <svg className="w-full h-full" viewBox="0 0 1200 600" preserveAspectRatio="none">
              <path fill="currentColor" d="M0,300 Q300,200 600,300 T1200,300 L1200,600 L0,600 Z" />
            </svg>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-[#003366] mb-4 leading-tight">
                Termoidraulica Mari
              </h1>
              <p className="text-xl text-gray-700 mb-2 font-semibold">
                Assistenza Idraulica a Roma Nord
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Emergenze 24h, interventi rapidi e professionali nella tua zona
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <PhoneButton variant="primary" size="lg" source="hero" />
                <Button
                  variant="outline"
                  size="lg"
                  href="#preventivo"
                >
                  Richiedi Preventivo
                </Button>
              </div>

              <div className="mt-8 flex items-center space-x-8 text-sm">
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-[#003366]">24/7</span>
                  <span className="text-gray-600">Disponibili sempre</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-[#003366]">60 min</span>
                  <span className="text-gray-600">Tempo medio arrivo</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-[#003366]">50+</span>
                  <span className="text-gray-600">Anni esperienza</span>
                </div>
              </div>
            </div>

            <div className="relative h-96 md:h-full rounded-lg overflow-hidden shadow-2xl">
              <img
                src="https://i.imgur.com/umFtcS0.png"
                alt="Tecnico idraulico al lavoro"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#003366]/20 to-transparent" />
            </div>
          </div>
        </div>
      </Section>

      <Section background="gray" padding="lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustPoints.map((point, index) => (
            <IconCard
              key={index}
              icon={point.icon}
              title={point.title}
              description={point.description}
            />
          ))}
        </div>
      </Section>

      <Section padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#003366] mb-4">I Nostri Servizi</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Soluzioni professionali per tutti i tuoi problemi idraulici
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, 6).map((service) => {
            const Icon = service.icon;
            return (
              <Card key={service.id} hover>
                <div className="flex flex-col h-full">
                  <div className="flex items-start justify-between mb-4">
                    <Icon className="h-10 w-10 text-[#003366]" />
                    {service.emergency && (
                      <span className="text-xs font-bold bg-[#FFC857] text-[#003366] px-3 py-1 rounded-full">
                        EMERGENZA
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-[#003366] mb-2">{service.title}</h3>
                  <p className="text-gray-600 mb-4 flex-grow">{service.description}</p>
                  <Button
                    variant="ghost"
                    href="/servizi"
                    className="text-[#003366] font-semibold hover:text-[#00AAFF]"
                  >
                    Scopri di più →
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-8">
          <Button variant="secondary" size="lg" href="/servizi">
            Vedi Tutti i Servizi
          </Button>
        </div>
      </Section>

      <Section background="blue" padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#003366] mb-4">Zone Servite</h2>
          <p className="text-gray-600 text-lg">
            Interveniamo in tutta la zona di Roma Nord
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {siteConfig.zones.map((zone) => (
            <Card key={zone} className="text-center">
              <div className="flex items-center justify-center space-x-2">
                <MapPin className="h-5 w-5 text-[#003366]" />
                <span className="font-semibold text-[#003366]">{zone}</span>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-4">
            Non vedi la tua zona? Contattaci comunque, faremo il possibile per aiutarti
          </p>
          <PhoneButton variant="emergency" size="md" source="zones" />
        </div>
      </Section>

      <Section padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#003366] mb-4">Cosa Dicono i Nostri Clienti</h2>
          <p className="text-gray-600 text-lg">
            Leggi le testimonianze di chi si è affidato a noi
          </p>
        </div>

        <TestimonialCarousel testimonials={testimonials} />
      </Section>

      <Section background="dark" padding="lg" className="text-center">
        <h2 className="text-4xl font-bold mb-4">Hai un'Urgenza Idraulica Adesso?</h2>
        <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
          Non aspettare, contattaci subito. Siamo disponibili 24 ore su 24, 7 giorni su 7
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <PhoneButton variant="emergency" size="lg" source="cta_strip" />
          <WhatsAppButton variant="outline" size="lg" source="cta_strip" />
        </div>
      </Section>

      <Section padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#003366] mb-4">Domande Frequenti</h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <FAQAccordion faqs={faqs.slice(0, 4)} />
        </div>
      </Section>

      <Section padding="lg" id="preventivo">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#003366] mb-4">Richiedi un Preventivo</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Compila il modulo qui sotto e riceverai un preventivo personalizzato
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card>
            <ContactForm showAddress showServiceSelect />
          </Card>
        </div>
      </Section>

      <Section background="gray" padding="lg">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#003366] mb-4">
            Idraulico Roma Nord - Ponte Milvio
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            Siamo l'idraulico di fiducia per la zona di Ponte Milvio e Roma Nord. Con più di 15 anni di esperienza nel settore, offriamo servizi idraulici professionali e affidabili per abitazioni, condominii e locali commerciali.
          </p>

          <h3 className="text-2xl font-bold text-[#003366] mt-8 mb-4">
            Servizi di Pronto Intervento
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            Le emergenze idrauliche non rispettano orari. Per questo motivo siamo disponibili 24 ore su 24, 7 giorni su 7, per interventi urgenti nella tua zona. Perdite d'acqua, allagamenti, scarichi bloccati: qualunque sia il problema, arriviamo rapidamente con attrezzature professionali per risolverlo.
          </p>

          <h3 className="text-2xl font-bold text-[#003366] mt-8 mb-4">
            Perdite d'Acqua e Riparazioni
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            Una perdita d'acqua può causare danni significativi se non affrontata tempestivamente. Il nostro team localizza rapidamente la fonte del problema, utilizzando strumenti diagnostici professionali, e procede alle riparazioni necessarie. Dalle piccole perdite sotto il lavandino alle rotture importanti di tubature, sappiamo come gestire ogni situazione.
          </p>

          <h3 className="text-2xl font-bold text-[#003366] mt-8 mb-4">
            Sblocco Scarichi e Disostruzione
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            Scarichi lenti o completamente bloccati sono problemi comuni nelle abitazioni. Utilizziamo attrezzature professionali come spirali meccaniche e idropulitrici per disostruire efficacemente WC, lavandini, docce e colonne di scarico condominiali. Con la nostra videoispezione, identifichiamo con precisione il punto dell'ostruzione.
          </p>

          <h3 className="text-2xl font-bold text-[#003366] mt-8 mb-4">
            Caldaie e Scaldabagni
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            Gestiamo l'installazione, la manutenzione e la riparazione di caldaie a gas e scaldabagni elettrici. La manutenzione regolare della caldaia non è solo un obbligo di legge, ma garantisce sicurezza, efficienza energetica e risparmio sulle bollette.
          </p>

          <h3 className="text-2xl font-bold text-[#003366] mt-8 mb-4">
            Interventi Condominiali
          </h3>

          <p className="text-gray-700 leading-relaxed mb-6">
            Collaboriamo regolarmente con amministratori di condomini di Roma Nord per manutenzione programmata, emergenze e rifacimento impianti. Dall'autoclave alle colonne montanti, offriamo soluzioni specializzate per i sistemi idraulici condominiali complessi.
          </p>

          <h3 className="text-2xl font-bold text-[#003366] mt-8 mb-4">
            Perché Scegliere Noi
          </h3>

          <ul className="text-gray-700 space-y-3 mb-6 list-disc list-inside">
            <li>Intervento rapido garantito (media 60 minuti)</li>
            <li>Tecnici qualificati e assicurati</li>
            <li>Preventivi trasparenti senza sorprese</li>
            <li>Garanzia sulla manodopera (2 anni)</li>
            <li>Disponibilità 24 ore su 24</li>
            <li>Materiali di qualità certificati</li>
            <li>Servizio professionale e cordiale</li>
          </ul>

          <p className="text-gray-700 leading-relaxed">
            Se hai un problema idraulico a Roma Nord, Ponte Milvio o zone limitrofe, non esitare a contattarci. Siamo pronti ad aiutarti con le migliori soluzioni per il tuo caso specifico.
          </p>
        </div>
      </Section>
    </>
  );
}
