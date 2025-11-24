import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { Event, TicketType } from '@/components/modals/TicketSelectionModal';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';

// Interface para os ingressos selecionados com quantidade
interface SelectedTicket extends TicketType {
  quantity: number;
}

// Interface para o estado recebido via navegação
interface LocationState {
  event: Event;
  selectedTickets: SelectedTicket[];
  totalAmount: number;
}

const CheckoutPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as LocationState | null;

  const [paymentMethod, setPaymentMethod] = useState('pix');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: ''
  });

  const handleCardDetailsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCardDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleFinalizePayment = () => {
    if (paymentMethod === 'card') {
      navigate('/pagamento-processando', { state });
    } else if (paymentMethod === 'pix') {
      navigate('/pagamento-pix', { state });
    }
  };

  // Se não houver estado, o usuário navegou para cá diretamente
  if (!state) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-8 flex flex-col items-center justify-center text-center">
          <h1 className="text-2xl font-bold mb-4">Nenhum ingresso selecionado</h1>
          <p className="text-muted-foreground mb-6">Parece que você ainda não escolheu seus ingressos.</p>
          <Button asChild>
            <Link to="/">Ver eventos</Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  const { event, selectedTickets, totalAmount } = state;

  const isCardFormInvalid = paymentMethod === 'card' && 
    (cardDetails.number.length < 16 || 
     cardDetails.name.trim() === '' || 
     !/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardDetails.expiry) ||
     cardDetails.cvv.length < 3);


  const isButtonDisabled = !acceptedTerms || (paymentMethod === 'card' && isCardFormInvalid);

  return (
    <div className="flex flex-col min-h-screen bg-muted/40">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Finalizar Compra</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Coluna de Resumo */}
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Resumo do Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h2 className="text-xl font-semibold">{event.name}</h2>
                  <p className="text-muted-foreground">{new Date(event.date).toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
                <Separator />
                <ul className="space-y-2">
                  {selectedTickets.map(ticket => (
                    <li key={ticket.id} className="flex justify-between items-center">
                      <span>{ticket.quantity} x {ticket.name}</span>
                      <span className="font-medium">R$ {(ticket.price * ticket.quantity).toFixed(2).replace('.', ',')}</span>
                    </li>
                  ))}
                </ul>
                <Separator />
                <div className="flex justify-between items-center font-bold text-lg">
                  <span>Total</span>
                  <span>R$ {totalAmount.toFixed(2).replace('.', ',')}</span>
                </div>
              </CardContent>
              <CardFooter>
                <p className="text-xs text-muted-foreground">Esta é uma página protegida. Se você está vendo isso, você está logado.</p>
              </CardFooter>
            </Card>
          </div>

          {/* Coluna de Pagamento */}
          <div className="md:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Pagamento</CardTitle>
              </CardHeader>
              <CardContent className='space-y-6'>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="pix" id="pix" />
                    <Label htmlFor="pix">PIX</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="card" id="card" />
                    <Label htmlFor="card">Cartão de Crédito</Label>
                  </div>
                </RadioGroup>

                {paymentMethod === 'card' && (
                  <div className="space-y-4 pt-4 border-t">
                    <div className="space-y-2">
                      <Label htmlFor="cardNumber">Número do Cartão</Label>
                      <Input id="cardNumber" name="number" placeholder="0000 0000 0000 0000" value={cardDetails.number} onChange={handleCardDetailsChange} maxLength={16} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cardName">Nome no Cartão</Label>
                      <Input id="cardName" name="name" placeholder="Nome Completo" value={cardDetails.name} onChange={handleCardDetailsChange} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="cardExpiry">Validade</Label>
                        <Input id="cardExpiry" name="expiry" placeholder="MM/AA" value={cardDetails.expiry} onChange={handleCardDetailsChange} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cardCvv">CVV</Label>
                        <Input id="cardCvv" name="cvv" placeholder="123" value={cardDetails.cvv} onChange={handleCardDetailsChange} maxLength={4} />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center space-x-2 pt-4 border-t">
                  <Checkbox id="terms" checked={acceptedTerms} onCheckedChange={(checked) => setAcceptedTerms(checked as boolean)} />
                  <label
                    htmlFor="terms"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Li e aceito os termos de serviço
                  </label>
                </div>

              </CardContent>
              <CardFooter>
                <Button className='w-full' disabled={isButtonDisabled} onClick={handleFinalizePayment}>Finalizar Pagamento</Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CheckoutPage;
