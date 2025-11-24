import { useLocation, Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { CheckCircle2 } from 'lucide-react';
import { useEffect } from 'react';
import { saveTicket } from '@/services/ticketService';

// Reutilizando interfaces definidas em outras páginas para consistência
interface Event {
  id: string;
  name: string;
  date: {
    date: string;
  };
}

interface SelectedTicket {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface LocationState {
  event: Event;
  selectedTickets: SelectedTicket[];
  totalAmount: number;
}

const OrderSuccessPage = () => {
  const location = useLocation();
  const state = location.state as LocationState | null;

  useEffect(() => {
    if (state) {
      saveTicket({ event: state.event, selectedTickets: state.selectedTickets, totalAmount: state.totalAmount });
    }
  }, [state]);

  if (!state) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-8 flex flex-col items-center justify-center text-center">
          <h1 className="text-2xl font-bold mb-4">Informações da compra não encontradas.</h1>
          <p className="text-muted-foreground mb-6">Para ver seus ingressos, acesse a página "Meus Ingressos".</p>
          <Button asChild>
            <Link to="/meus-ingressos">Ver Meus Ingressos</Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  const { event, selectedTickets, totalAmount } = state;

  return (
    <div className="flex flex-col min-h-screen bg-muted/40">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8 flex items-center justify-center">
        <Card className="w-full max-w-2xl">
          <CardHeader className="items-center text-center">
            <CheckCircle2 className="w-16 h-16 text-green-500 mb-4" />
            <CardTitle className="text-3xl">Compra Realizada com Sucesso!</CardTitle>
            <p className="text-muted-foreground pt-2">Seus ingressos foram confirmados. Nos vemos no evento!</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <Separator />
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Resumo da Compra</h3>
              <div>
                <h4 className="font-semibold">{event.name}</h4>
                <p className="text-sm text-muted-foreground">{new Date(event.date.date).toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
              <ul className="space-y-2 text-sm">
                {selectedTickets.map(ticket => (
                  <li key={ticket.id} className="flex justify-between items-center">
                    <span>{ticket.quantity} x {ticket.name}</span>
                    <span className="font-medium">R$ {(ticket.price * ticket.quantity).toFixed(2).replace('.', ',')}</span>
                  </li>
                ))}
              </ul>
              <Separator />
              <div className="flex justify-between items-center font-bold text-base">
                <span>Total Pago</span>
                <span>R$ {totalAmount.toFixed(2).replace('.', ',')}</span>
              </div>
            </div>
            <Separator />
            <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="w-full">
                    <Link to="/my-tickets">Ver Meus Ingressos</Link>
                </Button>
                <Button asChild variant="outline" className="w-full">
                    <Link to="/">Comprar mais</Link>
                </Button>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
};

export default OrderSuccessPage;
