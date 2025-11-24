import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { getEvents } from '@/services/eventService';
import carousel1 from '@/assets/Imagens_Exemplo/carousel-1.webp';
import carousel2 from '@/assets/Imagens_Exemplo/carousel-2.webp';
import carousel3 from '@/assets/Imagens_Exemplo/carousel-3.webp';

const mockImages = [carousel1, carousel2, carousel3];

const HeroSection = () => {
  const [events, setEvents] = useState([]);
  const [currentEventIndex, setCurrentEventIndex] = useState(0);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const allEvents = await getEvents();
        setEvents(allEvents.events.sort((a, b) => new Date(a.date.date).getTime() - new Date(b.date.date).getTime()).slice(0, 3));
      } catch (error) {
        console.error("Error fetching events:", error);
      }
    };

    fetchEvents();
  }, []);

  useEffect(() => {
    if (events.length > 0) {
      const timer = setInterval(() => {
        setCurrentEventIndex((prevIndex) => (prevIndex + 1) % events.length);
      }, 5000); // Change slide every 5 seconds

      return () => clearInterval(timer);
    }
  }, [events.length]);

  if (events.length === 0) {
    return <div>Loading...</div>;
  }

  const currentEvent = events[currentEventIndex];

  return (
    <section className="relative overflow-hidden bg-gradient-hero min-h-[500px] lg:min-h-[600px] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent z-10" />
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000"
        style={{
          backgroundImage: `url(${mockImages[currentEventIndex]})`,
        }}
      />
      
      {/* Content */}
      <div className="container mx-auto px-4 lg:px-6 relative z-20">
        <div className="max-w-2xl">
          <div className="mb-4">
            <span className="inline-block bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm font-medium mb-4">
              {currentEvent.location.city} - {currentEvent.location.state}
            </span>
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-foreground/80 text-sm">{currentEvent.tags.join(' • ')}</span>
            </div>
          </div>
          
          <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
            {currentEvent.name}
          </h1>
          
          <p className="text-foreground/90 text-lg mb-6">
            {new Date(currentEvent.date.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })}
          </p>
          
          <div className="mb-8">
            <Button variant="hero" size="xl">
              🎫 INGRESSOS
            </Button>
          </div>
          
          <p className="text-foreground/80 text-sm">
            GARANTA AGORA SEU LUGAR
          </p>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex space-x-2">
          {events.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full cursor-pointer ${index === currentEventIndex ? 'bg-brand-blue animate-pulse' : 'bg-white/50'}`}
              onClick={() => setCurrentEventIndex(index)}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;