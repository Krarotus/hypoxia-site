import React from 'react';
import { motion } from 'motion/react';
import { Wind, Activity, ShieldCheck } from 'lucide-react';

export const HypoxiaInfo = () => {
  const cards = [
    {
      icon: <Wind className="w-8 h-8 text-blue-500" />,
      title: 'Причины гипоксии',
      description: 'Факторы здоровья матери, особенности течения беременности или осложнения в родах, приводящие к нехватке кислорода.',
    },
    {
      icon: <Activity className="w-8 h-8 text-emerald-500" />,
      title: 'Возможные последствия',
      description: 'Риск неврологических нарушений, задержка психомоторного развития, проблемы с тонусом мышц и сном.',
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-indigo-500" />,
      title: 'Почему важно наблюдение',
      description: 'Своевременное выявление тревожных симптомов позволяет начать раннюю коррекцию и поддержку развития ребёнка.',
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Что такое гипоксия плода?
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
            <strong className="text-blue-900 font-semibold">Гипоксия плода</strong> — это состояние, при котором ребёнок во внутриутробном периоде испытывает недостаток кислорода. После рождения такие дети могут нуждаться в более внимательном наблюдении в течение первого года жизни.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-16 h-16 rounded-xl bg-gray-50 flex items-center justify-center mb-6">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{card.title}</h3>
              <p className="text-gray-600 leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};