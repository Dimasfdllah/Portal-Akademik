import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card } from '../components/ui/card';
import { AlertCircle, User, Lock, School } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!username || !password) {
      setError('Username dan password wajib diisi');
      setLoading(false);
      return;
    }

    // Deteksi role berdasarkan kata pertama username
    const firstWord = username.trim().toLowerCase().split(' ')[0];
    let role = null;

    if (firstWord === 'admin') {
      role = 'admin';
    } else if (firstWord === 'siswa') {
      role = 'siswa';
    } else {
      setError('Username harus diawali dengan kata "admin" atau "siswa"');
      setLoading(false);
      return;
    }

    // Simulasi proses login
    setTimeout(() => {
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userRole', role);
      localStorage.setItem('username', username);

      // Redirect sesuai role
      if (role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        // Redirect ke halaman siswa
        window.location.href = 'http://localhost:5174';
      }

      setLoading(false);
    }, 700);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 shadow-xl">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-4">
            <School className="w-9 h-9 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Portal Akademik</h1>
          <p className="text-gray-600 mt-1">SMA Budi Murni 1 Medan</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1.5 block">
              Username
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="admin_dimas atau siswa_ahmad"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="pl-10"
                required
              />
            </div>
            <p className="text-xs text-gray-500 mt-1.5">
              Contoh: <span className="font-mono">admin_budi</span> atau <span className="font-mono">siswa_ahmad</span>
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-1.5 block">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <Input
                type="password"
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10"
                required
              />
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-100">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <Button 
            type="submit" 
            className="w-full h-12 text-base font-medium"
            disabled={loading}
          >
            {loading ? 'Memproses...' : 'Masuk ke Portal'}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            Password dapat diisi bebas (mode demo)
          </p>
        </div>
      </Card>
    </div>
  );
}