
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, User, Search, CheckCircle2 } from 'lucide-react';

interface TransferModalProps {
  balance: number;
  onClose: () => void;
  onConfirm: (amount: number, account: string, name: string) => void;
}

export const TransferModal: React.FC<TransferModalProps> = ({ balance, onClose, onConfirm }) => {
  const [account, setAccount] = useState('');
  const [amount, setAmount] = useState('');
  const [searching, setSearching] = useState(false);
  const [foundUser, setFoundUser] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);

  const handleLookup = () => {
    if (account.length < 8) return;
    setSearching(true);
    // Simulate lookup
    setTimeout(() => {
      setFoundUser('أحمد محمد عبدالله');
      setSearching(false);
    }, 1000);
  };

  const handleTransfer = () => {
    if (!foundUser) return;
    setConfirming(true);
  };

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
          <h3 className="text-2xl font-black text-slate-800">تحويل لعميل</h3>
          <p className="text-slate-500 text-sm">أرسل الأموال فوراً لأي حساب رعد نت</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 mr-1">رقم حساب المستلم</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={account}
                onChange={e => {
                  setAccount(e.target.value.replace(/\D/g, '').slice(0, 8));
                  setFoundUser(null);
                }}
                placeholder="أدخل 8 أرقام"
                className="flex-1 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none font-mono tracking-widest"
              />
              <button 
                onClick={handleLookup}
                disabled={account.length < 8 || searching}
                className="bg-blue-600 text-white px-6 rounded-xl disabled:bg-slate-300 font-bold"
              >
                {searching ? <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}><Search size={20} /></motion.div> : 'بحث'}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {foundUser && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                className="p-4 bg-blue-50 border border-blue-100 rounded-2xl flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-blue-600">
                  <User size={20} />
                </div>
                <div>
                  <p className="text-xs text-blue-400 font-bold">المستلم:</p>
                  <p className="font-black text-slate-800">{foundUser}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 mr-1">المبلغ المراد تحويله</label>
            <div className="relative">
              <input 
                type="number" 
                value={amount}
                onChange={e => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none pr-12 text-2xl font-black text-slate-800"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">ريال</span>
            </div>
            <p className="mt-1 mr-1 text-xs text-slate-400">الرصيد المتاح: {balance.toLocaleString()} ريال</p>
          </div>

          <button 
            disabled={!foundUser || !amount || Number(amount) > balance}
            onClick={handleTransfer}
            className="w-full bg-blue-600 disabled:bg-slate-300 text-white font-black py-4 rounded-2xl shadow-lg transform active:scale-95 transition-all text-lg flex items-center justify-center gap-2"
          >
            {Number(amount) > balance ? 'الرصيد غير كافٍ' : (
              <>
                <Send size={20} />
                تحويل الآن
              </>
            )}
          </button>
        </div>

        {/* Confirmation Overlay */}
        <AnimatePresence>
          {confirming && (
            <motion.div 
              initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 100 }}
              className="absolute inset-0 bg-white z-10 flex flex-col p-6 text-center"
            >
              <div className="flex-1 flex flex-col items-center justify-center">
                <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 size={48} />
                </div>
                <h4 className="text-xl font-black text-slate-800 mb-2">تأكيد عملية التحويل</h4>
                <p className="text-slate-500 mb-8">سيتم خصم <span className="text-blue-600 font-bold">{amount} ريال</span> من حسابك وتحويلها إلى <span className="font-bold">{foundUser}</span></p>
                
                <div className="w-full space-y-3">
                  <button 
                    onClick={() => onConfirm(Number(amount), account, foundUser!)}
                    className="w-full bg-blue-600 text-white font-black py-4 rounded-xl shadow-lg"
                  >
                    نعم، أكد التحويل
                  </button>
                  <button onClick={() => setConfirming(false)} className="w-full text-slate-400 font-bold py-2">تراجع</button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};
