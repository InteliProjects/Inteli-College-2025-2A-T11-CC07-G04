import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

// Usando um placeholder para o QR Code. Em um projeto real, isso seria gerado dinamicamente.
import QrCodePlaceholder from '@/assets/Imagens_Exemplo/qr-code-placeholder.svg';

const PixPaymentPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { totalAmount: number } | null;

  useEffect(() => {
    const timer = setTimeout(() => {
      // Navega para a página de sucesso, repassando o estado completo
      navigate('/compra-realizada', { state: location.state, replace: true });
    }, 10000); // 10 segundos de "espera" pelo pagamento

    return () => clearTimeout(timer);
  }, [navigate, location.state]);

  return (
    <div className="flex flex-col min-h-screen bg-muted/40">
      <Navbar />
      <main className="flex-grow flex flex-col items-center justify-center p-4">
        <Card className="w-full max-w-4xl">
          <CardHeader>
            <CardTitle className="text-center text-2xl">Pague com PIX</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="flex flex-col items-center justify-center p-4 border rounded-lg bg-white">
              <img src={QrCodePlaceholder} alt="QR Code para pagamento PIX" className="w-64 h-64" />
              <p className="mt-4 text-sm text-muted-foreground">Abra o app do seu banco e escaneie o código.</p>
            </div>
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Resumo do Pagamento</h2>
              <div className="flex justify-between">
                <span>Valor total:</span>
                <span className="font-bold text-xl">R$ {state?.totalAmount.toFixed(2).replace('.', ',') || '0,00'}</span>
              </div>
              <Separator />
              <div className="space-y-1 text-sm">
                <p><span className="font-semibold">Recebedor:</span> PulseStage Eventos LTDA</p>
                <p><span className="font-semibold">CNPJ:</span> 99.999.999/0001-99</p>
                <p><span className="font-semibold">Chave PIX:</span> compra@pulsestage.com.br</p>
              </div>
              <Separator />
              <p className="text-xs text-muted-foreground">
                Após o pagamento, você será redirecionado automaticamente. O QR Code é válido por 10 minutos.
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
};

export default PixPaymentPage;
