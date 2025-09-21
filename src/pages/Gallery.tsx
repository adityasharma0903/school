import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Camera, Video, Users, Calendar } from 'lucide-react';
import PageHero from '@/components/common/PageHero';
import studentsGroup from '@/assets/students-group.jpg';
import libraryInterior from '@/assets/library-interior.jpg';
import scienceLab from '@/assets/science-lab.jpg';
import gymnasium from '@/assets/gymnasium.jpg';

const Gallery = () => {
  const galleryItems = [
    { image: studentsGroup, title: 'Student Life', category: 'Campus', date: '2024-02-15' },
    { image: libraryInterior, title: 'Modern Library', category: 'Facilities', date: '2024-02-10' },
    { image: scienceLab, title: 'Science Lab', category: 'Academics', date: '2024-02-05' },
    { image: gymnasium, title: 'Sports Complex', category: 'Sports', date: '2024-01-30' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <PageHero
        title="Photo Gallery"
        subtitle="Capturing Memories"
        description="Explore the vibrant life at EduVen through our collection of photos showcasing student activities, facilities, and memorable moments."
        backgroundImage={studentsGroup}
        ctaText="View All Photos"
      />

      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">School Life Gallery</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Glimpses of our vibrant school community, events, and learning environments.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {galleryItems.map((item, index) => (
              <Card key={index} className="card-hover border-0 shadow-medium overflow-hidden slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="relative">
                  <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
                  <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground">
                    {item.category}
                  </Badge>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.date}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;