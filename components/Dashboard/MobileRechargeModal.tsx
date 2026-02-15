
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, PhoneCall, Smartphone } from 'lucide-react';
import { VALID_PHONE_PREFIXES } from '../../constants';

interface MobileRechargeModalProps {
  balance: number;
  onClose: () => void;
  onConfirm: (amount: number, phone: string) => void;
}

export const MobileRechargeModal: React.FC<MobileRechargeModalProps> = ({ balance, onClose, onConfirm }) => {
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState('');

  const isValidPhone = phone.length === 9 && VALID_PHONE_PREFIXES.some(px => phone.startsWith(px));

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center px-4"
    >
      <motion.div 
        initial={{ y: 50, scale: 0.9 }} animate={{ y: 0, scale: 1 }} exit={{ y: 50, scale: 0.9 }}
        className="bg-white w-full max-w-md rounded-[32px] p-6 shadow-2xl relative"
      >
        <button onClick={onClose} className="absolute top-4 left-4 p-2 rounded-full hover:bg-slate-100">
          <X size={20} className="text-slate-400" />
        </button>

        <div className="mb-6">
          <h3 className="text-2xl font-black text-slate-800">تحويل رصيد اتصال</h3>
          <p className="text-slate-500 text-sm">اشحن رصيد أي هاتف في اليمن</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 mr-1">رقم الهاتف</label>
            <div className="relative">
              < Smartphone size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="tel" 
                value={phone}
                onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 9))}
                placeholder="77XXXXXXX"
                className="w-full pr-12 pl-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none font-mono tracking-widest text-lg"
              />
            </div>
            {phone.length > 0 && !isValidPhone && (
              <p className="mt-1 text-[10px] text-red-500 font-bold mr-1">رقم غير صحيح</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 mr-1">المبلغ (ريال)</label>
            <input 
              type="number" 
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none font-black text-xl"
            />
          </div>

          <button 
            disabled={!isValidPhone || !amount || Number(amount) > balance}
            onClick={() => onConfirm(Number(amount), phone)}
            className="w-full bg-emerald-600 disabled:bg-slate-300 text-white font-black py-4 rounded-2xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <PhoneCall size={20} />
            شحن الرصيد
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};
