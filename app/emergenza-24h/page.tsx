import { Metadata } from 'next';
import { AlertTriangle, Phone } from 'lucide-react';
import { Section } from '@/components/shared/Section';
import { Button } from '@/components/shared/Button';
import { Card } from '@/components/shared/Card';
import { PhoneButton } from '@/components/shared/PhoneButton';
import { WhatsAppButton } from '@/components/shared/WhatsAppButton';
import { ContactForm } from '@/components/forms/ContactForm';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Termoidraulica Mari Emergenza 24h - Idraulico Ponte Milvio',
  description: 'Emergenza idraulica? Contattaci subito! Disponibili 24 ore su 24, 7 giorni su 7. Intervento rapido garantito a Roma Nord.',
};

const emergencyItems = [
  'Perdite importanti d\'acqua',
  'Allagamenti in casa o in ufficio',
  'Scarichi completamente bloccati',
  'Rotture di tubature',
  'Guasti caldaia in inverno',
  'Malfunzionamenti WC o sanitari',
];

export default function EmergenzaPage() {
  return (
    <>
      <Section className="pt-20 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-red-600 to-[#003366] text-white">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <AlertTriangle className="h-16 w-16 animate-pulse" />
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-4">EMERGENZA 24/7</h1>
          <div className="text-5xl md:text-6xl font-bold mb-6 bg-[#FFC857] text-[#003366] px-8 py-4 rounded-lg inline-block">
            {siteConfig.phoneDisplay}
          </div>
          <p className="text-2xl text-blue-100 mb-6">
            Disponibili sempre. Intervento in 60 minuti.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <PhoneButton variant="emergency" size="lg" source="emergenza_hero" />
            <WhatsAppButton variant="outline" size="lg" source="emergenza_hero" />
          </div>
        </div>
      </Section>

      <Section padding="lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-[#003366] mb-6">Cosa Rientra in Emergenza</h2>
            <div className="space-y-3">
              {emergencyItems.map((item, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <div className="bg-[#FFC857] text-[#003366] rounded-full p-2 flex-shrink-0">
                    <AlertTriangle className="h-5 w-5" />
                  </div>
                  <span className="text-gray-700 text-lg pt-1">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Card className="bg-blue-50 border-2 border-[#003366]">
              <h3 className="text-2xl font-bold text-[#003366] mb-6">Come Procedere</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="bg-[#003366] text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-[#003366]">Chiama Subito</h4>
                    <p className="text-gray-600 text-sm">Contattaci immediatamente per descrivere l'emergenza</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-[#003366] text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-[#003366]">Chiudiamo l'Acqua</h4>
                    <p className="text-gray-600 text-sm">Mentre arrivi, chiudi la saracinesca principale per contenere danni</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-[#003366] text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-[#003366]">Arriveremo in 60 Min</h4>
                    <p className="text-gray-600 text-sm">Il nostro tecnico arriverà equipaggiato per risolvere il problema</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Section>

      <Section background="blue" padding="lg">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-[#003366] mb-4">Compila il Modulo di Emergenza</h2>
          <p className="text-gray-600">Descrivici rapidamente il problema, sarà considerata prioritaria</p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card>
            <ContactForm showAddress showServiceSelect />
          </Card>
        </div>
      </Section>

      <Section background="dark" padding="lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-5xl font-bold text-[#FFC857] mb-2">24/7</div>
            <p className="text-blue-100">Disponibili sempre, festivi compresi</p>
          </div>
          <div>
            <div className="text-5xl font-bold text-[#FFC857] mb-2">60 min</div>
            <p className="text-blue-100">Tempo medio di arrivo nella tua zona</p>
          </div>
          <div>
            <div className="text-5xl font-bold text-[#FFC857] mb-2">Subito</div>
            <p className="text-blue-100">Intervento immediato senza attese</p>
          </div>
        </div>
      </Section>

      <Section padding="lg" className="text-center">
        <h2 className="text-4xl font-bold text-[#003366] mb-12">Non Rimandare</h2>

        <div className="max-w-3xl mx-auto mb-8">
          <p className="text-gray-600 text-lg mb-8">
            Ogni minuto conta in caso di emergenza idraulica. Una perdita non riparata può causare danni ingenti alla tua proprietà. Il nostro team è sempre pronto a intervenire.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${siteConfig.phone}`} className="inline-block">
              <Button variant="emergency" size="lg" icon={Phone}>
                Chiama Ora
              </Button>
            </a>
            <WhatsAppButton variant="secondary" size="lg" source="emergenza_bottom" />
          </div>
        </div>
      </Section>
    </>
  );
}
