import React, { useState, useEffect } from 'react';
import { Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import EventCard from '@/components/ui/EventCard';
import { getEvents } from '@/services/eventService';
import { Input } from '@/components/ui/input';
import { MultiSelect } from '@/components/ui/multi-select';
import event1 from '@/assets/Imagens_Exemplo/event1_medio.webp';
import event2 from '@/assets/Imagens_Exemplo/event2_medio.webp';
import event3 from '@/assets/Imagens_Exemplo/event3_medio.webp';
import event4 from '@/assets/Imagens_Exemplo/event4_medio.webp';
import event5 from '@/assets/Imagens_Exemplo/event5_medio.webp';
import event6 from '@/assets/Imagens_Exemplo/event6_medio.webp';
import event7 from '@/assets/Imagens_Exemplo/event7_medio.webp';

const eventImages = [event1, event2, event3, event4, event5, event6, event7];

const EventsSection = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [filterName, setFilterName] = useState('');
  const [filterTags, setFilterTags] = useState<string[]>([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const eventsData = await getEvents();
        setEvents(eventsData["events"].sort((a, b) => new Date(a.date.date).getTime() - new Date(b.date.date).getTime()));
        setFilteredEvents(eventsData["events"].sort((a, b) => new Date(a.date.date).getTime() - new Date(b.date.date).getTime()));
      } catch (error) {
        console.error('Failed to fetch events:', error);
      }
    };

    fetchEvents();
  }, []);

  useEffect(() => {
    let filtered = events;

    if (filterName) {
      filtered = filtered.filter(event =>
        event.name.toLowerCase().includes(filterName.toLowerCase())
      );
    }

    if (filterTags.length > 0) {
      filtered = filtered.filter(event =>
        filterTags.every(tag => event.tags.includes(tag))
      );
    }

    setFilteredEvents(filtered);
  }, [events, filterName, filterTags]);

  const allTags = Array.from(new Set(events.flatMap(event => event.tags)));

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground">
            Próximos Eventos
          </h2>
          <Button
            variant="outline"
            size="sm"
            className="flex items-center space-x-2"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="h-4 w-4" />
            <span>Filtrar</span>
          </Button>
        </div>

        {showFilters && (
          <div className="flex items-center space-x-4 mb-8">
            <Input
              placeholder="Nome do evento"
              value={filterName}
              onChange={e => setFilterName(e.target.value)}
              className="max-w-xs"
            />
            <MultiSelect
              options={allTags.map(tag => ({ label: tag, value: tag }))}
              onValueChange={setFilterTags}
              defaultValue={filterTags}
              placeholder="Selecione as tags"
              className="max-w-xs"
            />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event, index) => (
              <EventCard
                key={index}
                title={event.name}
                venue={`${event.location.city} • ${event.location.country}`}
                date={new Date(event.date.date).toLocaleDateString()}
                image={eventImages[index % eventImages.length]}
                id={event.id.split('#')[1]}
              />
            ))
          ) : (
            <p>Nenhum evento foi encontrado.</p>
          )}
        </div>

        <div className="text-center">
          <Button variant="outline" size="lg" className="px-8">
            Explorar →
          </Button>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;