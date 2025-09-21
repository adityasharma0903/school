import React from 'react';
import { Button } from '@/components/ui/button';

interface PageHeroProps {
  title: string;
  subtitle: string;
  description: string;
  backgroundImage: string;
  ctaText?: string;
  ctaAction?: () => void;
}

const PageHero: React.FC<PageHeroProps> = ({
  title,
  subtitle,
  description,
  backgroundImage,
  ctaText,
  ctaAction
}) => {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-primary/80"></div>
      </div>
      
      {/* Organic Shapes */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-accent/20 rounded-full blur-3xl"></div>
      
      <div className="relative container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-6 fade-in">
          <p className="text-secondary font-semibold text-lg uppercase tracking-wide">
            {subtitle}
          </p>
          <h1 className="text-5xl lg:text-7xl font-bold text-primary-foreground leading-tight">
            {title}
          </h1>
          <p className="text-xl text-primary-foreground/80 leading-relaxed max-w-2xl mx-auto">
            {description}
          </p>
          
          {ctaText && (
            <div className="pt-6">
              <Button 
                variant="hero" 
                onClick={ctaAction}
                className="bg-secondary text-primary hover:bg-secondary/90 shadow-large hover:shadow-glow"
              >
                {ctaText}
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PageHero;