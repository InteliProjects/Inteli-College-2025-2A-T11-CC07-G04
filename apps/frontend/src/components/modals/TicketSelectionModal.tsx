
import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { MinusCircle, PlusCircle } from "lucide-react";

// --- Tipos e Interfaces (Mock) ---
export interface TicketType {
  id: string;
  name: string;
  price: number;
  quantityAvailable: number;
}

export interface Event {
  id: string,
  name: string,
  description: string,
  date: {
      date: string
  },
  is_public_location: boolean,
  location: {
      latitude: number,
      longitude: number,
      address: string,
      city: string,
      state: string,
      country: string,
      postal_code: string,
      note: string,
      number: string,
      complement: string
  },
  tags: [
      string,
      string,
      string
  ],
  created_at: {
      date: string
  },
  updated_at: {
      date: string
  },
  its_public: boolean,
  organizer_id: string,
  status: string,
  ticketTypes: TicketType[]
}

interface TicketSelectionModalProps {
  event: Event | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

// --- Componente Principal ---
export function TicketSelectionModal({ event, isOpen, onOpenChange }: TicketSelectionModalProps) {
  const [selectedTickets, setSelectedTickets] = useState<Record<string, number>>({});
  const navigate = useNavigate();

  const handleQuantityChange = (ticketTypeId: string, quantity: number) => {
    setSelectedTickets((prev) => ({
      ...prev,
      [ticketTypeId]: Math.max(0, quantity), // Garante que a quantidade não seja negativa
    }));
  };

  const totalAmount = useMemo(() => {
    return event?.ticketTypes?.reduce((total, ticketType) => {
      const quantity = selectedTickets[ticketType.id] || 0;
      return total + quantity * ticketType.price;
    }, 0) || 0;
  }, [selectedTickets, event]);

  const handleProceedToCheckout = () => {
    if (!event || !event.ticketTypes) return;

    const ticketsForCheckout = event.ticketTypes
      .map(ticketType => ({
        ...ticketType,
        quantity: selectedTickets[ticketType.id] || 0,
      }))
      .filter(ticket => ticket.quantity > 0);

    if (ticketsForCheckout.length === 0) {
      // Adicionar um toast/notificação aqui seria uma boa melhoria
      alert("Por favor, selecione pelo menos um ingresso.");
      return;
    }

    navigate("/checkout", {
      state: {
        event,
        selectedTickets: ticketsForCheckout,
        totalAmount,
      },
    });
  };

  if (!event) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Selecione seus Ingressos</DialogTitle>
          <DialogDescription>
            Escolha os tipos e a quantidade de ingressos para o evento "{event.name}".
          </DialogDescription>
        </DialogHeader>
        
        <div className="py-4 space-y-4">
          {event.ticketTypes?.map((ticketType) => (
            <div key={ticketType.id} className="flex items-center justify-between">
              <div>
                <p className="font-semibold">{ticketType.name}</p>
                <p className="text-sm text-muted-foreground">
                  R$ {ticketType.price.toFixed(2).replace(".", ",")}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleQuantityChange(ticketType.id, (selectedTickets[ticketType.id] || 0) - 1)}
                  disabled={(selectedTickets[ticketType.id] || 0) === 0}
                >
                  <MinusCircle className="h-5 w-5" />
                </Button>
                <span className="w-10 text-center font-bold text-lg">
                  {selectedTickets[ticketType.id] || 0}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleQuantityChange(ticketType.id, (selectedTickets[ticketType.id] || 0) + 1)}
                >
                  <PlusCircle className="h-5 w-5" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <Separator />

        <DialogFooter className="sm:flex-col sm:items-end sm:gap-y-2">
            <div className="flex items-center justify-between w-full">
                <span className="text-lg font-semibold">Total:</span>
                <span className="text-xl font-bold">
                    R$ {totalAmount.toFixed(2).replace(".", ",")}
                </span>
            </div>
          <Button 
            type="button" 
            className="w-full mt-2" 
            onClick={handleProceedToCheckout}
            disabled={totalAmount === 0}
          >
            Prosseguir para Pagamento
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
