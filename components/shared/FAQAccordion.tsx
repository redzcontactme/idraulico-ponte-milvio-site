'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { FAQ } from '@/data/faqs';

interface FAQAccordionProps {
  faqs: FAQ[];
  className?: string;
}

export function FAQAccordion({ faqs, className }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className={cn('space-y-3', className)}>
      {faqs.map((faq) => (
        <div
          key={faq.id}
          className="bg-white rounded-lg border border-gray-200 overflow-hidden"
        >
          <button
            onClick={() => toggle(faq.id)}
            className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
          >
            <span className="font-semibold text-[#003366] pr-4">{faq.question}</span>
            <ChevronDown
              className={cn(
                'h-5 w-5 text-[#003366] transition-transform flex-shrink-0',
                openId === faq.id && 'transform rotate-180'
              )}
            />
          </button>
          {openId === faq.id && (
            <div className="px-5 pb-5 text-gray-600">
              {faq.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
