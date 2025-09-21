import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { GraduationCap, Users, Trophy, BookOpen } from 'lucide-react';
import studentsGroup from '@/assets/students-group.jpg';

const AboutSection = () => {
  const stats = [
    { icon: GraduationCap, number: '5K+', label: 'Online Classes', color: 'text-secondary' },
    { icon: Users, number: '7K+', label: 'Students each year', color: 'text-accent' },
    { icon: Trophy, number: '24+', label: 'Award Winning', color: 'text-primary' },
  ];

  return (
    <section className="section-padding bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-primary font-semibold text-lg">ABOUT US</p>
              <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
                Empower Your Learning
                <span className="gradient-text block">Journey Everyday</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                There are many variations of passages of Lorem Ipsum available, but the 
                majority have suffered alteration in some form, by injected humour, or 
                randomised words which don't look even slightly believable.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <Card key={index} className="card-hover bg-card border-0 shadow-medium">
                  <CardContent className="p-6 text-center">
                    <stat.icon className={`w-12 h-12 mx-auto mb-3 ${stat.color}`} />
                    <div className="text-3xl font-bold text-foreground mb-1">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Button variant="hero">
              View More Details
            </Button>
          </div>

          {/* Right Content - Images */}
          <div className="relative">
            {/* Main Image */}
            <div className="relative rounded-3xl overflow-hidden shadow-large">
              <img 
                src={studentsGroup} 
                alt="Students Learning" 
                className="w-full h-96 object-cover"
              />
            </div>

            {/* Floating Card */}
            <Card className="absolute -bottom-8 -left-8 bg-card border-0 shadow-large">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary">25</span>
                  </div>
                  <div>
                    <p className="font-semibold text-lg">Years of</p>
                    <p className="font-semibold text-lg text-primary">Experience</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Background Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/20 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-4 right-8 w-16 h-16 bg-secondary/20 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;