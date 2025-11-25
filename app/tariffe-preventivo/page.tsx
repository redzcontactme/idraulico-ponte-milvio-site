import { Metadata } from 'next';
import { CreditCard, CheckCircle } from 'lucide-react';
import { Section } from '@/components/shared/Section';
import { Button } from '@/components/shared/Button';
import { Card } from '@/components/shared/Card';
import { ContactForm } from '@/components/forms/ContactForm';

export const metadata: Metadata = {
  title: 'Tariffe e Preventivi - Termoidraulica Mari',
  description: 'Scopri le nostre tariffe trasparenti e richiedi un preventivo gratuito personalizzato.',
};

const pricings = [
  {
    title: 'Intervento Base Feriale',
    time: 'Lun-Ven 08:00-20:00',
    price: 'Da €80',
    description: 'Uscita tecnico, diagnosi e prima riparazione',
  },
  {
    title: 'Intervento Serale/Notturno',
    time: 'Lun-Ven 20:00-08:00',
    price: 'Da €150',
    description: 'Supplemento per interventi fuori orario',
  },
  {
    title: 'Intervento Festivo',
    time: 'Sab, Dom, Festivi',
    price: 'Da €200',
    description: 'Disponibilità garantita anche nei giorni festivi',
  },
  {
    title: 'Sopralluogo Preventivo',
    time: 'Valutazione impianto',
    price: 'Gratuito',
    description: 'Visita tecnica per impianti complessi o ristrutturazioni',
  },
];

export default function TariffePage() {
  return (
    <>
      <Section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-r from-[#003366] to-[#002347] text-white">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Tariffe Trasparenti</h1>
          <p className="text-xl text-blue-100">
            Prezzi chiari, nessuna sorpresa sul conto finale
          </p>
        </div>
      </Section>

      <Section padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#003366] mb-4">I Nostri Prezzi</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-4">
            Questi sono prezzi indicativi. Il costo finale sarà confermato dopo valutazione del problema.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pricings.map((pricing, idx) => (
            <Card key={idx} hover className="flex flex-col">
              <div className="flex items-center mb-4">
                <CreditCard className="h-8 w-8 text-[#003366] mr-3" />
                <div className="text-3xl font-bold text-[#FFC857]">{pricing.price}</div>
              </div>
              <h3 className="text-lg font-bold text-[#003366] mb-2">{pricing.title}</h3>
              <p className="text-sm text-gray-600 mb-3">{pricing.time}</p>
              <p className="text-gray-700 flex-grow">{pricing.description}</p>
            </Card>
          ))}
        </div>

        <div className="mt-8 p-6 bg-blue-50 rounded-lg border-l-4 border-[#00AAFF]">
          <h3 className="font-bold text-[#003366] mb-2">Importante:</h3>
          <p className="text-gray-700">
            Tutti i prezzi includono IVA. Per interventi complessi, offriamo pagamenti rateali. La garanzia sulla manodopera è di 2 anni, quella sui materiali secondo le specifiche del produttore.
          </p>
        </div>
      </Section>

      <Section background="gray" padding="lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-[#003366] mb-6">Cosa Include il Preventivo</h2>
            <div className="space-y-4">
              {[
                'Sopralluogo gratuito presso la tua abitazione',
                'Analisi dettagliata del problema',
                'Preventivo scritto e trasparente',
                'Indicazione tempi di intervento',
                'Garanzia sulla manodopera',
                'Assistenza post-intervento',
              ].map((item, idx) => (
                <div key={idx} className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-[#00AAFF] flex-shrink-0 mt-1" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <Card className="bg-white border-2 border-[#00AAFF]">
            <h3 className="text-2xl font-bold text-[#003366] mb-6">Richiedi Preventivo Gratuito</h3>
            <p className="text-gray-600 mb-6">
              Compila il modulo qui sotto e riceverai un preventivo personalizzato entro poche ore
            </p>
            <ContactForm showAddress showServiceSelect />
          </Card>
        </div>
      </Section>

      <Section padding="lg">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-[#003366] mb-8">Metodi di Pagamento</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'Contanti', desc: 'Pagamento diretto al tecnico' },
              { title: 'Carte', desc: 'Tutte le carte di credito e debito' },
              { title: 'Bonifico', desc: 'Bonifico bancario anticipato' },
              { title: 'Rateale', desc: 'Per importi importanti' },
            ].map((method, idx) => (
              <Card key={idx} className="text-center">
                <h3 className="font-bold text-[#003366] mb-2">{method.title}</h3>
                <p className="text-sm text-gray-600">{method.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section background="blue" padding="lg" className="text-center">
        <h2 className="text-4xl font-bold text-[#003366] mb-4">Hai Domande sui Prezzi?</h2>
        <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
          Contattaci senza impegno. Ti spiegheremo in dettaglio come calcoliamo i preventivi
        </p>
        <Button variant="primary" size="lg" href="/contatti">
          Contattaci
        </Button>
      </Section>
    </>
  );
}
