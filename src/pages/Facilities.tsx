import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BookOpen, 
  Beaker, 
  Dumbbell, 
  Utensils, 
  Wifi,
  Shield,
  Bus,
  Stethoscope,
  Monitor,
  TreePine,
  MapPin,
  Clock
} from 'lucide-react';
import PageHero from '@/components/common/PageHero';
import StatsGrid from '@/components/common/StatsGrid';
import gymnasium from '@/assets/gymnasium.jpg';
import libraryInterior from '@/assets/library-interior.jpg';
import scienceLab from '@/assets/science-lab.jpg';

const Facilities = () => {
  const facilities = [
    {
      icon: BookOpen,
      name: 'Modern Library',
      description: 'State-of-the-art library with over 50,000 books, digital resources, and quiet study spaces.',
      image: libraryInterior,
      features: ['50,000+ Books', 'Digital Database', 'Study Rooms', 'Research Support'],
      capacity: '200 Students',
      hours: '7:00 AM - 8:00 PM',
    },
    {
      icon: Beaker,
      name: 'Science Laboratories',
      description: 'Fully equipped labs for Physics, Chemistry, and Biology with modern equipment and safety systems.',
      image: scienceLab,
      features: ['Modern Equipment', 'Safety Systems', 'Research Tools', 'Expert Supervision'],
      capacity: '30 Students per Lab',
      hours: '8:00 AM - 6:00 PM',
    },
    {
      icon: Dumbbell,
      name: 'Sports Complex',
      description: 'Complete sports facilities including gymnasium, outdoor courts, and fitness equipment.',
      image: gymnasium,
      features: ['Basketball Court', 'Fitness Center', 'Swimming Pool', 'Outdoor Courts'],
      capacity: '500 Students',
      hours: '6:00 AM - 9:00 PM',
    },
    {
      icon: Monitor,
      name: 'Computer Labs',
      description: 'Modern computer labs with latest software and high-speed internet for digital learning.',
      image: '/api/placeholder/600/400',
      features: ['Latest Software', 'High-Speed Internet', '1:1 Computer Ratio', 'Technical Support'],
      capacity: '40 Students per Lab',
      hours: '7:00 AM - 7:00 PM',
    },
    {
      icon: Utensils,
      name: 'Cafeteria',
      description: 'Spacious dining facility serving nutritious meals with options for various dietary needs.',
      image: '/api/placeholder/600/400',
      features: ['Nutritious Meals', 'Dietary Options', 'Fresh Ingredients', 'Comfortable Seating'],
      capacity: '800 Students',
      hours: '7:00 AM - 3:00 PM',
    },
    {
      icon: TreePine,
      name: 'Outdoor Spaces',
      description: 'Beautiful campus grounds with gardens, recreational areas, and outdoor learning spaces.',
      image: '/api/placeholder/600/400',
      features: ['Garden Areas', 'Playground', 'Outdoor Classrooms', 'Walking Paths'],
      capacity: 'Unlimited',
      hours: '24/7 Access',
    },
  ];

  const amenities = [
    {
      icon: Wifi,
      title: 'High-Speed WiFi',
      description: 'Campus-wide high-speed internet connectivity for seamless digital learning.',
    },
    {
      icon: Shield,
      title: 'Security Systems',
      description: '24/7 security monitoring with access control and emergency response systems.',
    },
    {
      icon: Bus,
      title: 'Transportation',
      description: 'Safe and reliable school bus service covering multiple routes across the city.',
    },
    {
      icon: Stethoscope,
      title: 'Health Center',
      description: 'On-campus medical facility with qualified nursing staff and emergency care.',
    },
  ];

  const stats = [
    { icon: BookOpen, number: '50K+', label: 'Books & Resources', color: 'text-primary' },
    { icon: Monitor, number: '15', label: 'Computer Labs', color: 'text-secondary' },
    { icon: Beaker, number: '12', label: 'Science Labs', color: 'text-accent' },
    { icon: Dumbbell, number: '25+', label: 'Sports Facilities', color: 'text-primary' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <PageHero
        title="Our Facilities"
        subtitle="World-Class Infrastructure"
        description="Modern, safe, and inspiring learning environments equipped with cutting-edge technology and resources to support every aspect of student development."
        backgroundImage={gymnasium}
        ctaText="Take a Tour"
      />

      {/* Facilities Grid */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Campus Facilities</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Explore our comprehensive facilities designed to provide the best learning environment for our students.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {facilities.map((facility, index) => (
              <Card 
                key={index} 
                className="card-hover border-0 shadow-medium overflow-hidden slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="md:flex">
                  <div className="md:w-1/2">
                    <img 
                      src={facility.image} 
                      alt={facility.name}
                      className="w-full h-64 md:h-full object-cover"
                    />
                  </div>
                  <CardContent className="md:w-1/2 p-6">
                    <div className="flex items-center mb-4">
                      <facility.icon className="w-8 h-8 text-primary mr-3" />
                      <h3 className="text-xl font-bold">{facility.name}</h3>
                    </div>
                    
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {facility.description}
                    </p>
                    
                    <div className="space-y-3 mb-4">
                      <div className="flex flex-wrap gap-2">
                        {facility.features.map((feature, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-primary" />
                          <span className="text-muted-foreground">{facility.capacity}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-primary" />
                          <span className="text-muted-foreground">{facility.hours}</span>
                        </div>
                      </div>
                    </div>
                    
                    <Button variant="outline" className="w-full">
                      View Details
                    </Button>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsGrid 
        stats={stats}
        title="Facility Statistics"
        description="Numbers that showcase the scale and quality of our campus infrastructure."
      />

      {/* Amenities Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Campus Amenities</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Additional services and amenities that make our campus a safe and comfortable place to learn.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {amenities.map((amenity, index) => (
              <Card 
                key={index} 
                className="card-hover bg-card border-0 shadow-medium text-center slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8">
                  <amenity.icon className="w-16 h-16 mx-auto mb-4 text-primary" />
                  <h3 className="text-xl font-bold mb-4">{amenity.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {amenity.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Tour Section */}
      <section className="section-padding bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="space-y-8 fade-in">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Take a Virtual
                <span className="gradient-text block">Campus Tour</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Can't visit in person? Experience our campus virtually with our interactive 360° tour that showcases all our facilities and learning spaces.
              </p>
              
              <div className="bg-gradient-to-r from-primary to-secondary p-1 rounded-3xl inline-block">
                <div className="bg-background rounded-3xl p-8">
                  <div className="w-full h-64 bg-muted rounded-2xl flex items-center justify-center mb-6">
                    <div className="text-center">
                      <Monitor className="w-16 h-16 mx-auto mb-4 text-primary" />
                      <p className="text-muted-foreground">360° Virtual Tour</p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button variant="hero">
                      Start Virtual Tour
                    </Button>
                    <Button variant="outline">
                      Schedule Physical Tour
                    </Button>
                  </div>
                </div>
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
              <span className="text-secondary block">Amazing Campus</span>
            </h2>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Visit our campus to see our world-class facilities firsthand and imagine your child's educational journey here.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-secondary text-primary hover:bg-secondary/90 px-8 py-4 text-lg font-semibold rounded-full shadow-large">
                Schedule Campus Tour
              </Button>
              <Button className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-4 text-lg font-semibold rounded-full">
                Download Facilities Brochure
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Facilities;