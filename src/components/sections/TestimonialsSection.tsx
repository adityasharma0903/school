import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Jessica Martin',
      role: 'Student',
      image: '/api/placeholder/80/80',
      rating: 5,
      testimonial: 'EduVen has transformed my learning experience. The teachers are incredibly supportive and the curriculum is perfectly structured for real-world application.',
    },
    {
      name: 'Michael Chen',
      role: 'Parent',
      image: '/api/placeholder/80/80',
      rating: 5,
      testimonial: 'As a parent, I appreciate the individual attention my child receives. The school\'s approach to education is both innovative and nurturing.',
    },
    {
      name: 'Sarah Johnson',
      role: 'Graduate',
      image: '/api/placeholder/80/80',
      rating: 5,
      testimonial: 'The skills and knowledge I gained at EduVen prepared me exceptionally well for university and beyond. Highly recommended!',
    },
  ];

  return (
    <section className="section-padding bg-primary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-secondary font-semibold text-lg mb-4">TESTIMONIALS</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            What Our Students Says
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Discover why students and parents trust EduVen for quality education 
            and exceptional learning experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-primary-foreground border-0 shadow-large card-hover">
              <CardContent className="p-8">
                {/* Quote Icon */}
                <Quote className="w-8 h-8 text-secondary mb-4" />
                
                {/* Rating */}
                <div className="flex space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-muted-foreground leading-relaxed mb-6">
                  "{testimonial.testimonial}"
                </p>

                {/* Author Info */}
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                    <span className="text-secondary font-semibold text-lg">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;