
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Lock, Eye, EyeOff, AlertCircle, LogIn } from 'lucide-react';
import { VALID_PHONE_PREFIXES } from '../../constants';
import { User } from '../../types';

interface LoginProps {
  onLogin: (user: User) => void;
  onSwitchToRegister: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin, onSwitchToRegister }) => {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const validatePhone = (p: string) => {
    const isValidPrefix = VALID_PHONE_PREFIXES.some(prefix => p.startsWith(prefix));
    const isNineDigits = p.length === 9 && /^\d+$/.test(p);
    return isValidPrefix && isNineDigits;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validatePhone(phone)) {
      setError('يرجى إدخال رقم هاتف صحيح (9 أرقام يبدأ بـ 77، 78، أو 73)');
      return;
    }
    if (password.length < 8) {
      setError('كلمة المرور يجب أن تكون 8 أحرف على الأقل');
      return;
    }

    // Mock Login Logic
    onLogin({
      id: '1',
      fullName: 'مستخدم تجريبي',
      phone: phone,
      accountNumber: '82746351',
      balance: 15000
    });
  };

  const isPhoneFocused = phone.length > 0;

  return (
    <div className="flex-1 flex flex-col px-8 pt-20 pb-10 bg-white">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <h2 className="text-3xl font-black text-slate-800 mb-2">مرحباً بك مجدداً</h2>
        <p className="text-slate-500 font-medium">سجل دخولك للوصول إلى محفظة رعد نت</p>
      </motion.div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="relative">
          <label className="block text-sm font-bold text-slate-700 mb-2 mr-1">رقم الهاتف</label>
          <div className="relative group">
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
              <Phone size={20} />
            </div>
            <input
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value.replace(/\D/g, '').slice(0, 9));
                setError('');
              }}
              className="block w-full pr-10 pl-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-mono tracking-widest text-lg"
              placeholder="77XXXXXXX"
            />
          </div>
          
          <AnimatePresence>
            {isPhoneFocused && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-2 text-xs text-slate-500 bg-slate-50 p-3 rounded-lg border border-slate-100 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-1">
                  <AlertCircle size={14} className="text-blue-500" />
                  <span className="font-bold">شروط الرقم:</span>
                </div>
                <ul className="list-disc list-inside mr-2 space-y-1">
                  <li className={phone.length === 9 ? 'text-green-600 font-bold' : ''}>يتكون من 9 أرقام</li>
                  <li className={VALID_PHONE_PREFIXES.some(px => phone.startsWith(px)) ? 'text-green-600 font-bold' : ''}>يبدأ بـ 77، 78، أو 73</li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative">
          <label className="block text-sm font-bold text-slate-700 mb-2 mr-1">كلمة المرور</label>
          <div className="relative group">
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
              <Lock size={20} />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              className="block w-full pr-10 pl-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-lg"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          <p className="mt-1 mr-1 text-xs text-slate-400">8 أحرف على الأقل</p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex items-center gap-2 text-red-500 text-sm font-bold bg-red-50 p-3 rounded-xl border border-red-100"
          >
            <AlertCircle size={18} />
            {error}
          </motion.div>
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20 transform transition-all active:scale-[0.98] flex items-center justify-center gap-2 text-lg"
        >
          <LogIn size={20} />
          تسجيل الدخول
        </button>
      </form>

      <div className="mt-auto pt-8 text-center">
        <p className="text-slate-500">ليس لديك حساب؟</p>
        <button 
          onClick={onSwitchToRegister}
          className="text-blue-600 font-black mt-1 hover:underline text-lg"
        >
          إنشاء حساب جديد
        </button>
      </div>
    </div>
  );
};
