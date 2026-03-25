import { Outlet } from 'react-router';
import { Header } from './components/Header';
import { AuthProvider } from './contexts/AuthContext';

export default function Root() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
        <Header />
        <Outlet />
      </div>
    </AuthProvider>
  );
}