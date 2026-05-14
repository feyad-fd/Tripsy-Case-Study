import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  stat: string;
  description: string;
  delay?: number;
}

export function StatCard({ icon: Icon, stat, description, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.05 }}
      className="bg-white p-6 rounded-lg shadow-sm border-l-4 cursor-pointer"
      style={{ borderLeftColor: '#2171B5' }}
    >
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-lg" style={{ backgroundColor: '#2171B5' }}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div>
          <div className="text-2xl mb-1" style={{ color: '#2171B5' }}>{stat}</div>
          <p className="text-gray-600">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}
