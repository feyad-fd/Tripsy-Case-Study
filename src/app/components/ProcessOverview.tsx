import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import researchImage from '../../assets/research.png';
import ideateImage from '../../assets/ideate.png';
import prototypeImage from '../../assets/prototype.png';
import validateImage from '../../assets/validate.png';
import synthesiseImage from "figma:asset/a2669684f7e859709a2dffaaa3e66e4dc69fe540.png";

const processStages = [
  { 
    number: 1,
    name: 'Research', 
    description: 'User interviews, market analysis, and competitive research',
    image: researchImage,
    badgeColor: '#7DB4DC'
  },
  { 
    number: 2,
    name: 'Synthesize', 
    description: 'Analyzing findings and identifying key insights',
    image: synthesiseImage,
    badgeColor: '#5A9BCB'
  },
  { 
    number: 3,
    name: 'Ideate', 
    description: 'Brainstorming solutions and creative exploration',
    image: ideateImage,
    badgeColor: '#2171B5'
  },
  { 
    number: 4,
    name: 'Prototype', 
    description: 'Building iterative prototypes and refining designs',
    image: prototypeImage,
    badgeColor: '#1A5A91'
  },
  { 
    number: 5,
    name: 'Validate', 
    description: 'Testing with users and gathering feedback',
    image: validateImage,
    badgeColor: '#13406B'
  },
];

export function ProcessOverview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="w-full"
    >
      <div className="text-center mb-12">
        <h3 className="mb-4 font-bold" style={{ color: '#2171B5' }}>Design Thinking Process</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 items-start">
        {processStages.map((stage, index) => (
          <motion.div
            key={stage.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            className="relative bg-white rounded-2xl shadow-md hover:shadow-lg transition-all p-6"
          >
            {/* Numbered badge */}
            <div 
              className="absolute -top-4 -left-4 w-12 h-12 rounded-full flex items-center justify-center shadow-md"
              style={{ backgroundColor: stage.badgeColor }}
            >
              <span className="text-white text-xl font-bold">{stage.number}</span>
            </div>

             {/* Image */}
             <div className="mb-4 rounded-2xl overflow-hidden">
               <ImageWithFallback
                 src={stage.image} 
                 alt={stage.name}
                 className="w-full h-[160px] object-cover"
                 loading="lazy"
               />
             </div>

            {/* Title */}
            <h4 className="mb-0 font-bold text-center">{stage.name}</h4>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
