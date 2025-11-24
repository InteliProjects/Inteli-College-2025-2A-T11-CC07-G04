import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useState, useEffect } from 'react';
import { getTickets, PurchasedTicket } from '@/services/ticketService';
import TicketCard from '@/components/ui/TicketCard';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const MyTicketsPage = () => {
  const [tickets, setTickets] = useState<PurchasedTicket[]>([]);

  useEffect(() => {
    setTickets(getTickets());
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Meus Ingressos</h1>
        
        {tickets.length > 0 ? (
          <div className="space-y-8">
            {tickets.map(ticket => (
              <TicketCard key={ticket.orderId} ticket={ticket} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <h2 className="text-xl font-semibold mb-2">Você ainda não tem ingressos.</h2>
            <p className="text-muted-foreground mb-6">Que tal encontrar o seu próximo evento?</p>
            <Button asChild>
              <Link to="/">Ver eventos</Link>
            </Button>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default MyTicketsPage;
