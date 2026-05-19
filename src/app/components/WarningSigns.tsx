import React from 'react';
import { motion } from 'motion/react';
import { Moon, Baby, Coffee, AlertTriangle, Activity, Zap, Wind, Info } from 'lucide-react';

export const WarningSigns = () => {
  const signs = [
    { icon: <Baby className="w-6 h-6" />, title: 'Выраженная вялость' },
    { icon: <AlertTriangle className="w-6 h-6" />, title: 'Сильное беспокойство' },
    { icon: <Moon className="w-6 h-6" />, title: 'Нарушение сна' },
    { icon: <Coffee className="w-6 h-6" />, title: 'Плохое сосание' },
    { icon: <Activity className="w-6 h-6" />, title: 'Частые срыгивания' },
    { icon: <Zap className="w-6 h-6" />, title: 'Нарушение мышечного тонуса' },
    { icon: <AlertTriangle className="w-6 h-6" />, title: 'Задержка двигательных навыков' },
    { icon: <Zap className="w-6 h-6 text-red-500" />, title: 'Судороги' },
    { icon: <Wind className="w-6 h-6 text-red-500" />, title: 'Одышка' },
    { icon: <Wind className="w-6 h-6" />, title: 'Изменение цвета кожи' },
  ];

  return (
    <section id="warnings" className="py-20 bg-emerald-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            На что обратить внимание родителям
          </h2>
          <p className="text-gray-600">
            Признаки, которые могут свидетельствовать о возможных нарушениях у детей группы риска
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          {signs.map((sign, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-emerald-100/50 flex flex-col items-center text-center gap-4 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                {sign.icon}
              </div>
              <span className="font-medium text-gray-800">{sign.title}</span>
            </motion.div>
          ))}
        </div>

        <div className="flex items-start gap-4 p-6 bg-blue-50 rounded-2xl max-w-2xl mx-auto border border-blue-100">
          <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-blue-900 leading-relaxed">
            <strong className="font-semibold block mb-1">Важно:</strong>
            Информация носит справочный характер и не заменяет консультацию врача. При появлении любых тревожных симптомов обратитесь к специалисту.
          </p>
        </div>
      </div>
    </section>
  );
};