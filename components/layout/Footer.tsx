import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, Wrench } from 'lucide-react';
import { siteConfig } from '@/lib/config';

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'Servizi', href: '/servizi' },
  { name: 'Emergenza 24h', href: '/emergenza-24h' },
  { name: 'Tariffe', href: '/tariffe-preventivo' },
  { name: 'Lavori', href: '/lavori' },
  { name: 'Chi Siamo', href: '/chi-siamo' },
  { name: 'Contatti', href: '/contatti' },
  { name: 'Blog', href: '/blog' },
];

const services = [
  'Pronto Intervento Perdite',
  'Sblocco Scarichi',
  'Caldaie e Scaldabagni',
  'Rubinetteria',
  'Interventi Condominiali',
  'Ristrutturazioni',
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#003366] text-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="p-2 bg-white/10 rounded-lg">
                <Wrench className="h-6 w-6" />
              </div>
              <div>
                <div className="font-bold text-lg">Idraulico</div>
                <div className="text-sm text-blue-200">Ponte Milvio</div>
              </div>
            </div>
            <p className="text-blue-100 text-sm mb-4">
              Assistenza idraulica professionale a Roma Nord. Disponibili 24 ore su 24 per emergenze.
            </p>
            <div className="flex flex-col space-y-2 text-sm">
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center space-x-2 hover:text-[#FFC857] transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center space-x-2 hover:text-[#FFC857] transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>{siteConfig.email}</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Link Rapidi</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-blue-100 text-sm hover:text-[#FFC857] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Servizi</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service} className="text-blue-100 text-sm">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Contatti</h3>
            <div className="space-y-3 text-sm text-blue-100">
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <div>
                  <div>{siteConfig.address.street}</div>
                  <div>{siteConfig.address.zip} {siteConfig.address.city}</div>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <Clock className="h-4 w-4 mt-1 flex-shrink-0" />
                <div>
                  <div>Lun-Ven: {siteConfig.businessHours.weekdays}</div>
                  <div>Sab: {siteConfig.businessHours.saturday}</div>
                  <div>Dom: {siteConfig.businessHours.sunday}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-blue-100">
            <div>
              © {currentYear} {siteConfig.name}. Tutti i diritti riservati. P.IVA {siteConfig.vat}
            </div>
            <div className="flex space-x-6">
              <Link href="/privacy" className="hover:text-[#FFC857] transition-colors">
                Privacy Policy
              </Link>
              <Link href="/cookie" className="hover:text-[#FFC857] transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
