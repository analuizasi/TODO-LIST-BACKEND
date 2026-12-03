import { Outlet } from 'react-router-dom';

export function AuthenticatedLayout() {
  return (
    <div>
      {/* Aqui você pode colocar o Header, Sidebar, etc., para usuários logados */}
      <header>Cabeçalho Protegido</header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}