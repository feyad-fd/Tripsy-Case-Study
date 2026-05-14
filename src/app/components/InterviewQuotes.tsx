import React from 'react';
import { motion } from 'motion/react';

const quotesData = [
  {
    question: "How do you usually find people to travel with?",
    r1: <>I usually rely on <strong>communities</strong> on social media apps like instagram, whatsapp and facebook.</>,
    r2: <>Mostly my <strong>friends</strong>… and sometimes my friends' friends</>
  },
  {
    question: "What are your biggest challenges when planning a trip with someone?",
    r1: <><strong>Schedules</strong> never align. <strong>Preferences</strong> barely match.</>,
    r2: <>I am a <strong>mountain</strong> person and friends like <strong>beaches</strong>.</>
  },
  {
    question: "Have you used any apps to find travel partners? What did you like/dislike?",
    r1: <>Yes I did use <strong>tinder</strong> once to find someone to travel with. It was a good experience</>,
    r2: <>I am not aware of any apps <strong>particularly meant for travel</strong> but would really like to have one.</>
  },
  {
    question: "What features would make a travel companion app useful for you?",
    r1: <>Connect me with people who match my <strong>schedules and vibe</strong>.</>,
    r2: <>I like to go <strong>solo</strong> sometimes. Something that makes <strong>trip planning</strong> for me easy.</>
  },
  {
    question: "What would make you confident to join a trip with strangers?",
    r1: <>A little <strong>chat or a face time</strong>. If they smile like a normal human, I'm convinced.</>,
    r2: <>Being ensured that my <strong>safety is taken care of</strong>.</>
  }
];

export const InterviewQuotes = () => {
  return (
    <div className="w-full">
      <div className="flex flex-col gap-[32px] md:gap-[60px]">
        {quotesData.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex flex-col gap-[20px]"
          >
            {/* Question Card */}
            <div
              className="w-full rounded-[20px] p-[16px] md:p-[24px] shadow-sm"
              style={{ backgroundColor: '#dbeeff' }}
            >
              <h4
                className="font-bold m-0 leading-tight"
              >
                Q: "{item.question}"
              </h4>
            </div>

            {/* Response Cards */}
            <div className="flex flex-col md:grid md:grid-cols-2 gap-[20px]">
              <div
                className="w-full rounded-[20px] p-[16px] md:p-[24px] shadow-sm"
                style={{ backgroundColor: '#e8f4ff' }}
              >
                <p
                  className="font-medium m-0 leading-relaxed text-gray-600 text-sm md:text-base"
                >
                  R1: "{item.r1}"
                </p>
              </div>
              <div
                className="w-full rounded-[20px] p-[16px] md:p-[24px] shadow-sm"
                style={{ backgroundColor: '#f2f9ff' }}
              >
                <p
                  className="font-medium m-0 leading-relaxed text-gray-600 text-sm md:text-base"
                >
                  R2: "{item.r2}"
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
