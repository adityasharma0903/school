import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Palette, Code, Globe, Music } from 'lucide-react';

const ProgramsSection = () => {
  const programs = [
    {
      icon: Palette,
      title: 'Arts & Multimedia',
      description: 'Creative courses focusing on visual arts, design, and multimedia production.',
      color: 'bg-gradient-to-br from-pink-500 to-purple-600',
      textColor: 'text-white',
    },
    {
      icon: Code,
      title: 'Graphic & Multimedia',
      description: 'Comprehensive programs in graphic design and digital media creation.',
      color: 'bg-gradient-to-br from-orange-400 to-red-500',
      textColor: 'text-white',
    },
    {
      icon: Globe,
      title: 'Web Development',
      description: 'Modern web technologies and full-stack development programs.',
      color: 'bg-gradient-to-br from-blue-400 to-purple-500',
      textColor: 'text-white',
    },
    {
      icon: Music,
      title: 'Music & Sound',
      description: 'Music theory, composition, and audio production courses.',
      color: 'bg-gradient-to-br from-green-400 to-blue-500',
      textColor: 'text-white',
    },
  ];

  return (
    <section className="section-padding bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-lg mb-4">CATEGORIES</p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Our Popular Categories
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our diverse range of educational programs designed to prepare 
            students for the digital future.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, index) => (
            <Card key={index} className="card-hover border-0 shadow-medium overflow-hidden group cursor-pointer">
              <CardContent className="p-0">
                <div className={`${program.color} p-8 text-center transition-all duration-300 group-hover:scale-105`}>
                  <program.icon className={`w-16 h-16 mx-auto mb-4 ${program.textColor}`} />
                  <h3 className={`text-xl font-bold mb-3 ${program.textColor}`}>
                    {program.title}
                  </h3>
                  <p className={`${program.textColor}/90 text-sm leading-relaxed`}>
                    {program.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="hero">
            View All Programs
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;