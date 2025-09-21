import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, PlayCircle } from 'lucide-react';
import heroGraduate from '@/assets/hero-graduate.jpg';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-background overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/30 to-secondary/10"></div>
      
      {/* Organic Shapes */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-accent/20 rounded-full blur-3xl"></div>
      
      <div className="relative container mx-auto px-4 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="space-y-8 fade-in">
            <div className="space-y-2">
              <p className="text-primary font-medium text-lg">LIVE EDUCATION</p>
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                Developing 
                <span className="gradient-text block">Thoughts</span>
                for the Future
              </h1>
            </div>
            
            <p className="text-xl text-muted-foreground leading-relaxed max-w-md">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button variant="hero" className="group">
                GET STARTED
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button variant="hero-outline" className="group">
                <PlayCircle className="mr-2 h-5 w-5" />
                How it Works
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="pt-8">
              <p className="text-sm text-muted-foreground mb-4">Trusted by Companies All Over the World</p>
              <div className="flex items-center space-x-8 opacity-60">
                <div className="text-lg font-semibold">CAMBRIDGE</div>
                <div className="text-lg font-semibold">DocuSign</div>
                <div className="text-lg font-semibold">Courserian</div>
                <div className="text-lg font-semibold">EDBLOCK</div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="relative lg:scale-110">
            {/* Main Graduate Image */}
            <div className="relative w-80 h-80 mx-auto">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-secondary to-accent p-1">
                <div className="w-full h-full rounded-full overflow-hidden bg-background">
                  <img 
                    src={heroGraduate} 
                    alt="Graduate Student" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground px-4 py-2 rounded-full font-semibold shadow-large">
                600+ Happy
              </div>
              
              <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-2xl p-4 shadow-large">
                <div className="flex items-center space-x-3">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-secondary"></div>
                    <div className="w-8 h-8 rounded-full bg-accent"></div>
                    <div className="w-8 h-8 rounded-full bg-primary"></div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold">5,000+ Students</p>
                    <p className="text-xs text-muted-foreground">Join our community</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Background Decorative Elements */}
            <div className="absolute top-1/4 right-0 w-3 h-20 bg-secondary rounded-full opacity-30"></div>
            <div className="absolute bottom-1/4 left-0 w-2 h-16 bg-accent rounded-full opacity-30"></div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-20 pt-16 border-t border-border">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">25+</div>
              <div className="text-sm text-muted-foreground">Years of Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">5K+</div>
              <div className="text-sm text-muted-foreground">Active Classes</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">7K+</div>
              <div className="text-sm text-muted-foreground">Students each year</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">24+</div>
              <div className="text-sm text-muted-foreground">Award Winning</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;