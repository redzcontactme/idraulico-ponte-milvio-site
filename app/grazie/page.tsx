import { Metadata } from 'next';
import { CheckCircle, Phone, MessageCircle } from 'lucide-react';
import { Section } from '@/components/shared/Section';
import { Card } from '@/components/shared/Card';
import { Button } from '@/components/shared/Button';
import { PhoneButton } from '@/components/shared/PhoneButton';
import { WhatsAppButton } from '@/components/shared/WhatsAppButton';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Grazie - Idraulico Ponte Milvio',
  description: 'Richiesta inviata con successo. Ti contatteremo presto.',
};

export default function GraziePage() {
  return (
    <Section className="min-h-screen flex items-center justify-center py-20">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8 flex justify-center">
          <div className="p-6 bg-green-100 rounded-full">
            <CheckCircle className="h-24 w-24 text-green-600" />
          </div>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-[#003366] mb-4">Grazie!</h1>

        <p className="text-2xl text-gray-600 mb-8">
          La tua richiesta è stata inviata con successo
        </p>

        <Card className="mb-8 text-left">
          <h2 className="text-2xl font-bold text-[#003366] mb-6">Cosa Succede Adesso</h2>

          <div className="space-y-4">
            <div className="flex items-start space-x-4">
              <div className="bg-[#FFC857] text-[#003366] rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="font-bold text-[#003366] mb-1">Verifica Richiesta</h3>
                <p className="text-gray-600">
                  Il nostro team riceverà la tua richiesta e la processerà in breve tempo
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-[#FFC857] text-[#003366] rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="font-bold text-[#003366] mb-1">Ti Contatteremo</h3>
                <p className="text-gray-600">
                  Riceverai una chiamata o un messaggio di conferma entro 1-2 ore
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-[#FFC857] text-[#003366] rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="font-bold text-[#003366] mb-1">Schedulerai l'Intervento</h3>
                <p className="text-gray-600">
                  Fisseremo la data e l'ora più conveniente per te
                </p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="bg-blue-50 mb-8">
          <p className="text-gray-700 mb-4">
            Se hai urgenza, non aspettare. Contattaci direttamente via telefono o WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <PhoneButton variant="primary" size="lg" source="thank_you" />
            <WhatsAppButton variant="secondary" size="lg" source="thank_you" />
          </div>
        </Card>

        <div className="space-y-4 text-gray-600">
          <p>Numero: {siteConfig.phoneDisplay}</p>
          <p>Email: {siteConfig.email}</p>
          <p>Disponibili 24/7 per emergenze</p>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-gray-600 mb-6">Torna al sito principale</p>
          <Button variant="primary" size="lg" href="/">
            Torna alla Home
          </Button>
        </div>
      </div>
    </Section>
  );
}
