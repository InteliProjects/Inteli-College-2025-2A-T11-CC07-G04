import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Loader2 } from 'lucide-react';

const PaymentProcessingPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state;

  useEffect(() => {
    const timer = setTimeout(() => {
      // Navega para a página de sucesso, repassando o estado com os dados da compra
      navigate('/compra-realizada', { state, replace: true });
    }, 5000); // 5 segundos de loading

    return () => clearTimeout(timer);
  }, [navigate, state]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow flex flex-col items-center justify-center text-center p-4">
        <Loader2 className="h-16 w-16 animate-spin text-primary mb-6" />
        <h1 className="text-3xl font-bold mb-2">Processando seu pagamento...</h1>
        <p className="text-muted-foreground">Por favor, aguarde. Não feche ou atualize esta página.</p>
      </main>
      <Footer />
    </div>
  );
};

export default PaymentProcessingPage;
