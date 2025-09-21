import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface Stat {
  icon: LucideIcon;
  number: string;
  label: string;
  color: string;
}

interface StatsGridProps {
  stats: Stat[];
  title?: string;
  description?: string;
}

const StatsGrid: React.FC<StatsGridProps> = ({ stats, title, description }) => {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container mx-auto px-4">
        {(title || description) && (
          <div className="text-center mb-16 fade-in">
            {title && (
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">{title}</h2>
            )}
            {description && (
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                {description}
              </p>
            )}
          </div>
        )}
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <Card 
              key={index} 
              className="card-hover bg-card border-0 shadow-medium slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-8 text-center">
                <stat.icon className={`w-16 h-16 mx-auto mb-4 ${stat.color}`} />
                <div className="text-4xl font-bold text-foreground mb-2">{stat.number}</div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsGrid;