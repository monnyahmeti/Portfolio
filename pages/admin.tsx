import React, { useState, useEffect } from 'react';
import { GetServerSideProps } from 'next';
import cookie from 'cookie';
import { fetchBookings, updateBookingStatus, deleteBooking } from '../utils/api';
import { Booking } from '../types';
import { Loader2, Trash2, Check, X, Shield, LogOut, RefreshCcw } from 'lucide-react';

interface AdminPageProps {
  authenticated: boolean;
}

const AdminPage: React.FC<AdminPageProps> = ({ authenticated }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(authenticated);
  const [debug, setDebug] = useState<string[]>([]);

  useEffect(() => {
    console.log('[ADMIN] Initial Auth:', authenticated);
    setDebug(prev => [...prev, `Initial Auth: ${authenticated}`]);
  }, [authenticated]);

  if (!isAuthenticated) {
    return <LoginForm onLogin={() => {
      console.log('[ADMIN] Logged in successfully');
      setDebug(prev => [...prev, 'Logged in successfully']);
      setIsAuthenticated(true);
    }} debug={debug} />;
  }

  return <Dashboard onLogout={() => {
    console.log('[ADMIN] Logging out');
    setDebug(prev => [...prev, 'Logging out']);
    setIsAuthenticated(false);
  }} debug={debug} />;
};

// --- Server-side auth check ---
export const getServerSideProps: GetServerSideProps = async (context) => {
  const cookies = context.req.headers.cookie;
  console.log('[SSR] Cookies:', cookies);
  const parsed = cookies ? cookie.parse(cookies) : {};
  const authenticated = parsed.admin_auth === 'true';
  console.log('[SSR] Authenticated:', authenticated);

  return {
    props: { authenticated },
  };
};

export default AdminPage;

// --- LoginForm ---
const LoginForm: React.FC<{ onLogin: () => void; debug: string[] }> = ({ onLogin, debug }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    console.log('[LOGIN FORM] Submitting login:', { email, password });
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
        credentials: 'include', // must have
      });

      console.log('[LOGIN FORM] Response:', res.status, await res.text());

      if (res.ok) {
        onLogin();
      } else {
        setError('Invalid credentials');
      }
    } catch (err) {
      console.error('[LOGIN FORM] Error:', err);
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md bg-slate-900 border border-white/10 rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-purple-500">
            <Shield size={32} />
          </div>
          <h1 className="text-2xl font-bold text-white">Admin Access</h1>
          <p className="text-slate-400">Please authenticate to continue</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-500/10 text-red-400 p-3 rounded-lg text-sm text-center">
              {error}
            </div>
          )}
          <div>
            <label className="text-sm text-slate-400 block mb-2">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>
          <div>
            <label className="text-sm text-slate-400 block mb-2">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>
          <button type="submit" disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 rounded-xl transition-colors disabled:opacity-50">
            {loading ? 'Verifying...' : 'Login Dashboard'}
          </button>
        </form>

        {/* Debug console */}
        <div className="mt-4 text-xs text-slate-400">
          Debug: {debug.map((d, i) => <div key={i}>{d}</div>)}
        </div>
      </div>
    </div>
  );
};

// --- Dashboard ---
const Dashboard: React.FC<{ onLogout: () => void; debug: string[] }> = ({ onLogout, debug }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log('[DASHBOARD] Loading data...');
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchBookings();
      console.log('[DASHBOARD] Fetched bookings:', data);
      setBookings(data);
    } catch (err) {
      console.error('[DASHBOARD] Failed fetching bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    console.log('[DASHBOARD] Logging out...');
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    onLogout();
  };

  const handleStatusUpdate = async (id: string, newStatus: string) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: newStatus as any } : b));
    await updateBookingStatus(id, newStatus);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure?')) return;
    setBookings(prev => prev.filter(b => b.id !== id));
    await deleteBooking(id);
  };

  const filteredBookings = filter === 'all' ? bookings : bookings.filter(b => b.status === filter);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <nav className="border-b border-white/10 bg-slate-900/50 backdrop-blur sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Admin<span className="text-purple-400">Dashboard</span></h1>
          <button onClick={handleLogout} className="flex items-center gap-2 text-slate-400 hover:text-white text-sm">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-12">
        <h2 className="text-2xl mb-4">Bookings Table</h2>
        <pre className="bg-slate-800 p-4 rounded text-xs overflow-x-auto">
          Debug: {debug.map((d, i) => <div key={i}>{d}</div>)}
        </pre>
        {/* Keep your table JSX here */}
      </main>
    </div>
  );
};
