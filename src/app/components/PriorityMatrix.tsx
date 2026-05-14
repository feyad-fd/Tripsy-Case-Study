import { motion } from 'motion/react';

interface MatrixItem {
  text: string;
}

interface QuadrantProps {
  title: string;
  items: string[];
  bgColor: string;
  delay?: number;
}

function Quadrant({ title, items, bgColor, delay = 0 }: QuadrantProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className="p-6 rounded-lg border-2 border-gray-200"
      style={{ backgroundColor: bgColor }}
    >
      <h4 className="mb-4 text-gray-900">{title}</h4>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <motion.li
            key={index}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: delay + index * 0.1 }}
            className="flex items-start gap-2 text-gray-700"
          >
            <span className="text-[#2171B5] mt-1">•</span>
            <span>{item}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

export function PriorityMatrix() {
  const quadrants = [
    {
      title: 'HIGH IMPACT LOW EFFORT',
      items: [
        'Matching Algorithm for compatibility',
        'Create and Join Existing Trips',
        'Feed for Travel Stories',
        'Location Sharing',
      ],
      bgColor: '#E8F4F8',
      delay: 0,
    },
    {
      title: 'HIGH IMPACT HIGH EFFORT',
      items: [
        'Chatbot (Safety Tips + Travel Help + Helpline Database)',
        'Create Custom Itineraries / AI-Generated Plans',
        'Create Your Own Trips',
      ],
      bgColor: '#D0E8F2',
      delay: 0.1,
    },
    {
      title: 'LOW IMPACT LOW EFFORT',
      items: [
        'Community section',
        'Flag Badges on Profile',
      ],
      bgColor: '#F5F5F5',
      delay: 0.2,
    },
    {
      title: 'LOW IMPACT HIGH EFFORT',
      items: [
        'Facetime',
      ],
      bgColor: '#E5E5E5',
      delay: 0.3,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {quadrants.map((quadrant, index) => (
        <Quadrant key={index} {...quadrant} />
      ))}
    </div>
  );
}
