import React from 'react';
import { LucideIcon } from 'lucide-react';

interface CategoryCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  gradient?: string;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ 
  title, 
  description, 
  icon: Icon,
  gradient = "from-secondary to-secondary/80"
}) => {
  return (
    <div className="group relative bg-card rounded-lg p-6 shadow-card hover:shadow-glow transition-all duration-300 hover:scale-105 cursor-pointer">
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} rounded-lg opacity-10 group-hover:opacity-20 transition-opacity`} />
      
      <div className="relative z-10">
        <div className="mb-4">
          <div className="w-12 h-12 bg-brand-blue/10 rounded-lg flex items-center justify-center group-hover:bg-brand-blue/20 transition-colors">
            <Icon className="h-6 w-6 text-brand-blue" />
          </div>
        </div>
        
        <h3 className="text-lg font-semibold text-card-foreground mb-2">
          {title}
        </h3>
        
        <p className="text-sm text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  );
};

export default CategoryCard;