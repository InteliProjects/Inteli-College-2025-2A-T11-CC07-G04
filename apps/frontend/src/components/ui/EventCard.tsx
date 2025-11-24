import React from 'react';
import { MapPin, Calendar } from 'lucide-react';
import { Button } from './button';
import { Link } from 'react-router-dom';

interface EventCardProps {
  id: string;
  title: string;
  venue: string;
  date: string;
  image: string;
  gradient?: string;
}

const EventCard: React.FC<EventCardProps> = ({ 
  id,
  title, 
  venue, 
  date, 
  image,
  gradient = "from-card to-card/80"
}) => {
  return (
    <Link to={`/event/${id}`} className="block group">
      <div className="relative bg-card rounded-lg overflow-hidden shadow-card hover:shadow-glow transition-all duration-300 hover:scale-105 h-full flex flex-col">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        
        {/* Content */}
        <div className="p-6 flex flex-col flex-grow">
          <h3 className="text-lg font-semibold text-card-foreground mb-2 line-clamp-1">
            {title}
          </h3>
          
          <div className="space-y-2 mb-4 flex-grow">
            <div className="flex items-center text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 mr-2 text-brand-blue" />
              <span>{venue}</span>
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <Calendar className="h-4 w-4 mr-2 text-brand-blue" />
              <span>{date}</span>
            </div>
          </div>
          
          <Button variant="outline" size="sm" className="w-full mt-auto group-hover:bg-brand-blue group-hover:text-primary-foreground group-hover:border-brand-blue transition-colors">
            Ver Detalhes
          </Button>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;