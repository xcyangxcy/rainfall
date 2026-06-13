import React from 'react';
import { motion } from 'motion/react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  color: string;
}

export default function MetricCard({ title, value, subtitle, icon, color }: MetricCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-xl p-5 border border-slate-100 shadow-xs flex items-center justify-between gap-4"
    >
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{title}</span>
        <span className="text-2xl font-bold font-mono text-slate-800 tracking-tight">{value}</span>
        {subtitle && <span className="text-xs text-slate-400">{subtitle}</span>}
      </div>
      <div className={`p-3 rounded-lg ${color} shrink-0`}>
        {icon}
      </div>
    </motion.div>
  );
}
