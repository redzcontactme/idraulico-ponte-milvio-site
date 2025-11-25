'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export interface ContactFormData {
  name: string;
  email?: string;
  phone: string;
  address?: string;
  serviceType?: string;
  message: string;
  privacyConsent?: boolean;
}

export interface BookingFormData extends ContactFormData {
  preferredDate?: string;
  preferredTime?: string;
}

export function useContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const submitForm = async (data: ContactFormData | BookingFormData) => {
    setIsSubmitting(true);
    setError(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log('Form submitted:', data);

      trackFormSubmission(data);

      router.push('/grazie');

      return { success: true };
    } catch (err) {
      const errorMessage = 'Si è verificato un errore. Riprova o chiamaci direttamente.';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    submitForm,
    isSubmitting,
    error,
  };
}

function trackFormSubmission(data: ContactFormData | BookingFormData) {
  if (typeof window !== 'undefined') {
    console.log('Analytics event: form_submission', {
      serviceType: data.serviceType || 'general',
      hasEmail: !!data.email,
      hasAddress: !!data.address,
    });
  }
}
