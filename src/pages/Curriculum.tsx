import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BookOpen, 
  Calculator, 
  Beaker, 
  Globe, 
  Palette, 
  Music, 
  Trophy,
  Users,
  Clock,
  CheckCircle
} from 'lucide-react';
import PageHero from '@/components/common/PageHero';
import libraryInterior from '@/assets/library-interior.jpg';
import scienceLab from '@/assets/science-lab.jpg';

const Curriculum = () => {
  const subjects = [
    {
      icon: Calculator,
      name: 'Mathematics',
      description: 'Advanced mathematics including algebra, geometry, calculus, and statistics.',
      levels: ['Foundation', 'Intermediate', 'Advanced'],
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Beaker,
      name: 'Sciences',
      description: 'Physics, Chemistry, Biology with hands-on laboratory experiences.',
      levels: ['Basic', 'Intermediate', 'Advanced'],
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: BookOpen,
      name: 'Languages',
      description: 'English Literature, Creative Writing, and Foreign Languages.',
      levels: ['Elementary', 'Intermediate', 'Proficient'],
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      icon: Globe,
      name: 'Social Studies',
      description: 'History, Geography, Civics, and Cultural Studies.',
      levels: ['Foundation', 'Intermediate', 'Advanced'],
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
    {
      icon: Palette,
      name: 'Arts & Design',
      description: 'Visual Arts, Digital Design, and Creative Expression.',
      levels: ['Beginner', 'Intermediate', 'Expert'],
      color: 'text-pink-600',
      bgColor: 'bg-pink-50',
    },
    {
      icon: Music,
      name: 'Music & Drama',
      description: 'Music Theory, Instrumental Training, and Performing Arts.',
      levels: ['Beginner', 'Intermediate', 'Advanced'],
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
    },
  ];

  const programs = [
    {
      title: 'Primary Program',
      grade: 'Grades K-5',
      description: 'Foundation building with focus on literacy, numeracy, and social skills.',
      features: ['Play-based Learning', 'Small Class Sizes', 'Individual Attention', 'Creative Arts'],
      highlight: 'Ages 5-11',
    },
    {
      title: 'Middle School Program',
      grade: 'Grades 6-8',
      description: 'Comprehensive curriculum preparing students for high school challenges.',
      features: ['Advanced Subjects', 'Project-based Learning', 'Leadership Training', 'STEM Focus'],
      highlight: 'Ages 11-14',
    },
    {
      title: 'High School Program',
      grade: 'Grades 9-12',
      description: 'College preparatory program with AP courses and career guidance.',
      features: ['AP Courses', 'College Prep', 'Career Counseling', 'Research Projects'],
      highlight: 'Ages 14-18',
    },
  ];

  const features = [
    {
      icon: Trophy,
      title: 'Award-Winning Curriculum',
      description: 'Nationally recognized academic programs that consistently produce outstanding results.',
    },
    {
      icon: Users,
      title: 'Small Class Sizes',
      description: 'Maximum 15 students per class ensuring personalized attention and better learning outcomes.',
    },
    {
      icon: Clock,
      title: 'Flexible Scheduling',
      description: 'Adaptable schedules to accommodate different learning paces and extracurricular activities.',
    },
    {
      icon: CheckCircle,
      title: 'Proven Results',
      description: '98% graduation rate with 95% of graduates accepted to top universities.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <PageHero
        title="Our Curriculum"
        subtitle="Academic Excellence"
        description="A comprehensive, innovative curriculum designed to challenge, inspire, and prepare students for success in higher education and beyond."
        backgroundImage={libraryInterior}
        ctaText="View Programs"
      />

      {/* Academic Subjects */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Academic Subjects</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive subject offerings that provide students with a well-rounded education and the tools for lifelong learning.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {subjects.map((subject, index) => (
              <Card 
                key={index} 
                className="card-hover border-0 shadow-medium overflow-hidden slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-0">
                  <div className={`${subject.bgColor} p-6 text-center`}>
                    <subject.icon className={`w-16 h-16 mx-auto mb-4 ${subject.color}`} />
                    <h3 className="text-xl font-bold mb-2">{subject.name}</h3>
                  </div>
                  <div className="p-6">
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {subject.description}
                    </p>
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-foreground">Skill Levels:</p>
                      <div className="flex flex-wrap gap-2">
                        {subject.levels.map((level, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {level}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Grade Programs */}
      <section className="section-padding bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Grade Programs</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Age-appropriate programs designed to meet students at their developmental stage and guide them to the next level.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <Card 
                key={index} 
                className="card-hover border-0 shadow-medium slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <Badge className="bg-primary text-primary-foreground mb-4 px-4 py-1">
                      {program.highlight}
                    </Badge>
                    <h3 className="text-2xl font-bold mb-2">{program.title}</h3>
                    <p className="text-primary font-semibold">{program.grade}</p>
                  </div>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {program.description}
                  </p>
                  
                  <div className="space-y-3">
                    <p className="font-semibold text-foreground">Key Features:</p>
                    <ul className="space-y-2">
                      {program.features.map((feature, i) => (
                        <li key={i} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-secondary" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Button variant="hero" className="w-full mt-6">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum Features */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 fade-in">
              <div>
                <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                  Why Choose Our
                  <span className="gradient-text block">Curriculum?</span>
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  Our curriculum is carefully crafted to balance academic rigor with practical skills, ensuring students are prepared for both higher education and real-world challenges.
                </p>
              </div>

              <div className="space-y-6">
                {features.map((feature, index) => (
                  <div 
                    key={index} 
                    className="flex items-start space-x-4 slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <img 
                src={scienceLab} 
                alt="Science Laboratory" 
                className="rounded-3xl shadow-large w-full h-96 object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-card border-0 shadow-large rounded-2xl p-6">
                <div className="text-3xl font-bold text-secondary">15:1</div>
                <div className="text-sm font-medium text-muted-foreground">Student-Teacher Ratio</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-primary to-primary/90">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold text-primary-foreground">
              Experience Our
              <span className="text-secondary block">Academic Excellence</span>
            </h2>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Schedule a campus visit to see our curriculum in action and meet our dedicated faculty.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-secondary text-primary hover:bg-secondary/90 px-8 py-4 text-lg font-semibold rounded-full shadow-large">
                Schedule Visit
              </Button>
              <Button className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-4 text-lg font-semibold rounded-full">
                Download Curriculum Guide
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Curriculum;