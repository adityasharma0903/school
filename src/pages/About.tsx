import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  GraduationCap, 
  Users, 
  Trophy, 
  BookOpen, 
  Target, 
  Heart, 
  Star,
  Award
} from 'lucide-react';
import PageHero from '@/components/common/PageHero';
import StatsGrid from '@/components/common/StatsGrid';
import schoolBuilding from '@/assets/school-building.jpg';
import studentsGroup from '@/assets/students-group.jpg';

const About = () => {
  const stats = [
    { icon: GraduationCap, number: '25+', label: 'Years of Excellence', color: 'text-primary' },
    { icon: Users, number: '5,000+', label: 'Happy Students', color: 'text-secondary' },
    { icon: Trophy, number: '150+', label: 'Awards Won', color: 'text-accent' },
    { icon: BookOpen, number: '50+', label: 'Courses Offered', color: 'text-primary' },
  ];

  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for excellence in every aspect of education, from curriculum design to student support services.',
    },
    {
      icon: Heart,
      title: 'Compassion',
      description: 'We create a nurturing environment where every student feels valued, supported, and encouraged to grow.',
    },
    {
      icon: Star,
      title: 'Innovation',
      description: 'We embrace innovative teaching methods and technology to prepare students for the future.',
    },
    {
      icon: Award,
      title: 'Integrity',
      description: 'We uphold the highest standards of honesty, fairness, and ethical behavior in all our interactions.',
    },
  ];

  const milestones = [
    { year: '1999', event: 'EduVen School Founded', description: 'Started with a vision to provide quality education' },
    { year: '2005', event: 'First Campus Expansion', description: 'Added new facilities and increased student capacity' },
    { year: '2010', event: 'Technology Integration', description: 'Introduced digital learning platforms and smart classrooms' },
    { year: '2015', event: 'International Accreditation', description: 'Received recognition from global education bodies' },
    { year: '2020', event: 'Virtual Learning Platform', description: 'Launched comprehensive online education system' },
    { year: '2024', event: 'Sustainability Initiative', description: 'Became carbon-neutral campus with green technologies' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <PageHero
        title="About EduVen"
        subtitle="Our Story"
        description="Developing thoughts for the future through innovative education, dedicated faculty, and a commitment to excellence that has shaped young minds for over 25 years."
        backgroundImage={schoolBuilding}
        ctaText="Learn More"
      />

      {/* Mission & Vision Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 fade-in">
              <div>
                <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                  Our Mission &
                  <span className="gradient-text block">Vision</span>
                </h2>
                <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                  <p>
                    <strong className="text-primary">Mission:</strong> To provide transformative education that empowers students to become critical thinkers, compassionate leaders, and responsible global citizens who contribute positively to society.
                  </p>
                  <p>
                    <strong className="text-primary">Vision:</strong> To be the leading educational institution that inspires lifelong learning, fosters innovation, and shapes the future leaders of tomorrow through excellence in academics and character development.
                  </p>
                </div>
              </div>
              
              <Button variant="hero" className="scale-hover">
                Discover Our Programs
              </Button>
            </div>

            <div className="relative">
              <img 
                src={studentsGroup} 
                alt="Students Learning Together" 
                className="rounded-3xl shadow-large w-full h-96 object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-secondary text-primary p-6 rounded-2xl shadow-large">
                <div className="text-3xl font-bold">98%</div>
                <div className="text-sm font-medium">Student Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsGrid 
        stats={stats}
        title="Our Achievements"
        description="Numbers that reflect our commitment to educational excellence and student success."
      />

      {/* Core Values Section */}
      <section className="section-padding bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Our Core Values</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The principles that guide everything we do and shape our educational approach.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card 
                key={index} 
                className="card-hover bg-card border-0 shadow-medium slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8 text-center">
                  <value.icon className="w-16 h-16 mx-auto mb-4 text-primary" />
                  <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Our Journey</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Key milestones in our 25+ year commitment to educational excellence.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary/20"></div>
              
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div 
                    key={index} 
                    className="relative flex items-start space-x-8 slide-up"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-medium">
                      <span className="text-primary-foreground font-bold text-sm">
                        {milestone.year}
                      </span>
                    </div>
                    <Card className="flex-1 card-hover border-0 shadow-soft">
                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold text-primary mb-2">
                          {milestone.event}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {milestone.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                ))}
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
              Ready to Join Our
              <span className="text-secondary block">Educational Family?</span>
            </h2>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Discover how EduVen can help your child reach their full potential and prepare for a bright future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-secondary text-primary hover:bg-secondary/90 px-8 py-4 text-lg font-semibold rounded-full shadow-large">
                Schedule a Visit
              </Button>
              <Button className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-4 text-lg font-semibold rounded-full">
                Download Brochure
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;