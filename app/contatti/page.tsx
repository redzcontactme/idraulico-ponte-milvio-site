import { Metadata } from 'next';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { Section } from '@/components/shared/Section';
import { Card } from '@/components/shared/Card';
import { ContactForm } from '@/components/forms/ContactForm';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Contatti - Termoidraulica Mari',
  description: 'Contattaci a Roma Nord. Telefono, email, indirizzo e orari di apertura di Termoidraulicamari.',
};

export default function ContattiPage() {
  return (
    <>
      <Section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-r from-[#003366] to-[#002347] text-white">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Contattaci</h1>
          <p className="text-xl text-blue-100">
            Siamo qui per aiutarti, 24 ore su 24, 7 giorni su 7
          </p>
        </div>
      </Section>

      <Section padding="lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-[#003366] mb-8">Informazioni di Contatto</h2>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <Phone className="h-6 w-6 text-[#00AAFF] mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-[#003366] mb-1">Telefono</h3>
                  <a href={`tel:${siteConfig.phone}`} className="text-gray-700 hover:text-[#00AAFF] text-lg font-semibold">
                    {siteConfig.phoneDisplay}
                  </a>
                  <p className="text-sm text-gray-600 mt-1">Disponibile 24/7 per emergenze</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Mail className="h-6 w-6 text-[#00AAFF] mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-[#003366] mb-1">Email</h3>
                  <a href={`mailto:${siteConfig.email}`} className="text-gray-700 hover:text-[#00AAFF]">
                    {siteConfig.email}
                  </a>
                  <p className="text-sm text-gray-600 mt-1">Rispondiamo entro 1-2 ore</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <MapPin className="h-6 w-6 text-[#00AAFF] mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-[#003366] mb-1">Indirizzo</h3>
                  <p className="text-gray-700">
                    {siteConfig.address.street}
                  </p>
                  <p className="text-gray-700">
                    {siteConfig.address.zip} {siteConfig.address.city}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="h-6 w-6 text-[#00AAFF] mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-[#003366] mb-1">Orari</h3>
                  <p className="text-gray-700">
                    <strong>Lunedì - Venerdì:</strong> {siteConfig.businessHours.weekdays}
                  </p>
                  <p className="text-gray-700">
                    <strong>Sabato:</strong> {siteConfig.businessHours.saturday}
                  </p>
                  <p className="text-gray-700">
                    <strong>Domenica:</strong> {siteConfig.businessHours.sunday}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Card>
            <h2 className="text-3xl font-bold text-[#003366] mb-6">Scrivici un Messaggio</h2>
            <ContactForm showAddress />
          </Card>
        </div>
      </Section>

      <Section background="blue" padding="lg">
        <div className="aspect-video bg-gray-300 rounded-lg overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2966.7350892852316!2d12.455!3d41.925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13258a0ea0ea0ea1%3A0x0!2sPonte%20Milvio%2C%20Roma!5e0!3m2!1sit!2sit!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Section>

      <Section padding="lg" className="text-center">
        <h2 className="text-4xl font-bold text-[#003366] mb-4">Seguici anche su WhatsApp</h2>
        <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
          Puoi raggiungerci anche tramite WhatsApp per una comunicazione più rapida
        </p>
        <a
          href={`https://wa.me/${siteConfig.whatsapp}?text=Ciao,%20avrei%20bisogno%20di%20informazioni%20sui%20vostri%20servizi`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-green-500 text-white px-8 py-4 rounded-lg hover:bg-green-600 transition-colors font-semibold"
        >
          Apri WhatsApp
        </a>
      </Section>
    </>
  );
}
