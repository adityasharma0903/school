import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import PageHero from '@/components/common/PageHero';
import schoolBuilding from '@/assets/school-building.jpg';

const Contact = () => {
  const contactInfo = [
    { icon: MapPin, title: 'Address', info: '123 Education Street, Learning City, LC 12345' },
    { icon: Phone, title: 'Phone', info: '+1 (555) 123-4567' },
    { icon: Mail, title: 'Email', info: 'info@eduven.edu' },
    { icon: Clock, title: 'Office Hours', info: 'Monday - Friday: 8:00 AM - 5:00 PM' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <PageHero
        title="Contact Us"
        subtitle="Get In Touch"
        description="Have questions about admissions, programs, or school life? We're here to help and would love to hear from you."
        backgroundImage={schoolBuilding}
        ctaText="Call Us Now"
      />

      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-8 fade-in">
              <h2 className="text-4xl font-bold">Let's Connect</h2>
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-start space-x-4 slide-up"
                       style={{ animationDelay: `${index * 0.1}s` }}>
                    <item.icon className="w-6 h-6 text-primary mt-1" />
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="text-muted-foreground">{item.info}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Card className="border-0 shadow-large slide-up">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Send us a Message</h3>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input placeholder="First Name" />
                    <Input placeholder="Last Name" />
                  </div>
                  <Input placeholder="Email Address" type="email" />
                  <Input placeholder="Phone Number" type="tel" />
                  <Textarea placeholder="Your Message" rows={5} />
                  <Button variant="hero" className="w-full">Send Message</Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;