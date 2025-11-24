import Navbar from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, MapPin, Loader2 } from "lucide-react";
import AppFooter from "@/components/layout/Footer";
import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import ImagemDefault from '@/assets/Imagens_Exemplo/event2_medio.webp';
import { Event as EventType, TicketSelectionModal } from "@/components/modals/TicketSelectionModal";
import { getEventById } from "@/services/eventService";

export default function EventDetailsPage() {
  const { eventId } = useParams<{ eventId: string }>();
  const [eventDetails, setEventDetails] = useState<EventType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchEventDetails = async () => {
      if (!eventId) {
        setError("ID do evento não encontrado.");
        setIsLoading(false);
        return;
      }
      try {
        setIsLoading(true);
        const data = await getEventById(eventId);
        data.event.ticketTypes = [
          {
            id: "1",
            name: "Ingresso Padrão",
            price: 50.0,
          },
          {
            id: "2",
            name: "Ingresso VIP",
            price: 150.0,
          },
          {
            id: "3", 
            name: "Ingresso Estudante",
            price: 30.0,
          }
        ]
        // A API parece encapsular o evento em um objeto { event: { ... } }
        setEventDetails(data.event);
      } catch (err) {
        setError("Falha ao buscar os detalhes do evento.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEventDetails();
  }, [eventId]);

  if (isLoading) {
    return (
        <div className="flex flex-col min-h-screen items-center justify-center">
            <Loader2 className="h-16 w-16 animate-spin text-primary mb-4" />
            <p>Carregando detalhes do evento...</p>
        </div>
    );
  }

  if (error) {
    return (
        <div className="flex flex-col min-h-screen items-center justify-center">
            <p className="text-red-500">{error}</p>
        </div>
    );
  }

  if (!eventDetails) {
    return <div>Evento não encontrado.</div>;
  }

  return (
    <>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              {/* Coluna da Imagem */}
              <div className="md:col-span-3">
                <img
                  src={ImagemDefault} // Mantendo imagem padrão por enquanto
                  alt={eventDetails.name}
                  className="w-full h-auto object-cover rounded-lg shadow-lg"
                />
              </div>

              {/* Coluna de Informações */}
              <div className="md:col-span-2 flex flex-col space-y-4">
                {eventDetails.tags && eventDetails.tags.length > 0 && (
                    <Link to={`/category/${eventDetails.tags[0]?.toLowerCase()}`}>
                        <Badge variant="outline">{eventDetails.tags[0]}</Badge>
                    </Link>
                )}
                <h1 className="text-4xl font-bold">{eventDetails.name}</h1>
                <div className="flex items-center text-muted-foreground">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>{new Date(eventDetails.date.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center text-muted-foreground">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>{`${eventDetails.location.city}, ${eventDetails.location.state}`}</span>
                </div>
                <div className="relative">
                  <p className={`text-base transition-all duration-300 ${isDescriptionExpanded ? 'max-h-full' : 'max-h-24 overflow-hidden'}`}>
                    {eventDetails.description}
                  </p>
                  <button
                    onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
                    className="text-blue-500 hover:underline text-sm mt-2"
                  >
                    {isDescriptionExpanded ? 'Ver menos' : 'Ver mais'}
                  </button>
                </div>
                <Button onClick={() => setIsModalOpen(true)} className="w-full md:w-auto">
                  Comprar Ingressos
                </Button>
              </div>
            </div>

            {/* Seção do Mapa */}
            <div className="mt-12">
              <Card>
                <CardHeader>
                  <CardTitle>Localização</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col space-y-4">
                  <div className="w-full h-[450px] bg-secondary rounded-lg flex items-center justify-center">
                      <p className="text-muted-foreground">Preview do mapa. Substitua pela sua implementação com API Key.</p>
                  </div>
                  {eventDetails.location.latitude && eventDetails.location.longitude && (
                    <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${eventDetails.location.latitude},${eventDetails.location.longitude}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-blue-500 hover:underline"
                    >
                        Abrir no Google Maps
                    </a>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
        <AppFooter />
      </div>
      <TicketSelectionModal
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        event={eventDetails}
      />
    </>
  );
}
