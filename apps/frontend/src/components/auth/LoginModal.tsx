import { useState } from 'react';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { useAuth } from '../../contexts/AuthContext';
import { useModal } from '../../contexts/ModalContext';
import { login as loginService } from '../../services/authService';
import { useNotification } from '../../contexts/NotificationContext';

export function LoginModal() {
  const { login } = useAuth();
  const { isLoginModalOpen, setLoginModalOpen, setRegisterModalOpen } = useModal();
  const { showNotification } = useNotification();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = await loginService(email, password);
      login(data.token, email);
      setLoginModalOpen(false);
      showNotification('Login realizado com sucesso!', 'success');
    } catch (error) {
      console.error("Falha no login:", error);
      showNotification('Email ou senha incorretos.', 'error');
    }
  };

  return (
    <Dialog open={isLoginModalOpen} onOpenChange={setLoginModalOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Login</DialogTitle>
          <DialogDescription>
            Acesse sua conta para comprar ingressos e ver seus pedidos.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleLogin}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email-pw" className="text-right">
                Email
              </Label>
              <Input
                id="email-pw"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="col-span-3"
                placeholder="seu@email.com"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="password" className="text-right">
                Senha
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="col-span-3"
                required
              />
            </div>
          </div>
          <Button type="submit" className="w-full">Entrar</Button>
        </form>
        <div className="mt-4 text-center text-sm">
          Não tem uma conta?{' '} 
          <Button
            variant="link"
            onClick={() => {
              setLoginModalOpen(false);
              setRegisterModalOpen(true);
            }}
          >
            Cadastre-se
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
