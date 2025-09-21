import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Palette, 
  Code, 
  Globe, 
  Music, 
  Camera,
  Gamepad2,
  Video,
  Brush,
  Clock,
  Users,
  Trophy,
  Star
} from 'lucide-react';
import PageHero from '@/components/common/PageHero';
import computerLab from '@/assets/computer-lab.jpg';

const Programs = () => {
  const programs = [
    {
      icon: Palette,
      title: 'Visual Arts & Design',
      description: 'Comprehensive art program covering traditional and digital media, design principles, and creative expression.',
      duration: '4 Semesters',
      students: '120+ Students',
      level: 'All Levels',
      color: 'bg-gradient-to-br from-pink-500 to-purple-600',
      features: ['Digital Art', 'Traditional Painting', 'Sculpture', 'Portfolio Development'],
      projects: ['Art Exhibitions', 'Community Murals', 'Design Competitions'],
    },
    {
      icon: Code,
      title: 'Computer Programming',
      description: 'Learn modern programming languages, software development, and problem-solving through coding.',
      duration: '6 Semesters',
      students: '200+ Students',
      level: 'Beginner to Advanced',
      color: 'bg-gradient-to-br from-blue-500 to-cyan-600',
      features: ['Python & JavaScript', 'Web Development', 'Mobile Apps', 'AI & Machine Learning'],
      projects: ['School App', 'Coding Competitions', 'Open Source Projects'],
    },
    {
      icon: Globe,
      title: 'Web Development & Design',
      description: 'Master modern web technologies, responsive design, and user experience principles.',
      duration: '4 Semesters',
      students: '150+ Students',
      level: 'Intermediate',
      color: 'bg-gradient-to-br from-green-500 to-teal-600',
      features: ['HTML/CSS/JS', 'React & Node.js', 'UI/UX Design', 'Database Management'],
      projects: ['School Website', 'E-commerce Sites', 'Portfolio Websites'],
    },
    {
      icon: Video,
      title: 'Digital Media Production',
      description: 'Video production, editing, animation, and multimedia storytelling for modern audiences.',
      duration: '4 Semesters',
      students: '80+ Students',
      level: 'All Levels',
      color: 'bg-gradient-to-br from-red-500 to-orange-600',
      features: ['Video Editing', '3D Animation', 'Sound Design', 'Motion Graphics'],
      projects: ['School Films', 'Documentary Projects', 'Animation Shorts'],
    },
    {
      icon: Music,
      title: 'Music Technology',
      description: 'Combine traditional music with modern technology, including recording and music production.',
      duration: '4 Semesters',
      students: '90+ Students',
      level: 'All Levels',
      color: 'bg-gradient-to-br from-purple-500 to-pink-600',
      features: ['Digital Audio', 'Music Production', 'Sound Engineering', 'Live Performance'],
      projects: ['Album Recording', 'Concert Production', 'Audio Engineering'],
    },
    {
      icon: Camera,
      title: 'Photography & Visual Media',
      description: 'Professional photography techniques, digital editing, and visual storytelling methods.',
      duration: '3 Semesters',
      students: '70+ Students',
      level: 'Beginner to Advanced',
      color: 'bg-gradient-to-br from-indigo-500 to-blue-600',
      features: ['Digital Photography', 'Photo Editing', 'Studio Lighting', 'Portfolio Creation'],
      projects: ['Photo Exhibitions', 'School Yearbook', 'Commercial Projects'],
    },
  ];

  const highlights = [
    {
      icon: Trophy,
      title: 'Award-Winning Programs',
      description: 'Our programs have received state and national recognition for excellence in creative education.',
      stat: '25+ Awards',
    },
    {
      icon: Users,
      title: 'Industry Partnerships',
      description: 'Collaborations with leading companies provide real-world experience and internship opportunities.',
      stat: '50+ Partners',
    },
    {
      icon: Star,
      title: 'Student Success',
      description: 'Our graduates go on to top universities and successful careers in creative industries.',
      stat: '95% Success Rate',
    },
    {
      icon: Clock,
      title: 'Flexible Learning',
      description: 'Programs designed to accommodate different schedules and learning preferences.',
      stat: '7 Programs',
    },
  ];

  const testimonials = [
    {
      name: 'Alex Chen',
      program: 'Computer Programming',
      quote: 'The programming course opened my eyes to the possibilities of technology. I\'m now studying Computer Science at MIT!',
      year: 'Class of 2023',
    },
    {
      name: 'Maria Rodriguez',
      program: 'Visual Arts & Design',
      quote: 'The art program helped me develop my creative voice and build a portfolio that got me into art school.',
      year: 'Class of 2023',
    },
    {
      name: 'David Kim',
      program: 'Web Development',
      quote: 'Learning web development here gave me the skills to start my own tech company while still in college.',
      year: 'Class of 2022',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <PageHero
        title="Our Programs"
        subtitle="Creative & Technical Excellence"
        description="Innovative programs that combine creativity with technology, preparing students for the digital future while fostering artistic expression and technical skills."
        backgroundImage={computerLab}
        ctaText="Explore Programs"
      />

      {/* Programs Grid */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Our Popular Programs</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Cutting-edge programs designed to prepare students for careers in the creative and technology industries.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <Card 
                key={index} 
                className="card-hover border-0 shadow-medium overflow-hidden slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-0">
                  <div className={`${program.color} p-6 text-center text-white`}>
                    <program.icon className="w-16 h-16 mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">{program.title}</h3>
                    <div className="flex justify-center space-x-4 text-sm opacity-90">
                      <span>📅 {program.duration}</span>
                      <span>👥 {program.students}</span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {program.description}
                    </p>
                    
                    <div className="space-y-4">
                      <div>
                        <Badge variant="secondary" className="mb-2">
                          {program.level}
                        </Badge>
                      </div>
                      
                      <div>
                        <p className="font-semibold text-sm mb-2">Key Skills:</p>
                        <div className="flex flex-wrap gap-1">
                          {program.features.map((feature, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <p className="font-semibold text-sm mb-2">Projects:</p>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          {program.projects.map((project, i) => (
                            <li key={i}>• {project}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    
                    <Button variant="hero" className="w-full mt-6">
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Program Highlights */}
      <section className="section-padding bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Program Highlights</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              What makes our programs special and how they prepare students for success.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((highlight, index) => (
              <Card 
                key={index} 
                className="card-hover bg-card border-0 shadow-medium text-center slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8">
                  <highlight.icon className="w-16 h-16 mx-auto mb-4 text-primary" />
                  <div className="text-3xl font-bold text-secondary mb-2">{highlight.stat}</div>
                  <h3 className="text-xl font-bold mb-4">{highlight.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {highlight.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              Student Success Stories
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
              Hear from our graduates about how our programs shaped their futures.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index} 
                className="bg-primary-foreground border-0 shadow-large card-hover slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardContent className="p-8">
                  <div className="mb-6">
                    <div className="text-4xl text-secondary mb-4">"</div>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      {testimonial.quote}
                    </p>
                  </div>
                  <div className="border-t pt-4">
                    <p className="font-bold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-primary font-medium">{testimonial.program}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.year}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-secondary to-secondary/90">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold text-primary">
              Ready to Start Your
              <span className="block">Creative Journey?</span>
            </h2>
            <p className="text-xl text-primary/80 leading-relaxed">
              Join thousands of students who have discovered their passion and built successful careers through our programs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg font-semibold rounded-full shadow-large">
                Apply Now
              </Button>
              <Button className="bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-lg font-semibold rounded-full">
                Schedule Info Session
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;