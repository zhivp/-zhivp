
import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

interface SocialCardProps {
  title: string;
  handle: string;
  url: string;
  icon: React.ReactNode;
  primary?: boolean;
}

export const SocialCard: React.FC<SocialCardProps> = ({ title, handle, url, icon, primary }) => {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`group relative flex items-center justify-between p-4 rounded-xl border transition-all duration-300 overflow-hidden ${
        primary 
          ? 'bg-white/10 border-white/20 hover:border-cyan-500/50 hover:bg-white/15' 
          : 'bg-black/40 border-white/5 hover:border-white/20 hover:bg-black/60'
      }`}
    >
      {/* Gloss Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      
      <div className="flex items-center gap-4">
        <div className={`p-2.5 rounded-lg ${primary ? 'bg-cyan-500/20 text-cyan-400' : 'bg-white/5 text-gray-400'} group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
        <div className="text-left">
          <p className="text-[10px] mono text-gray-500 uppercase tracking-[0.2em] mb-0.5">{title}</p>
          <p className={`font-semibold tracking-tight ${primary ? 'text-white' : 'text-gray-300'}`}>{handle}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs mono text-gray-600 group-hover:text-cyan-500/80 transition-colors">
        <span className="hidden sm:inline">Connect</span>
        <ExternalLink className="w-4 h-4" />
      </div>

      {primary && (
        <div className="absolute right-0 top-0 h-full w-1 bg-cyan-500/50" />
      )}
    </motion.a>
  );
};
