
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Phone, Lock, UserPlus, ArrowRight, CheckCircle2, Circle, AlertCircle } from 'lucide-react';
import { VALID_PHONE_PREFIXES } from '../../constants';
import { User as UserType } from '../../types';

interface RegisterProps {
  onRegister: (user: UserType) => void;
  onSwitchToLogin: () => void;
}

export const Register: React.FC<RegisterProps> = ({ onRegister, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const generateAccountNumber = () => {
    return Math.floor(10000000 + Math.random() * 90000000).toString();
  };

  // Validation Logic
  const nameParts = formData.fullName.trim().split(/\s+/).filter(p => p.length > 1);
  const isNameValid = nameParts.length >= 4;
  
  const isPhoneValid = formData.phone.length === 9 && VALID_PHONE_PREFIXES.some(px => formData.phone.startsWith(px));
  
  const isPasswordValid = formData.password.length > 9;
  const isConfirmValid = formData.confirmPassword === formData.password && formData.confirmPassword !== '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isNameValid) return setError('يرجى إدخال الاسم الرباعي كاملاً');
    if (!isPhoneValid) return setError('رقم الهاتف غير صحيح (يجب أن يبدأ بـ 77، 78، أو 73 ويتكون من 9 أرقام)');
    if (!isPasswordValid) return setError('كلمة المرور يجب أن تكون أكثر من 9 أرقام');
    if (!isConfirmValid) return setError('كلمات المرور غير متطابقة');

    onRegister({
      id: Math.random().toString(36).substr(2, 9),
      fullName: formData.fullName,
      phone: formData.phone,
      accountNumber: generateAccountNumber(),
      balance: 0
    });
  };

  const ValidationItem = ({ label, isValid }: { label: string, isValid: boolean }) => (
    <div className={`flex items-center gap-2 text-xs font-bold transition-colors ${isValid ? 'text-emerald-600' : 'text-slate-400'}`}>
      {isValid ? <CheckCircle2 size={14} /> : <Circle size={14} className="opacity-40" />}
      <span>{label}</span>
    </div>
  );

  return (
    <div className="flex-1 flex flex-col px-8 py-12 bg-white overflow-y-auto">
      <button 
        onClick={onSwitchToLogin}
        className="mb-8 p-2 rounded-full hover:bg-slate-100 self-start transition-colors"
      >
        <ArrowRight size={24} className="text-slate-600" />
      </button>

      <div className="mb-8">
        <h2 className="text-3xl font-black text-slate-800 mb-2">إنشاء حساب</h2>
        <p className="text-slate-500">انضم إلى عائلة رعد نت اليوم</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Full Name Field */}
        <div className="relative">
          <label className="block text-sm font-bold text-slate-700 mb-2 mr-1">الاسم الكامل (الرباعي)</label>
          <div className="relative group">
            <User size={20} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
            <input
              type="text"
              required
              className="w-full pr-10 pl-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
              placeholder="مثال: محمد أحمد صالح القحطاني"
              value={formData.fullName}
              onFocus={() => setFocusedField('fullName')}
              onChange={e => {
                setFormData({...formData, fullName: e.target.value});
                setError('');
              }}
            />
          </div>
          <AnimatePresence>
            {focusedField === 'fullName' && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                className="mt-2 space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-100 shadow-sm"
              >
                <ValidationItem label="يجب إدخال 4 مقاطع للاسم على الأقل" isValid={isNameValid} />
                <p className="text-[10px] text-slate-400 mr-5">عدد المقاطع الحالية: {nameParts.length}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Phone Field */}
        <div className="relative">
          <label className="block text-sm font-bold text-slate-700 mb-2 mr-1">رقم الهاتف</label>
          <div className="relative group">
            <Phone size={20} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
            <input
              type="tel"
              required
              className="w-full pr-10 pl-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-mono tracking-widest text-lg"
              placeholder="77XXXXXXX"
              value={formData.phone}
              onFocus={() => setFocusedField('phone')}
              onChange={e => {
                setFormData({...formData, phone: e.target.value.replace(/\D/g, '').slice(0, 9)});
                setError('');
              }}
            />
          </div>
          <AnimatePresence>
            {focusedField === 'phone' && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                className="mt-2 space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-100 shadow-sm"
              >
                <ValidationItem label="يبدأ بـ 77، 78، أو 73" isValid={VALID_PHONE_PREFIXES.some(px => formData.phone.startsWith(px))} />
                <ValidationItem label="يتكون من 9 أرقام" isValid={formData.phone.length === 9} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Password Field */}
        <div className="relative">
          <label className="block text-sm font-bold text-slate-700 mb-2 mr-1">كلمة المرور</label>
          <div className="relative group">
            <Lock size={20} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
            <input
              type="password"
              required
              className="w-full pr-10 pl-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
              placeholder="••••••••••••"
              value={formData.password}
              onFocus={() => setFocusedField('password')}
              onChange={e => {
                setFormData({...formData, password: e.target.value});
                setError('');
              }}
            />
          </div>
          <AnimatePresence>
            {focusedField === 'password' && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                className="mt-2 space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-100 shadow-sm"
              >
                <ValidationItem label="يجب أن تكون أكثر من 9 أرقام" isValid={isPasswordValid} />
                <p className="text-[10px] text-slate-400 mr-5">الطول الحالي: {formData.password.length}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Confirm Password Field */}
        <div className="relative">
          <label className="block text-sm font-bold text-slate-700 mb-2 mr-1">تأكيد كلمة المرور</label>
          <div className="relative group">
            <Lock size={20} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
            <input
              type="password"
              required
              className="w-full pr-10 pl-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
              placeholder="أعد كتابة كلمة المرور"
              value={formData.confirmPassword}
              onFocus={() => setFocusedField('confirmPassword')}
              onChange={e => {
                setFormData({...formData, confirmPassword: e.target.value});
                setError('');
              }}
            />
          </div>
          <AnimatePresence>
            {focusedField === 'confirmPassword' && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                className="mt-2 bg-slate-50 p-3 rounded-xl border border-slate-100 shadow-sm"
              >
                <ValidationItem label="يجب أن تطابق كلمة المرور" isValid={isConfirmValid} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex items-center gap-2 text-red-500 text-sm font-bold bg-red-50 p-4 rounded-2xl border border-red-100"
          >
            <AlertCircle size={20} />
            {error}
          </motion.div>
        )}

        <button
          type="submit"
          disabled={!isNameValid || !isPhoneValid || !isPasswordValid || !isConfirmValid}
          className="w-full bg-blue-600 disabled:bg-slate-300 hover:bg-blue-700 text-white font-black py-5 rounded-2xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 mt-4 text-lg"
        >
          <UserPlus size={24} />
          إنشاء الحساب الجديد
        </button>
      </form>

      <div className="mt-8 text-center">
        <p className="text-slate-400 text-sm">بالنقر على إنشاء الحساب، أنت توافق على</p>
        <button className="text-blue-600 font-bold text-sm hover:underline">شروط الخدمة وسياسة الخصوصية</button>
      </div>
    </div>
  );
};
