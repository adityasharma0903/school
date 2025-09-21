import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Phone } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="section-padding bg-gradient-to-br from-primary via-primary to-primary/90 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="space-y-8">
            <h2 className="text-4xl lg:text-6xl font-bold text-primary-foreground leading-tight">
              Ready to Start Your
              <span className="block text-secondary">Learning Journey?</span>
            </h2>
            
            <p className="text-xl text-primary-foreground/80 leading-relaxed max-w-2xl mx-auto">
              Join thousands of students who have transformed their lives through quality education. 
              Take the first step towards your bright future today.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
              <Button className="bg-secondary text-primary hover:bg-secondary/90 px-8 py-4 text-lg font-semibold rounded-full shadow-large hover:shadow-glow transition-all duration-300 group">
                Apply Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300">
                <Phone className="mr-2 h-5 w-5" />
                Call Us: (555) 123-4567
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="pt-12 flex flex-col sm:flex-row justify-center items-center gap-8 text-primary-foreground/60">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-secondary rounded-full"></div>
                <span>Accredited Institution</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-secondary rounded-full"></div>
                <span>25+ Years Experience</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-secondary rounded-full"></div>
                <span>5000+ Graduates</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;