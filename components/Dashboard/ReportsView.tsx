
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Calendar, Download, AlertCircle } from 'lucide-react';
import { Transaction, User } from '../../types';

interface ReportsViewProps {
  user: User;
  transactions: Transaction[];
}

export const ReportsView: React.FC<ReportsViewProps> = ({ user, transactions }) => {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [generating, setGenerating] = useState(false);

  const generatePDF = () => {
    if (!fromDate || !toDate) {
      alert('يرجى تحديد الفترة الزمنية');
      return;
    }
    setGenerating(true);
    
    // Simulate PDF Generation
    setTimeout(() => {
      alert(`تم توليد تقرير العمليات من ${fromDate} إلى ${toDate} بنجاح! سيتم التحميل الآن.`);
      setGenerating(false);
    }, 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto px-6 pt-8 pb-24">
      <h2 className="text-2xl font-black text-slate-800 mb-6 flex items-center gap-2">
        <FileText className="text-blue-600" />
        التقارير المالية
      </h2>

      <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm mb-6">
        <div className="flex items-center gap-3 mb-6 bg-blue-50 p-4 rounded-2xl">
          <AlertCircle size={24} className="text-blue-600 flex-shrink-0" />
          <p className="text-xs text-blue-800 font-bold leading-relaxed">
            يمكنك استخراج كشف حساب مفصل بصيغة PDF لجميع عملياتك خلال فترة محددة.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-black text-slate-500 mb-2 mr-1">من تاريخ</label>
            <div className="relative">
              <Calendar size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="date" 
                value={fromDate}
                onChange={e => setFromDate(e.target.value)}
                className="w-full pr-12 pl-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 outline-none font-bold text-slate-700"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-slate-500 mb-2 mr-1">إلى تاريخ</label>
            <div className="relative">
              <Calendar size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="date" 
                value={toDate}
                onChange={e => setToDate(e.target.value)}
                className="w-full pr-12 pl-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 outline-none font-bold text-slate-700"
              />
            </div>
          </div>

          <button 
            onClick={generatePDF}
            disabled={generating}
            className="w-full bg-slate-900 text-white font-black py-4 rounded-2xl shadow-lg flex items-center justify-center gap-3 mt-4 disabled:opacity-50"
          >
            {generating ? (
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                <FileText size={20} />
              </motion.div>
            ) : (
              <Download size={20} />
            )}
            تصدير ملف PDF
          </button>
        </div>
      </div>

      <div className="bg-slate-50 p-6 rounded-3xl border-2 border-dashed border-slate-200">
        <h5 className="text-slate-400 font-black text-xs uppercase mb-4 text-center">معاينة العمليات المحددة</h5>
        {transactions.length > 0 ? (
          <p className="text-center text-slate-500 text-sm font-bold">يوجد {transactions.length} عملية ستظهر في التقرير</p>
        ) : (
          <p className="text-center text-slate-400 text-sm">لا توجد عمليات مسجلة حالياً</p>
        )}
      </div>
    </div>
  );
};
