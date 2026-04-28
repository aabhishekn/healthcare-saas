import { FormEvent, useState } from 'react';
import { Activity, Lock, Mail, ShieldCheck } from 'lucide-react';
import { firebaseEnabled, loginWithFirebase } from '../services/firebase';
import { useAppStore } from '../store/AppStore';

export function LoginPage() {
  const { dispatch } = useAppStore();
  const [email, setEmail] = useState('demo@clinicaops.com');
  const [password, setPassword] = useState('Demo@12345');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError('');

    if (!email.includes('@') || password.length < 6) {
      setError('Enter a valid email and a password with at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      const credential = await loginWithFirebase(email, password);
      const firebaseUser = credential?.user;
      dispatch({
        type: 'login',
        payload: {
          email,
          name: firebaseUser?.displayName || email.split('@')[0],
          provider: firebaseUser ? 'firebase' : 'demo',
        },
      });
    } catch (authError) {
      setError(authError instanceof Error ? authError.message : 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  }

  function handleDemoAccess() {
    setError('');
    dispatch({
      type: 'login',
      payload: {
        email: 'demo@clinicaops.com',
        name: 'Demo Care Team',
        provider: 'demo',
      },
    });
  }

  return (
    <main className="login-page">
      <section className="login-visual">
        <div className="login-brand">
          <div className="brand-mark">
            <Activity size={28} />
          </div>
          <span>ClinicaOps</span>
        </div>
        <div className="login-copy">
          <h1>Healthcare operations for high-touch patient programs</h1>
          <p>
            Coordinate care teams, watch patient risk, and move from alerts to action in one
            focused workspace.
          </p>
        </div>
        <div className="login-stats">
          <div>
            <strong>1,284</strong>
            <span>Active patients</span>
          </div>
          <div>
            <strong>99.9%</strong>
            <span>Platform uptime</span>
          </div>
          <div>
            <strong>14m</strong>
            <span>Avg response</span>
          </div>
        </div>
      </section>

      <section className="login-panel" aria-label="Sign in form">
        <div className="panel-heading">
          <ShieldCheck size={24} />
          <div>
            <h2>Sign in</h2>
            <p>{firebaseEnabled ? 'Firebase Authentication enabled' : 'Demo fallback enabled'}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <label>
            Email
            <span className="input-row">
              <Mail size={18} />
              <input
                autoComplete="email"
                onChange={(event) => setEmail(event.target.value)}
                type="email"
                value={email}
              />
            </span>
          </label>
          <label>
            Password
            <span className="input-row">
              <Lock size={18} />
              <input
                autoComplete="current-password"
                onChange={(event) => setPassword(event.target.value)}
                type="password"
                value={password}
              />
            </span>
          </label>
          {error && <div className="form-error">{error}</div>}
          <button className="primary-button" disabled={loading} type="submit">
            {loading ? 'Signing in...' : 'Continue'}
          </button>
          <button className="secondary-button full-width" onClick={handleDemoAccess} type="button">
            Open demo workspace
          </button>
        </form>
      </section>
    </main>
  );
}
