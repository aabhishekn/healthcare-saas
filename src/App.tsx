import { useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { LoginPage } from './pages/LoginPage';
import { registerServiceWorker } from './services/notifications';
import { useAppStore } from './store/AppStore';

export function App() {
  const { user } = useAppStore();

  useEffect(() => {
    void registerServiceWorker();
  }, []);

  return user ? <AppShell /> : <LoginPage />;
}
