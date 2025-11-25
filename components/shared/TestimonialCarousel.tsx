'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Card } from './Card';
import { StarRating } from './StarRating';
import type { Testimonial } from '@/data/testimonials';

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
}

export function TestimonialCarousel({ testimonials }: TestimonialCarouselProps) {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const testimonial = testimonials[current];

  return (
    <div className="relative max-w-4xl mx-auto">
      <Card className="relative">
        <div className="absolute top-6 left-6 text-[#00AAFF] opacity-20">
          <Quote className="h-12 w-12" />
        </div>

        <div className="relative pt-12 pb-8 px-6 md:px-12">
          <StarRating rating={testimonial.rating} className="mb-4 justify-center" />

          <p className="text-gray-700 text-lg mb-6 text-center italic">
            "{testimonial.text}"
          </p>

          <div className="text-center">
            <div className="font-bold text-[#003366]">{testimonial.name}</div>
            <div className="text-sm text-gray-500">{testimonial.location}</div>
          </div>
        </div>
      </Card>

      <div className="flex items-center justify-center space-x-4 mt-6">
        <button
          onClick={prev}
          className="p-2 rounded-full bg-white border border-gray-300 hover:bg-gray-50 transition-colors"
          aria-label="Precedente"
        >
          <ChevronLeft className="h-5 w-5 text-[#003366]" />
        </button>

        <div className="flex space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-2 rounded-full transition-all ${
                index === current ? 'w-8 bg-[#00AAFF]' : 'w-2 bg-gray-300'
              }`}
              aria-label={`Vai alla recensione ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="p-2 rounded-full bg-white border border-gray-300 hover:bg-gray-50 transition-colors"
          aria-label="Successivo"
        >
          <ChevronRight className="h-5 w-5 text-[#003366]" />
        </button>
      </div>
    </div>
  );
}
