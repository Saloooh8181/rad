
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Copy, CheckCircle, Info } from 'lucide-react';
import { KURAIMI_ACCOUNT, QUTAIBI_ACCOUNT, OWNER_NAME } from '../../constants';

interface RechargeModalProps {
  onClose: () => void;
  onConfirm: (amount: number, reference: string) => void;
}

export const RechargeModal: React.FC<RechargeModalProps> = ({ onClose, onConfirm }) => {
  const [method, setMethod] = useState<'kuraimi' | 'qutaibi' | 'unified' | null>(null);
  const [amount, setAmount] = useState('');
  const [ref, setRef] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopy = (txt: string) => {
    navigator.clipboard.writeText(txt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentAccount = method === 'kuraimi' ? KURAIMI_ACCOUNT : QUTAIBI_ACCOUNT;

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center px-4"
    >
      <motion.div 
        initial={{ y: 50, scale: 0.9 }} animate={{ y: 0, scale: 1 }} exit={{ y: 50, scale: 0.9 }}
        className="bg-white w-full max-w-md rounded-[32px] p-6 shadow-2xl relative overflow-hidden"
      >
        <button onClick={onClose} className="absolute top-4 left-4 p-2 rounded-full hover:bg-slate-100">
          <X size={20} className="text-slate-400" />
        </button>

        <div className="mb-6">
          <h3 className="text-2xl font-black text-slate-800">شحن الحساب</h3>
          <p className="text-slate-500 text-sm">اختر طريقة الشحن المفضلة لديك</p>
        </div>

        {!method ? (
          <div className="space-y-3">
            <MethodButton 
              title="بنك الكريمي" 
              subtitle="تحويل مباشر عبر تطبيق الكريمي" 
              icon={<div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center font-bold text-green-700">K</div>}
              onClick={() => setMethod('kuraimi')}
            />
            <MethodButton 
              title="بنك القطيبي" 
              subtitle="تحويل مباشر عبر تطبيق القطيبي" 
              icon={<div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center font-bold text-blue-700">Q</div>}
              onClick={() => setMethod('qutaibi')}
            />
            <MethodButton 
              title="الحوالات الموحدة" 
              subtitle="ارسل حوالة كاش لأي صراف" 
              icon={<div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center font-bold text-orange-700">M</div>}
              onClick={() => setMethod('unified')}
            />
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-3 mb-4">
                <Info size={18} className="text-blue-500" />
                <p className="text-sm font-bold text-slate-700">بيانات التحويل</p>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-500">اسم المستلم:</span>
                  <span className="text-sm font-black text-slate-800">{OWNER_NAME}</span>
                </div>
                {method !== 'unified' && (
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-500">رقم الحساب:</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-black text-blue-600 font-mono tracking-wider">{currentAccount}</span>
                      <button onClick={() => handleCopy(currentAccount)} className="text-slate-400 hover:text-blue-600">
                        {copied ? <CheckCircle size={14} className="text-green-500" /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>
                )}
                {method === 'unified' && (
                  <p className="text-[10px] text-slate-400 leading-relaxed text-center bg-white p-2 rounded-lg mt-2">
                    يرجى إرسال الحوالة باسم المذكور أعلاه من أي شبكة تحويل موحدة (النجم، الامتياز، يمن اكسبرس، إلخ)
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-bold text-slate-700">بيانات العملية</label>
              <input 
                type="number" 
                placeholder="المبلغ المحول"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none"
              />
              <input 
                type="text" 
                placeholder={method === 'unified' ? "رقم الحوالة" : "رقم المرجع"}
                value={ref}
                onChange={e => setRef(e.target.value)}
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none"
              />
            </div>

            <button 
              disabled={!amount || !ref}
              onClick={() => onConfirm(Number(amount), ref)}
              className="w-full bg-blue-600 disabled:bg-slate-300 text-white font-black py-4 rounded-xl shadow-lg active:scale-95 transition-all"
            >
              تأكيد الشحن
            </button>
            <button onClick={() => setMethod(null)} className="w-full text-slate-400 text-sm font-bold">تغيير الطريقة</button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

const MethodButton: React.FC<{ title: string, subtitle: string, icon: React.ReactNode, onClick: () => void }> = ({ title, subtitle, icon, onClick }) => (
  <button 
    onClick={onClick}
    className="w-full flex items-center gap-4 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-blue-100 hover:bg-slate-50 transition-all active:scale-95 group"
  >
    {icon}
    <div className="text-right flex-1">
      <h4 className="font-black text-slate-800 text-base">{title}</h4>
      <p className="text-slate-500 text-[10px]">{subtitle}</p>
    </div>
    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
      <ChevronLeft size={16} />
    </div>
  </button>
);

const ChevronLeft: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m15 18-6-6 6-6" />
  </svg>
);
