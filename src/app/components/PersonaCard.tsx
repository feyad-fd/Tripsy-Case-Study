import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { ReactNode } from 'react';

interface Tool {
  name: string;
  icon: ReactNode;
}

interface PersonaCardProps {
  name: string;
  age: number;
  title: string;
  bio: string;
  goals: string;
  frustrations: string;
  quote: string;
  imageUrl: string;
  tools?: Tool[];
  delay?: number;
}

export function PersonaCard({
  name,
  age,
  title,
  bio,
  goals,
  frustrations,
  quote,
  imageUrl,
  tools,
  delay = 0,
}: PersonaCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
    >
      <div className="relative h-64 overflow-hidden">
        <ImageWithFallback
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 text-white">
          <h4 className="text-white font-bold">{name}, {age}</h4>
          <p className="text-sm text-white/90">{title}</p>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div>
          <h5 className="text-[#2171B5] font-bold mb-2">Bio</h5>
          <p className="text-gray-600">{bio}</p>
        </div>

        <div>
          <h5 className="text-[#2171B5] font-bold mb-2">Goals</h5>
          <p className="text-gray-600">{goals}</p>
        </div>

        <div>
          <h5 className="text-[#2171B5] font-bold mb-2">Frustrations</h5>
          <p className="text-gray-600">{frustrations}</p>
        </div>

        {tools && tools.length > 0 && (
          <div>
            <h5 className="text-[#2171B5] font-bold mb-2">Current Tools</h5>
            <div className="flex flex-wrap gap-3">
              {tools.map((tool, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg border border-gray-200"
                >
                  <span className="text-gray-700">{tool.icon}</span>
                  <span className="text-gray-700 text-sm font-medium">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-gray-200">
          <p className="text-gray-700 italic">"{quote}"</p>
        </div>
      </div>
    </motion.div>
  );
}
