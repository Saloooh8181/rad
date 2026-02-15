
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Copy, CheckCircle, Zap, Clock, Database, X } from 'lucide-react';
import { MOCK_PACKAGES } from '../../constants';
import { InternetPackage } from '../../types';

interface PackagesViewProps {
  onPurchase: (p: InternetPackage) => boolean;
}

export const PackagesView: React.FC<PackagesViewProps> = ({ onPurchase }) => {
  const [purchasedCard, setPurchasedCard] = useState<string | null>(null);
  const [confirmingPackage, setConfirmingPackage] = useState<InternetPackage | null>(null);

  const handleBuy = (p: InternetPackage) => {
    setConfirmingPackage(p);
  };

  const confirmPurchase = () => {
    if (confirmingPackage && onPurchase(confirmingPackage)) {
      const mockCode = Math.random().toString(36).substr(2, 12).toUpperCase();
      setPurchasedCard(mockCode);
      setConfirmingPackage(null);
    }
  };

  const copyCode = () => {
    if (purchasedCard) {
      navigator.clipboard.writeText(purchasedCard);
      alert('تم نسخ الكرت');
    }
  };

  return (
    <div className="flex-1 overflow-y-auto px-6 pt-8 pb-24">
      <h2 className="text-2xl font-black text-slate-800 mb-6 flex items-center gap-2">
        <Package className="text-blue-600" />
        باقات رعد نت
      </h2>

      <div className="space-y-4">
        {MOCK_PACKAGES.map((p, idx) => (
          <motion.div 
            key={p.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-2 h-full bg-blue-600" />
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="font-black text-lg text-slate-800">{p.name}</h4>
                <div className="flex items-center gap-3 mt-2">
                  <span className="flex items-center gap-1 text-[10px] bg-blue-50 text-blue-600 px-2 py-1 rounded-full font-bold">
                    <Clock size={12} /> {p.duration}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] bg-emerald-50 text-emerald-600 px-2 py-1 rounded-full font-bold">
                    <Database size={12} /> {p.data}
                  </span>
                </div>
              </div>
              <div className="text-left">
                <span className="text-2xl font-black text-blue-600">{p.price}</span>
                <p className="text-[10px] text-slate-400 font-bold -mt-1 uppercase">ريال</p>
              </div>
            </div>
            <button 
              onClick={() => handleBuy(p)}
              className="w-full bg-slate-900 text-white font-black py-3 rounded-2xl hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 group"
            >
              <Zap size={18} className="group-hover:text-yellow-400" />
              اشترِ الآن
            </button>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {confirmingPackage && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center px-4"
          >
            <motion.div 
              initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              className="bg-white p-8 rounded-[32px] w-full max-w-sm text-center"
            >
              <h4 className="text-xl font-black text-slate-800 mb-2">تأكيد الشراء</h4>
              <p className="text-slate-500 mb-6 text-sm">هل أنت متأكد من شراء {confirmingPackage.name} مقابل {confirmingPackage.price} ريال؟</p>
              <div className="flex gap-3">
                <button onClick={confirmPurchase} className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-black">نعم، شراء</button>
                <button onClick={() => setConfirmingPackage(null)} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold">إلغاء</button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {purchasedCard && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center px-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 50 }} animate={{ scale: 1, y: 0 }}
              className="bg-white rounded-[40px] w-full max-w-sm overflow-hidden relative"
            >
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-center text-white">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={40} />
                </div>
                <h3 className="text-2xl font-black">تم الشراء بنجاح!</h3>
                <p className="text-blue-100 mt-2 text-sm opacity-80">إليك كرت الشبكة الخاص بك</p>
              </div>
              
              <div className="p-8">
                <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-6 text-center group">
                  <p className="text-[10px] text-slate-400 font-bold mb-2 uppercase tracking-widest">PIN CODE / كود الكرت</p>
                  <h2 className="text-3xl font-black tracking-[0.2em] font-mono text-slate-800 mb-4">{purchasedCard}</h2>
                  <button 
                    onClick={copyCode}
                    className="flex items-center gap-2 mx-auto text-blue-600 font-bold hover:bg-blue-50 px-4 py-2 rounded-xl transition-colors"
                  >
                    <Copy size={18} /> نسخة الكود
                  </button>
                </div>
                
                <button 
                  onClick={() => setPurchasedCard(null)}
                  className="w-full mt-6 bg-slate-800 text-white py-4 rounded-2xl font-black shadow-lg"
                >
                  إغلاق
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
