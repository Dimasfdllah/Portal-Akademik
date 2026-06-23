import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { School, ArrowLeft, Mail, CheckCircle } from 'lucide-react';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1 = input email, 2 = success
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('siswa');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    setTimeout(() => {
      if (!email) {
        setError('Email wajib diisi');
        setLoading(false);
        return;
      }

      // Simulasi pengiriman email
      console.log(`Reset password dikirim ke: ${email} (${role})`);
      setStep(2);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-indigo-900 to-purple-900 flex items-center justify-center p-6">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-4 border border-white/20">
            <School className="w-9 h-9 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Lupa Password</h1>
          <p className="text-blue-200 mt-1">SMA Budi Murni 1 Medan</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8">
          {step === 1 ? (
            <>
              <p className="text-gray-600 text-center mb-8">
                Masukkan email yang terdaftar. Kami akan mengirimkan link reset password.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email yang Terdaftar
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-3.5 text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full border border-gray-300 rounded-2xl pl-11 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="nama@email.com"
                    />
                  </div>
                </div>

                {error && <p className="text-red-600 text-sm text-center">{error}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-4 rounded-2xl transition-all"
                >
                  {loading ? 'Mengirim Link...' : 'Kirim Link Reset Password'}
                </button>
              </form>
            </>
          ) : (
            /* Success Screen */
            <div className="text-center py-8">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Link Telah Dikirim!</h3>
              <p className="text-gray-600 mb-8">
                Kami telah mengirimkan link reset password ke<br />
                <span className="font-medium text-gray-800">{email}</span>
              </p>
              <p className="text-sm text-gray-500 mb-8">
                Silakan cek kotak masuk atau spam. Link akan kadaluarsa dalam 30 menit.
              </p>
              <button
                onClick={() => navigate('/')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-2xl"
              >
                Kembali ke Halaman Login
              </button>
            </div>
          )}
        </div>

        <p className="text-center text-white/60 text-sm mt-8">
          © 2026 SMA Budi Murni 1 Medan
        </p>
      </div>
    </div>
  );
}