import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Linkedin } from 'lucide-react';
import teacher1 from '@/assets/teacher-1.jpg';
import teacher2 from '@/assets/teacher-2.jpg';
import teacher3 from '@/assets/teacher-3.jpg';

const FacultySection = () => {
  const teachers = [
    {
      name: 'Dr. Sarah Wilson',
      subject: 'Mathematics & Science',
      image: teacher1,
      experience: '12 years',
      education: 'PhD in Mathematics',
    },
    {
      name: 'Prof. James Rodriguez',
      subject: 'Literature & Arts',
      image: teacher2,
      experience: '8 years',
      education: 'MA in English Literature',
    },
    {
      name: 'Dr. Emily Chen',
      subject: 'Computer Science',
      image: teacher3,
      experience: '10 years',
      education: 'PhD in Computer Science',
    },
  ];

  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-lg mb-4">OUR FACULTY</p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Best Talented Teachers
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Meet our exceptional faculty members who are dedicated to providing 
            quality education and nurturing young minds.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teachers.map((teacher, index) => (
            <Card key={index} className="card-hover bg-card border-0 shadow-medium overflow-hidden">
              <div className="relative">
                <img 
                  src={teacher.image} 
                  alt={teacher.name}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              </div>
              
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1">{teacher.name}</h3>
                    <p className="text-primary font-medium">{teacher.subject}</p>
                  </div>
                  
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p><span className="font-medium">Experience:</span> {teacher.experience}</p>
                    <p><span className="font-medium">Education:</span> {teacher.education}</p>
                  </div>

                  <div className="flex space-x-3 pt-2">
                    <Button size="sm" variant="outline" className="p-2">
                      <Mail className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="p-2">
                      <Linkedin className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="hero">
            View All Faculty
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FacultySection;