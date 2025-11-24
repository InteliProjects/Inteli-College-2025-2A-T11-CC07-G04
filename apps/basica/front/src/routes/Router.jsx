import { BrowserRouter, Route, Routes, Outlet } from 'react-router-dom';
import Evento from '../pages/evento/evento.jsx';
import Login from '../pages/login/login.jsx';
import Navbar from '../components/navbar/navbar.jsx';
import User from '../pages/user/user.jsx';
import Login from '../pages/login/login.jsx';

/**
 * Componente de layout que envolve as páginas que precisam da Navbar.
 * 
 * Este componente renderiza a estrutura básica da aplicação com a barra
 * de navegação e o conteúdo principal usando React Router Outlet.
 * 
 * @component
 * @returns {JSX.Element} Layout com Navbar e área de conteúdo principal
 * 
 * @example
 * // Usado automaticamente pelo React Router para rotas aninhadas
 * <Route element={<Layout />}>
 *   <Route path="/evento" element={<Evento />} />
 * </Route>
 */
const Layout = () => {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

/**
 * Componente principal de roteamento da aplicação.
 * 
 * Define todas as rotas da aplicação usando React Router, incluindo:
 * - Rota de login (sem navbar)
 * - Rotas protegidas com layout (com navbar)
 * - Roteamento dinâmico para páginas de usuário
 * 
 * @component
 * @returns {JSX.Element} Configuração completa de rotas da aplicação
 * 
 * @example
 * return (
 *   <Router />
 * )
 * 
 * @see {@link Layout} - Layout utilizado para rotas com navbar
 * @see {@link Login} - Página de autenticação
 * @see {@link Evento} - Página de cadastro de eventos
 * @see {@link User} - Página de gerenciamento de usuários
 */
const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rota de login sem navbar */}
        <Route path="/" element={<Login />} />
        
        {/* Rotas com Navbar usando Layout */}
        <Route element={<Layout />}>
          <Route path="/evento" element={<Evento />} />
          <Route path="/user/:id" element={<Evento />} />
          <Route path="/user" element={<User/>} />
          <Route path="/login" element={<Login />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
