import { Metadata } from 'next';
import { Section } from '@/components/shared/Section';
import { Button } from '@/components/shared/Button';
import { Card } from '@/components/shared/Card';
import { PhoneButton } from '@/components/shared/PhoneButton';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ContactForm } from '@/components/forms/ContactForm';
import { services } from '@/data/services';
import { faqs } from '@/data/faqs';

export const metadata: Metadata = {
  title: 'Servizi Idraulici - Idraulico Ponte Milvio',
  description: 'Scopri tutti i servizi idraulici offerti a Roma Nord: perdite, scarichi, caldaie, rubinetteria, condomini e ristrutturazioni.',
};

export default function ServiziPage() {
  return (
    <>
      <Section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-r from-[#003366] to-[#002347] text-white">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">I Nostri Servizi</h1>
          <p className="text-xl text-blue-100">
            Soluzioni professionali per ogni esigenza idraulica
          </p>
        </div>
      </Section>

      <Section padding="lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card key={service.id} hover>
                <div className="flex flex-col h-full">
                  <div className="flex items-start justify-between mb-6">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <Icon className="h-8 w-8 text-[#003366]" />
                    </div>
                    {service.emergency && (
                      <span className="text-xs font-bold bg-[#FFC857] text-[#003366] px-3 py-1 rounded-full">
                        24/7
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold text-[#003366] mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6 flex-grow">{service.description}</p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-[#003366] mb-3">Cosa includiamo:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-sm text-gray-600">
                          <span className="text-[#00AAFF] font-bold mt-1">✓</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button variant="primary" href="#form" className="w-full">
                    Richiedi Intervento
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </Section>

      <Section background="blue" padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#003366] mb-4">Perché Sceglierci</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card>
            <h3 className="text-xl font-bold text-[#003366] mb-3">Professionisti Certificati</h3>
            <p className="text-gray-600">
              Tutti i nostri tecnici sono qualificati, assicurati e constantemente aggiornati sulle normative vigenti
            </p>
          </Card>
          <Card>
            <h3 className="text-xl font-bold text-[#003366] mb-3">Materiali di Qualità</h3>
            <p className="text-gray-600">
              Utilizziamo solo materiali certificati e collaudati, con garanzia estesa fino a 2 anni
            </p>
          </Card>
          <Card>
            <h3 className="text-xl font-bold text-[#003366] mb-3">Trasparenza Garantita</h3>
            <p className="text-gray-600">
              Preventivi chiari prima di iniziare il lavoro, senza sorprese sul conto finale
            </p>
          </Card>
        </div>
      </Section>

      <Section padding="lg" id="form">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#003366] mb-4">Richiedi un Intervento</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Descrivici il tuo problema idraulico e faremo un preventivo personalizzato
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card>
            <ContactForm showAddress showServiceSelect />
          </Card>
        </div>
      </Section>

      <Section background="gray" padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#003366] mb-4">Domande Frequenti sui Servizi</h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <FAQAccordion faqs={faqs} />
        </div>
      </Section>

      <Section background="dark" padding="lg" className="text-center">
        <h2 className="text-4xl font-bold mb-4">Hai Bisogno di Aiuto Subito?</h2>
        <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
          Contattaci immediatamente. Siamo disponibili 24/7 per emergenze
        </p>
        <PhoneButton variant="emergency" size="lg" source="servizi_bottom" />
      </Section>
    </>
  );
}
