
import React from 'react';
import { motion } from 'framer-motion';
import { Wifi } from 'lucide-react';

export const SplashScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-blue-600 flex flex-col items-center justify-center z-50 overflow-hidden">
      {/* Animated Waves */}
      <div className="relative flex items-center justify-center">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            initial={{ scale: 0.5, opacity: 0.8 }}
            animate={{ scale: 2.5, opacity: 0 }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeOut"
            }}
            className="absolute border-4 border-white/30 rounded-full w-32 h-32"
          />
        ))}
        
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative z-10 flex flex-col items-center"
        >
          <div className="bg-white p-6 rounded-full shadow-2xl mb-4">
            <Wifi size={64} className="text-blue-600" />
          </div>
          <h1 className="text-4xl font-black text-white tracking-wider">رعد نت</h1>
          <p className="text-blue-100 mt-2 font-medium">الأسرع.. الأذكى.. الأفضل</p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 text-center"
      >
        <p className="text-white/80 text-sm">تم تصميم البرنامج بواسطة</p>
        <p className="text-white font-bold text-lg mt-1 tracking-wide">صلاح بارحيم</p>
      </motion.div>
    </div>
  );
};
