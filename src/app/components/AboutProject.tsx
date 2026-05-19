import React from 'react';
import { motion } from 'motion/react';
import { BookOpenCheck } from 'lucide-react';

export const AboutProject = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-blue-50/50 rounded-3xl p-8 md:p-10 border border-blue-100 flex flex-col md:flex-row gap-6 items-start"
        >
          <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center flex-shrink-0 text-blue-600 border border-blue-50">
            <BookOpenCheck className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">О проекте</h2>
            <p className="text-gray-700 leading-relaxed">
              Сайт разработан в рамках выпускной квалификационной работы на тему «Роль фельдшера в выявлении нарушений здоровья у детей до года, перенёсших гипоксию плода». Его цель — помочь родителям ориентироваться в признаках возможных нарушений здоровья и понимать важность профилактических осмотров ребёнка первого года жизни.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};