
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Copy, Wallet, Send, PhoneCall, Home, Package, FileText, ClipboardList, 
  LogOut, CheckCircle2, MoreVertical, Search, Calendar, ChevronLeft
} from 'lucide-react';
import { User, Transaction, TransactionType } from '../../types';
import { RechargeModal } from './RechargeModal';
import { TransferModal } from './TransferModal';
import { MobileRechargeModal } from './MobileRechargeModal';
import { PackagesView } from './PackagesView';
import { HistoryView } from './HistoryView';
import { ReportsView } from './ReportsView';
import { ProfileView } from './ProfileView';

interface DashboardProps {
  user: User;
  setUser: (user: User) => void;
  onLogout: () => void;
  transactions: Transaction[];
  setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, setUser, onLogout, transactions, setTransactions }) => {
  const [activeTab, setActiveTab] = useState<'home' | 'packages' | 'records' | 'reports' | 'profile'>('home');
  const [activeModal, setActiveModal] = useState<'recharge' | 'transfer' | 'mobile' | null>(null);
  const [copyFeedback, setCopyFeedback] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopyFeedback(true);
    setTimeout(() => setCopyFeedback(false), 2000);
  };

  const addTransaction = (t: Omit<Transaction, 'id' | 'date' | 'status'>) => {
    const newTx: Transaction = {
      ...t,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
      status: 'completed'
    };
    setTransactions([newTx, ...transactions]);
    
    // Update balance
    if (t.type === TransactionType.RECHARGE || t.type === TransactionType.TRANSFER_RECEIVED) {
      setUser({ ...user, balance: user.balance + t.amount });
    } else {
      setUser({ ...user, balance: user.balance - t.amount });
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="flex-1 overflow-y-auto pb-24">
            {/* Header */}
            <div className="px-6 pt-8 pb-4 flex items-center justify-between">
              <div>
                <p className="text-slate-500 text-sm">مرحباً بك،</p>
                <h3 className="text-xl font-black text-slate-800">{user.fullName}</h3>
              </div>
              <button 
                onClick={onLogout}
                className="p-3 rounded-full bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors"
              >
                <LogOut size={20} />
              </button>
            </div>

            {/* Account Card */}
            <div className="px-6 py-4">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-3xl shadow-xl shadow-blue-500/20 text-white relative overflow-hidden"
              >
                {/* Decorative Pattern */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl" />
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-blue-400/20 rounded-full translate-x-1/3 translate-y-1/3 blur-xl" />

                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <p className="text-blue-100 text-xs font-bold mb-1 opacity-80">رقم الحساب المميز</p>
                      <div className="flex items-center gap-2 group">
                        <h4 className="text-2xl font-black tracking-widest font-mono">{user.accountNumber}</h4>
                        <button 
                          onClick={() => copyToClipboard(user.accountNumber)}
                          className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                        >
                          <Copy size={16} />
                        </button>
                        {copyFeedback && (
                          <motion.span 
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-[10px] bg-white text-blue-600 px-2 py-0.5 rounded-full font-bold"
                          >
                            تم النسخ
                          </motion.span>
                        )}
                      </div>
                    </div>
                    <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
                      <Wallet size={24} />
                    </div>
                  </div>

                  <div>
                    <p className="text-blue-100 text-xs font-bold mb-1 opacity-80">الرصيد المتاح</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-black">{user.balance.toLocaleString()}</span>
                      <span className="text-lg font-bold opacity-80">ريال</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Quick Actions */}
            <div className="px-6 py-8 grid grid-cols-3 gap-4">
              <ActionButton 
                icon={<Wallet className="text-blue-600" />} 
                label="شحن حساب" 
                onClick={() => setActiveModal('recharge')} 
              />
              <ActionButton 
                icon={<Send className="text-indigo-600" />} 
                label="تحويل عميل" 
                onClick={() => setActiveModal('transfer')} 
              />
              <ActionButton 
                icon={<PhoneCall className="text-emerald-600" />} 
                label="رصيد اتصال" 
                onClick={() => setActiveModal('mobile')} 
              />
            </div>

            {/* Recent Transactions List */}
            <div className="px-6">
              <div className="flex items-center justify-between mb-4">
                <h5 className="font-black text-slate-800">آخر العمليات</h5>
                <button onClick={() => setActiveTab('records')} className="text-blue-600 text-xs font-bold">عرض الكل</button>
              </div>
              <div className="space-y-3">
                {transactions.length === 0 ? (
                  <div className="py-12 text-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                    <ClipboardList className="mx-auto text-slate-300 mb-2" size={32} />
                    <p className="text-slate-400 text-sm">لا توجد عمليات سابقة</p>
                  </div>
                ) : (
                  transactions.slice(0, 5).map(tx => (
                    <TransactionItem key={tx.id} tx={tx} />
                  ))
                )}
              </div>
            </div>
          </div>
        );
      case 'packages':
        return <PackagesView onPurchase={(p) => {
          if (user.balance < p.price) {
             alert('رصيدك غير كافٍ');
             return false;
          }
          addTransaction({
            type: TransactionType.PACKAGE_PURCHASE,
            amount: p.price,
            details: `شراء ${p.name}`
          });
          return true;
        }} />;
      case 'records':
        return <HistoryView transactions={transactions} />;
      case 'reports':
        return <ReportsView user={user} transactions={transactions} />;
      case 'profile':
        return <ProfileView user={user} onLogout={onLogout} />;
    }
  };

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden">
      {renderContent()}

      {/* Bottom Navigation */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 px-4 py-3 flex justify-around items-center z-40">
        <NavButton active={activeTab === 'home'} icon={<Home size={22} />} label="الرئيسية" onClick={() => setActiveTab('home')} />
        <NavButton active={activeTab === 'packages'} icon={<Package size={22} />} label="الباقات" onClick={() => setActiveTab('packages')} />
        <NavButton active={activeTab === 'records'} icon={<ClipboardList size={22} />} label="السجلات" onClick={() => setActiveTab('records')} />
        <NavButton active={activeTab === 'reports'} icon={<FileText size={22} />} label="التقارير" onClick={() => setActiveTab('reports')} />
        <NavButton active={activeTab === 'profile'} icon={<MoreVertical size={22} />} label="حسابي" onClick={() => setActiveTab('profile')} />
      </div>

      {/* Modals */}
      <AnimatePresence>
        {activeModal === 'recharge' && (
          <RechargeModal 
            onClose={() => setActiveModal(null)} 
            onConfirm={(amt, ref) => {
              addTransaction({ type: TransactionType.RECHARGE, amount: amt, reference: ref });
              setActiveModal(null);
            }} 
          />
        )}
        {activeModal === 'transfer' && (
          <TransferModal 
            balance={user.balance}
            onClose={() => setActiveModal(null)} 
            onConfirm={(amt, acc, name) => {
              addTransaction({ type: TransactionType.TRANSFER_SENT, amount: amt, details: `إلى: ${name} (${acc})` });
              setActiveModal(null);
            }} 
          />
        )}
        {activeModal === 'mobile' && (
          <MobileRechargeModal 
            balance={user.balance}
            onClose={() => setActiveModal(null)} 
            onConfirm={(amt, phone) => {
              addTransaction({ type: TransactionType.MOBILE_RECHARGE, amount: amt, details: `للرقم: ${phone}` });
              setActiveModal(null);
            }} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// Sub-components for better organization
const ActionButton: React.FC<{ icon: React.ReactNode, label: string, onClick: () => void }> = ({ icon, label, onClick }) => (
  <button 
    onClick={onClick}
    className="flex flex-col items-center gap-2 group"
  >
    <div className="w-14 h-14 bg-white shadow-md border border-slate-100 rounded-2xl flex items-center justify-center group-active:scale-90 transition-all group-hover:bg-slate-50 group-hover:border-blue-100">
      {icon}
    </div>
    <span className="text-[11px] font-bold text-slate-600 tracking-tight">{label}</span>
  </button>
);

const NavButton: React.FC<{ active: boolean, icon: React.ReactNode, label: string, onClick: () => void }> = ({ active, icon, label, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-blue-600 scale-110' : 'text-slate-400 hover:text-slate-600'}`}
  >
    {icon}
    <span className="text-[10px] font-bold">{label}</span>
    {active && <motion.div layoutId="nav-dot" className="w-1 h-1 bg-blue-600 rounded-full" />}
  </button>
);

const TransactionItem: React.FC<{ tx: Transaction }> = ({ tx }) => (
  <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:border-blue-100 transition-colors">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
      tx.type === TransactionType.RECHARGE || tx.type === TransactionType.TRANSFER_RECEIVED 
        ? 'bg-emerald-50 text-emerald-600' 
        : 'bg-rose-50 text-rose-600'
    }`}>
      {tx.type === TransactionType.RECHARGE && <Wallet size={20} />}
      {tx.type === TransactionType.TRANSFER_SENT && <Send size={20} />}
      {tx.type === TransactionType.TRANSFER_RECEIVED && <Send className="rotate-180" size={20} />}
      {tx.type === TransactionType.PACKAGE_PURCHASE && <Package size={20} />}
      {tx.type === TransactionType.MOBILE_RECHARGE && <PhoneCall size={20} />}
    </div>
    <div className="flex-1">
      <h6 className="font-bold text-slate-800 text-sm">{tx.type}</h6>
      <p className="text-slate-400 text-[10px] mt-0.5">{new Date(tx.date).toLocaleDateString('ar-YE', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
    </div>
    <div className="text-right">
      <p className={`font-black text-sm ${
        tx.type === TransactionType.RECHARGE || tx.type === TransactionType.TRANSFER_RECEIVED 
          ? 'text-emerald-600' 
          : 'text-rose-600'
      }`}>
        {tx.type === TransactionType.RECHARGE || tx.type === TransactionType.TRANSFER_RECEIVED ? '+' : '-'}
        {tx.amount.toLocaleString()}
      </p>
      <span className="text-[9px] text-slate-400 font-bold uppercase">ريال</span>
    </div>
  </div>
);
