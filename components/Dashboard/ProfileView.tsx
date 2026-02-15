
import React from 'react';
import { User as UserIcon, Settings, Shield, Bell, HelpCircle, LogOut, ChevronLeft } from 'lucide-react';
import { User } from '../../types';

interface ProfileViewProps {
  user: User;
  onLogout: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ user, onLogout }) => {
  return (
    <div className="flex-1 overflow-y-auto pb-24">
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 pt-16 pb-12 px-8 text-center text-white rounded-b-[48px] shadow-xl">
        <div className="relative inline-block mb-4">
          <div className="w-28 h-28 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border-4 border-white/20">
            <UserIcon size={56} className="text-blue-400" />
          </div>
          <div className="absolute bottom-1 right-1 w-8 h-8 bg-green-500 border-4 border-slate-900 rounded-full" />
        </div>
        <h3 className="text-2xl font-black">{user.fullName}</h3>
        <p className="text-slate-400 font-mono tracking-widest mt-1 text-sm">{user.phone}</p>
      </div>

      <div className="px-6 -mt-8">
        <div className="bg-white rounded-3xl shadow-lg shadow-slate-200/50 p-6 space-y-2">
          <ProfileLink icon={<Settings size={20} className="text-blue-500" />} label="إعدادات الحساب" />
          <ProfileLink icon={<Shield size={20} className="text-indigo-500" />} label="الأمان والخصوصية" />
          <ProfileLink icon={<Bell size={20} className="text-orange-500" />} label="التنبيهات" />
          <ProfileLink icon={<HelpCircle size={20} className="text-emerald-500" />} label="مركز المساعدة" />
          <hr className="my-2 border-slate-50" />
          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-red-50 text-red-600 transition-colors group"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center group-hover:bg-red-200 transition-colors">
                <LogOut size={20} />
              </div>
              <span className="font-black">تسجيل الخروج</span>
            </div>
            <ChevronLeft size={18} />
          </button>
        </div>
      </div>

      <div className="px-10 mt-12 text-center">
        <p className="text-slate-300 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Developed By</p>
        <h4 className="text-slate-800 font-black text-lg">صلاح بارحيم</h4>
        <p className="text-slate-400 text-xs mt-1 italic opacity-60">Version 1.0.4 - Raad Net</p>
      </div>
    </div>
  );
};

const ProfileLink: React.FC<{ icon: React.ReactNode, label: string }> = ({ icon, label }) => (
  <button className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors group">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center group-hover:bg-white transition-colors">
        {icon}
      </div>
      <span className="font-black text-slate-700">{label}</span>
    </div>
    <ChevronLeft size={18} className="text-slate-300 group-hover:text-slate-600" />
  </button>
);

const ChevronLeft: React.FC<{ size: number, className?: string }> = ({ size, className }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m15 18-6-6 6-6" />
  </svg>
);
