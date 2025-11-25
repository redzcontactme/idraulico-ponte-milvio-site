'use client';

import { useState } from 'react';
import { useContactForm, ContactFormData } from '@/hooks/useContactForm';
import { Button } from '@/components/shared/Button';
import { Send } from 'lucide-react';

interface ContactFormProps {
  serviceType?: string;
  showAddress?: boolean;
  showServiceSelect?: boolean;
  className?: string;
}

export function ContactForm({
  serviceType,
  showAddress = false,
  showServiceSelect = true,
  className,
}: ContactFormProps) {
  const { submitForm, isSubmitting, error } = useContactForm();
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    address: '',
    serviceType: serviceType || '',
    message: '',
    privacyConsent: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitForm(formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  return (
    <form onSubmit={handleSubmit} className={className}>
      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Nome e Cognome *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00AAFF] focus:border-transparent"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Telefono *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00AAFF] focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00AAFF] focus:border-transparent"
            />
          </div>
        </div>

        {showAddress && (
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
              Indirizzo
            </label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Via, numero civico, quartiere"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00AAFF] focus:border-transparent"
            />
          </div>
        )}

        {showServiceSelect && (
          <div>
            <label htmlFor="serviceType" className="block text-sm font-medium text-gray-700 mb-1">
              Tipo di Intervento
            </label>
            <select
              id="serviceType"
              name="serviceType"
              value={formData.serviceType}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00AAFF] focus:border-transparent"
            >
              <option value="">Seleziona un servizio</option>
              <option value="perdite">Perdite d'acqua</option>
              <option value="scarichi">Sblocco scarichi</option>
              <option value="caldaia">Caldaia / Scaldabagno</option>
              <option value="rubinetteria">Rubinetteria</option>
              <option value="condominio">Condominio</option>
              <option value="ristrutturazione">Ristrutturazione</option>
              <option value="altro">Altro</option>
            </select>
          </div>
        )}

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
            Messaggio *
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Descrivi brevemente il problema o la richiesta"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00AAFF] focus:border-transparent resize-none"
          />
        </div>

        <div className="flex items-start">
          <input
            type="checkbox"
            id="privacyConsent"
            name="privacyConsent"
            required
            checked={formData.privacyConsent}
            onChange={handleChange}
            className="mt-1 h-4 w-4 text-[#00AAFF] focus:ring-[#00AAFF] border-gray-300 rounded"
          />
          <label htmlFor="privacyConsent" className="ml-2 text-sm text-gray-600">
            Acconsento al trattamento dei dati personali secondo la{' '}
            <a href="/privacy" className="text-[#00AAFF] hover:underline">
              privacy policy
            </a>
            *
          </label>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
            {error}
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          disabled={isSubmitting}
          icon={Send}
        >
          {isSubmitting ? 'Invio in corso...' : 'Invia Richiesta'}
        </Button>

        <p className="text-xs text-gray-500 text-center">
          * Campi obbligatori
        </p>
      </div>
    </form>
  );
}
