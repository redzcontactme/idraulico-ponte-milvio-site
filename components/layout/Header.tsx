'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, Wrench } from 'lucide-react';
import { cn } from '@/lib/utils';
import { siteConfig } from '@/lib/config';
import { Button } from '@/components/shared/Button';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Servizi', href: '/servizi' },
  { name: 'Emergenza 24h', href: '/emergenza-24h' },
  { name: 'Tariffe', href: '/tariffe-preventivo' },
  { name: 'Lavori', href: '/lavori' },
  { name: 'Chi Siamo', href: '/chi-siamo' },
  { name: 'Contatti', href: '/contatti' },
  { name: 'Blog', href: '/blog' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <nav className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="p-2 bg-[#003366] rounded-lg group-hover:bg-[#002347] transition-colors">
              <Wrench className="h-6 w-6 text-white" />
            </div>
            <div className="hidden md:block">
              <div className="font-bold text-[#003366] text-lg leading-tight">
                Idraulico
              </div>
              <div className="text-sm text-gray-600">Ponte Milvio</div>
            </div>
          </Link>

          <div className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-[#00AAFF]',
                  pathname === item.href
                    ? 'text-[#003366] border-b-2 border-[#00AAFF]'
                    : 'text-gray-700'
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <a
              href={`tel:${siteConfig.phone}`}
              className="hidden md:flex items-center space-x-2 text-[#003366] hover:text-[#00AAFF] transition-colors"
            >
              <Phone className="h-5 w-5" />
              <span className="font-semibold">{siteConfig.phoneDisplay}</span>
            </a>

            <Link href="/emergenza-24h" className="hidden sm:block">
              <Button variant="emergency" size="sm">
                Emergenza 24h
              </Button>
            </Link>

            <button
              type="button"
              className="lg:hidden p-2 text-gray-700 hover:text-[#003366]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'text-base font-medium px-2 py-2 rounded-md transition-colors',
                    pathname === item.href
                      ? 'text-[#003366] bg-blue-50'
                      : 'text-gray-700 hover:bg-gray-50'
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center space-x-2 text-[#003366] font-semibold px-2 py-2"
              >
                <Phone className="h-5 w-5" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
