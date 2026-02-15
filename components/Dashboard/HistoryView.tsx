
import React from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, Filter } from 'lucide-react';
import { Transaction, TransactionType } from '../../types';

interface HistoryViewProps {
  transactions: Transaction[];
}

export const HistoryView: React.FC<HistoryViewProps> = ({ transactions }) => {
  return (
    <div className="flex-1 overflow-y-auto px-6 pt-8 pb-24">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">
          <ClipboardList className="text-blue-600" />
          سجل العمليات
        </h2>
        <button className="p-2 rounded-xl bg-slate-100 text-slate-600">
          <Filter size={20} />
        </button>
      </div>

      <div className="space-y-3">
        {transactions.length === 0 ? (
          <div className="py-20 text-center text-slate-400">
            <ClipboardList className="mx-auto mb-4 opacity-20" size={64} />
            <p className="font-bold">لا توجد سجلات حالياً</p>
            <p className="text-xs mt-1">ابدأ بعملية شحن أو شراء باقة</p>
          </div>
        ) : (
          transactions.map((tx, idx) => (
            <motion.div
              key={tx.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center gap-4 hover:border-blue-100"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                tx.type === TransactionType.RECHARGE ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
              }`}>
                {tx.type === TransactionType.RECHARGE ? '↑' : '↓'}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h6 className="font-bold text-slate-800 text-sm">{tx.type}</h6>
                  <span className={`text-sm font-black ${
                    tx.type === TransactionType.RECHARGE ? 'text-emerald-600' : 'text-rose-600'
                  }`}>
                    {tx.type === TransactionType.RECHARGE ? '+' : '-'}{tx.amount.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-end mt-1">
                  <p className="text-[10px] text-slate-400">{tx.details || (tx.reference ? `مرجع: ${tx.reference}` : '')}</p>
                  <p className="text-[10px] text-slate-400">{new Date(tx.date).toLocaleDateString('ar-YE')}</p>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};
