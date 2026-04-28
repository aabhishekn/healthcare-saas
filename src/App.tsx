import { useEffect } from 'react';
import { Activity } from 'lucide-react';
import { AppShell } from './components/AppShell';
import { LoginPage } from './pages/LoginPage';
import { subscribeToFirebaseAuth } from './services/firebase';
import { registerServiceWorker } from './services/notifications';
import { useAppStore } from './store/AppStore';

export function App() {
  const { authReady, user, dispatch } = useAppStore();

  useEffect(() => {
    void registerServiceWorker();
  }, []);

  useEffect(() => {
    return subscribeToFirebaseAuth((firebaseUser) => {
      if (firebaseUser) {
        dispatch({
          type: 'login',
          payload: {
            email: firebaseUser.email ?? 'care-team@clinicaops.com',
            name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Care Team',
            provider: 'firebase',
          },
        });
        return;
      }

      dispatch({ type: 'authReady', payload: true });
    });
  }, [dispatch]);

  if (!authReady) {
    return (
      <main className="loading-screen">
        <div className="brand-mark">
          <Activity size={28} />
        </div>
        <span>Loading secure workspace...</span>
      </main>
    );
  }

  return user ? <AppShell /> : <LoginPage />;
}
