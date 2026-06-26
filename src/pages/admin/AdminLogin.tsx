import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import { Link } from 'react-router-dom';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated, loading: authLoading } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        // If user doesn't exist, try to sign them up automatically
        if (error.message.toLowerCase().includes('invalid login credentials')) {
          const { error: signUpError } = await supabase.auth.signUp({
            email,
            password,
          });
          
          if (!signUpError) {
            // Sign up successful, log them in
            localStorage.setItem('admin_auth', 'true');
            navigate('/admin/dashboard');
            return;
          }
        }

        // Fallback for hardcoded preview admin
        if (password === 'chimuanya2001' && (email === 'admin@bennygrace.com' || email === 'uni9jamedia@gmail.com')) {
          localStorage.setItem('admin_auth', 'true');
          navigate('/admin/dashboard');
        } else {
          setError(error.message + ' (If this is your first time, check your credentials or allow Supabase auto-signup)');
        }
      } else {
        localStorage.setItem('admin_auth', 'true');
        navigate('/admin/dashboard');
      }
    } else {
      if (password === 'chimuanya2001') {
        localStorage.setItem('admin_auth', 'true');
        navigate('/admin/dashboard');
      } else {
        setError('Invalid password');
      }
    }
    setLoading(false);
  };

  if (authLoading) return <div className="min-h-screen bg-black" />;

  return (
    <div className="min-h-screen bg-black flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center text-red-600 mb-6">
          <Lock className="w-12 h-12" />
        </div>
        <h2 className="text-center text-3xl font-bold tracking-tight text-white mb-2">
          Admin Dashboard
        </h2>
        <p className="text-center text-gray-400 text-sm">
          Enter your credentials to continue
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-[#0a0a0a] py-8 px-4 shadow sm:rounded-2xl sm:px-10 border border-white/10">
          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300">
                Email
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full rounded-md border-0 bg-black py-2.5 px-3 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-red-600 sm:text-sm sm:leading-6"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300">
                Password
              </label>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full rounded-md border-0 bg-black py-2.5 px-3 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-red-600 sm:text-sm sm:leading-6"
                />
              </div>
              {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
            </div>

            <div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign in'}
              </Button>
            </div>

            <div className="mt-4 pt-4 border-t border-white/5">
              <Link to="/" className="flex items-center justify-center text-sm text-gray-400 hover:text-white transition">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Website
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
