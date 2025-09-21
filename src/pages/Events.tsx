import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Trophy,
  GraduationCap,
  Music,
  Palette,
  BookOpen,
  Star,
  Camera,
  Heart
} from 'lucide-react';
import PageHero from '@/components/common/PageHero';
import schoolEvent from '@/assets/school-event.jpg';

const Events = () => {
  const upcomingEvents = [
    {
      id: 1,
      title: 'Annual Science Fair',
      date: '2024-03-15',
      time: '9:00 AM - 4:00 PM',
      location: 'Main Auditorium',
      description: 'Students showcase their innovative science projects and compete for awards.',
      category: 'Academic',
      attendees: '500+',
      icon: Trophy,
      color: 'bg-blue-500',
      featured: true,
    },
    {
      id: 2,
      title: 'Spring Art Exhibition',
      date: '2024-03-22',
      time: '6:00 PM - 9:00 PM',
      location: 'Art Gallery',
      description: 'Displaying the creative works of our talented art students.',
      category: 'Arts',
      attendees: '200+',
      icon: Palette,
      color: 'bg-pink-500',
      featured: true,
    },
    {
      id: 3,
      title: 'Music Concert',
      date: '2024-04-05',
      time: '7:00 PM - 9:00 PM',
      location: 'Performance Hall',
      description: 'Evening of musical performances by our school bands and choirs.',
      category: 'Music',
      attendees: '300+',
      icon: Music,
      color: 'bg-purple-500',
      featured: true,
    },
    {
      id: 4,
      title: 'Career Fair',
      date: '2024-04-12',
      time: '10:00 AM - 2:00 PM',
      location: 'Gymnasium',
      description: 'Connect with professionals and explore career opportunities.',
      category: 'Career',
      attendees: '400+',
      icon: Users,
      color: 'bg-green-500',
      featured: false,
    },
    {
      id: 5,
      title: 'Literary Awards Ceremony',
      date: '2024-04-18',
      time: '3:00 PM - 5:00 PM',
      location: 'Library Hall',
      description: 'Celebrating our students\' achievements in writing and literature.',
      category: 'Academic',
      attendees: '150+',
      icon: BookOpen,
      color: 'bg-amber-500',
      featured: false,
    },
    {
      id: 6,
      title: 'Sports Day',
      date: '2024-04-25',
      time: '8:00 AM - 5:00 PM',
      location: 'Sports Complex',
      description: 'Annual sports competition featuring various athletic events.',
      category: 'Sports',
      attendees: '800+',
      icon: Trophy,
      color: 'bg-red-500',
      featured: false,
    },
  ];

  const pastEvents = [
    {
      title: 'Winter Graduation Ceremony',
      date: '2024-01-20',
      description: 'Celebrating our graduating class of 2024 with their families.',
      attendees: '600+',
      gallery: '50+ Photos',
    },
    {
      title: 'Holiday Festival',
      date: '2023-12-15',
      description: 'Community celebration with performances and holiday activities.',
      attendees: '800+',
      gallery: '100+ Photos',
    },
    {
      title: 'Fall Drama Production',
      date: '2023-11-10',
      description: 'Student performance of "Romeo and Juliet" by our drama club.',
      attendees: '400+',
      gallery: '75+ Photos',
    },
  ];

  const eventCategories = [
    { name: 'Academic', count: 12, color: 'bg-blue-100 text-blue-800' },
    { name: 'Arts', count: 8, color: 'bg-pink-100 text-pink-800' },
    { name: 'Sports', count: 15, color: 'bg-red-100 text-red-800' },
    { name: 'Music', count: 6, color: 'bg-purple-100 text-purple-800' },
    { name: 'Community', count: 10, color: 'bg-green-100 text-green-800' },
  ];

  const featuredEvents = upcomingEvents.filter(event => event.featured);
  const regularEvents = upcomingEvents.filter(event => !event.featured);

  return (
    <div className="min-h-screen bg-background">
      <PageHero
        title="School Events"
        subtitle="Celebrate With Us"
        description="Join us for exciting events, competitions, performances, and celebrations that bring our school community together throughout the year."
        backgroundImage={schoolEvent}
        ctaText="View Calendar"
      />

      {/* Featured Upcoming Events */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Featured Upcoming Events</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Don't miss these exciting upcoming events that showcase our students' talents and achievements.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {featuredEvents.map((event, index) => (
              <Card 
                key={event.id} 
                className="card-hover border-0 shadow-large overflow-hidden slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className={`${event.color} p-6 text-white text-center`}>
                  <event.icon className="w-16 h-16 mx-auto mb-4" />
                  <Badge className="bg-white/20 text-white mb-2">
                    {event.category}
                  </Badge>
                  <h3 className="text-xl font-bold">{event.title}</h3>
                </div>
                
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      {event.description}
                    </p>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span>{new Date(event.date).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-primary" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-primary" />
                        <span>Expected: {event.attendees}</span>
                      </div>
                    </div>
                    
                    <div className="flex space-x-3 pt-4">
                      <Button variant="hero" className="flex-1">
                        Register
                      </Button>
                      <Button variant="outline" className="flex-1">
                        More Info
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Event Categories */}
      <section className="section-padding bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Event Categories</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Explore the diverse range of events we organize throughout the academic year.
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {eventCategories.map((category, index) => (
              <Card 
                key={index} 
                className="card-hover border-0 shadow-medium text-center slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">{category.count}</div>
                  <Badge className={`${category.color} mb-2`}>
                    {category.name}
                  </Badge>
                  <p className="text-sm text-muted-foreground">Events per year</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* All Upcoming Events */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">All Upcoming Events</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Complete list of upcoming events and activities at EduVen School.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {upcomingEvents.map((event, index) => (
                <Card 
                  key={event.id} 
                  className="card-hover border-0 shadow-soft slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    <div className="md:flex items-start space-y-4 md:space-y-0 md:space-x-6">
                      <div className="flex-shrink-0">
                        <div className={`w-16 h-16 ${event.color} rounded-lg flex items-center justify-center`}>
                          <event.icon className="w-8 h-8 text-white" />
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                          <div>
                            <h3 className="text-xl font-bold mb-1">{event.title}</h3>
                            <Badge className={`bg-${event.category.toLowerCase()}-100 text-${event.category.toLowerCase()}-800`}>
                              {event.category}
                            </Badge>
                          </div>
                          <div className="text-right mt-2 md:mt-0">
                            <div className="text-lg font-semibold text-primary">
                              {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                            </div>
                            <div className="text-sm text-muted-foreground">{event.time}</div>
                          </div>
                        </div>
                        
                        <p className="text-muted-foreground mb-4 leading-relaxed">
                          {event.description}
                        </p>
                        
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4" />
                            <span>{event.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users className="w-4 h-4" />
                            <span>{event.attendees} expected</span>
                          </div>
                        </div>
                        
                        <div className="flex space-x-3">
                          <Button variant="hero" size="sm">
                            Register Now
                          </Button>
                          <Button variant="outline" size="sm">
                            Learn More
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="section-padding bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Recent Highlights</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Take a look at some of our recent successful events and celebrations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pastEvents.map((event, index) => (
              <Card 
                key={index} 
                className="card-hover border-0 shadow-medium slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardContent className="p-6">
                  <div className="text-center mb-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Camera className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                    <p className="text-primary font-medium">
                      {new Date(event.date).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                  </div>
                  
                  <p className="text-muted-foreground text-center mb-4 leading-relaxed">
                    {event.description}
                  </p>
                  
                  <div className="flex justify-between items-center mb-4 text-sm text-muted-foreground">
                    <span className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{event.attendees}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Camera className="w-4 h-4" />
                      <span>{event.gallery}</span>
                    </span>
                  </div>
                  
                  <Button variant="outline" className="w-full">
                    View Gallery
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-primary to-primary/90">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold text-primary-foreground">
              Don't Miss Out on
              <span className="text-secondary block">Amazing Events</span>
            </h2>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Stay updated with our school calendar and never miss an exciting event or important celebration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-secondary text-primary hover:bg-secondary/90 px-8 py-4 text-lg font-semibold rounded-full shadow-large">
                Subscribe to Calendar
              </Button>
              <Button className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-4 text-lg font-semibold rounded-full">
                Event Guidelines
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;