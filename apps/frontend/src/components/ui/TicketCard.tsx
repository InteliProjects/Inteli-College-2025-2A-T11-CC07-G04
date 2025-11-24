
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { PurchasedTicket } from '@/services/ticketService';
import { Download, Share2 } from 'lucide-react';

interface TicketCardProps {
  ticket: PurchasedTicket;
}

const TicketCard = ({ ticket }: TicketCardProps) => {
  const { event, selectedTickets, totalAmount, orderId, purchaseDate } = ticket;

  return (
    <Card className="bg-card shadow-lg rounded-lg overflow-hidden">
      <CardHeader className="bg-muted/20 p-6">
        <CardTitle className="text-2xl font-bold">{event.name}</CardTitle>
        <CardDescription className="text-muted-foreground">
          {new Date(event.date.date).toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          <div>
            <p className="font-semibold text-muted-foreground">Pedido</p>
            <p>{orderId}</p>
          </div>
          <div className="text-right">
            <p className="font-semibold text-muted-foreground">Data da Compra</p>
            <p>{new Date(purchaseDate).toLocaleDateString('pt-BR')}</p>
          </div>
        </div>
        <Separator />
        <ul className="space-y-2">
          {selectedTickets.map(t => (
            <li key={t.id} className="flex justify-between items-center">
              <span className="font-medium">{t.quantity} x {t.name}</span>
              <span className="text-muted-foreground">R$ {(t.price * t.quantity).toFixed(2).replace('.', ',')}</span>
            </li>
          ))}
        </ul>
        <Separator />
        <div className="flex justify-between items-center font-bold text-lg">
          <span>Total</span>
          <span>R$ {totalAmount.toFixed(2).replace('.', ',')}</span>
        </div>
      </CardContent>
      <CardFooter className="bg-muted/20 p-4 flex justify-end gap-2">
        <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-2" /> Baixar</Button>
        <Button variant="outline" size="sm"><Share2 className="w-4 h-4 mr-2" /> Compartilhar</Button>
      </CardFooter>
    </Card>
  );
};

export default TicketCard;
