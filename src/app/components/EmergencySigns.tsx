import React from 'react';
import { motion } from 'motion/react';
import { PhoneCall, AlertOctagon } from 'lucide-react';

export const EmergencySigns = () => {
  const signs = [
    'Судороги',
    'Отказ от еды',
    'Нарушение дыхания',
    'Посинение кожи',
    'Выраженная вялость',
    'Резкое беспокойство',
    'Отсутствие реакции на звук или свет',
    'Резкое ухудшение общего состояния',
  ];

  return (
    <section className="py-20 bg-orange-50/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl p-8 md:p-12 border border-orange-100 shadow-sm relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <AlertOctagon className="w-48 h-48 text-orange-600" />
          </div>
          
          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start md:items-center">
            <div className="flex-shrink-0 bg-orange-100 p-4 rounded-2xl">
              <PhoneCall className="w-10 h-10 text-orange-600" />
            </div>
            
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Когда обращаться за помощью срочно
              </h2>
              <p className="text-gray-600 mb-6 font-medium">
                Немедленно вызовите скорую помощь или обратитесь к врачу, если у ребёнка наблюдаются:
              </p>
              
              <ul className="grid sm:grid-cols-2 gap-3">
                {signs.map((sign, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-800 font-medium bg-orange-50/50 p-3 px-4 rounded-xl border border-orange-100/50">
                    <div className="w-2 h-2 rounded-full bg-orange-500 flex-shrink-0" />
                    <span className="text-sm">{sign}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};