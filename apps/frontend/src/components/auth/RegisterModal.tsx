import { useState } from 'react';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { useModal } from '../../contexts/ModalContext';
import { register as registerService } from '../../services/authService';
import { useNotification } from '../../contexts/NotificationContext';

export function RegisterModal() {
  const { isRegisterModalOpen, setRegisterModalOpen, setLoginModalOpen } = useModal();
  const { showNotification } = useNotification();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [birthday, setBirthday] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await registerService({ name, email, password, birthday });
      setRegisterModalOpen(false);
      setLoginModalOpen(true);
      showNotification('Cadastro realizado com sucesso! Faça o login.', 'success');
    } catch (error) {
      console.error("Falha no cadastro:", error);
      showNotification('Erro ao realizar o cadastro. Verifique os dados.', 'error');
    }
  };

  return (
    <Dialog open={isRegisterModalOpen} onOpenChange={setRegisterModalOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Cadastro</DialogTitle>
          <DialogDescription>
            Crie sua conta para começar a comprar.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleRegister}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name">Nome</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email-reg">Email</Label>
              <Input id="email-reg" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="password-reg">Senha</Label>
              <Input id="password-reg" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="birthday">Nascimento</Label>
              <Input id="birthday" type="date" value={birthday} onChange={(e) => setBirthday(e.target.value)} className="col-span-3" required />
            </div>
          </div>
          <Button type="submit" className="w-full">Cadastrar</Button>
        </form>
        <div className="mt-4 text-center text-sm">
          Já tem uma conta?{' '}
          <Button
            variant="link"
            onClick={() => {
              setRegisterModalOpen(false);
              setLoginModalOpen(true);
            }}
          >
            Faça login
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
