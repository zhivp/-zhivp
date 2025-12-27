
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LogEntry {
  id: string;
  timestamp: string;
  text: string;
  status?: 'success' | 'process' | 'default';
}

export const SystemLog: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [step, setStep] = useState(0);

  const getTimestamp = () => new Date().toLocaleTimeString([], { hour12: false });

  useEffect(() => {
    if (step === 0) {
      // Шаг 1: Инициализация процесса получения IP
      setLogs([{
        id: 'initial-ip',
        timestamp: getTimestamp(),
        text: 'Получение IP-адреса',
        status: 'process'
      }]);
      
      // Таймер на 4 секунды (4000мс)
      const timer = setTimeout(() => {
        setStep(1);
      }, 4000); 
      
      return () => clearTimeout(timer);
    } 
    
    if (step === 1) {
      // Шаг 2: Вывод сообщения об успехе спустя 4 секунды
      setLogs(prev => {
        const updatedLogs = prev.map(log => 
          log.id === 'initial-ip' ? { ...log, status: 'default', text: 'Получение IP-адреса... ' } : log
        );
        return [
          ...updatedLogs,
          {
            id: 'success-ip',
            timestamp: getTimestamp(),
            text: 'успешно',
            status: 'success'
          }
        ];
      });
      setStep(2); // Конец последовательности
    }
  }, [step]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
      className="w-full bg-black/60 backdrop-blur-xl border border-white/5 rounded-xl p-4 text-left overflow-hidden relative shadow-2xl"
    >
      <div className="flex items-center justify-between mb-3 border-b border-white/5 pb-2">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/30" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/30" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/30" />
          </div>
          <span className="text-[10px] mono text-gray-500 uppercase tracking-widest ml-2">Secure Terminal</span>
        </div>
      </div>

      <div className="space-y-1.5 min-h-[40px]">
        <div className="flex flex-wrap items-center gap-x-2">
          <AnimatePresence mode="popLayout">
            {logs.map((log) => (
              <motion.div 
                key={log.id}
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                className="mono text-[11px] flex items-center gap-2"
              >
                {/* Показываем время только перед основным сообщением */}
                {log.id === 'initial-ip' && (
                  <span className="text-gray-700 shrink-0">[{log.timestamp}]</span>
                )}
                
                <span className={`break-all ${
                  log.status === 'success' ? 'text-green-400 font-bold' : 
                  log.status === 'process' ? 'text-cyan-400' : 'text-gray-400'
                }`}>
                  {log.text}
                  {log.status === 'process' && (
                    <span className="inline-flex ml-1">
                      <span className="animate-pulse">.</span>
                      <span className="animate-pulse delay-75">.</span>
                      <span className="animate-pulse delay-150">.</span>
                    </span>
                  )}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Grid Pattern Decoration */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:15px_15px]" />
    </motion.div>
  );
};
