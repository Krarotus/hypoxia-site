import React from 'react';
import { motion } from 'motion/react';
import { Home, ClipboardList, Activity, AlertTriangle, ArrowRightCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export const FeldsherRole = () => {
  const roles = [
    {
      icon: <Home className="w-7 h-7" />,
      title: 'Первичный патронаж ребёнка'
    },
    {
      icon: <ClipboardList className="w-7 h-7" />,
      title: 'Оценка жалоб родителей'
    },
    {
      icon: <Activity className="w-7 h-7" />,
      title: 'Контроль физического и нервно-психического развития'
    },
    {
      icon: <AlertTriangle className="w-7 h-7" />,
      title: 'Выявление тревожных признаков'
    },
    {
      icon: <ArrowRightCircle className="w-7 h-7" />,
      title: 'Направление к врачу-специалисту'
    }
  ];

  return (
    <section id="feldsher" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 lg:order-2 text-center lg:text-left"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Роль фельдшера
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Фельдшер играет важную роль в раннем выявлении нарушений здоровья у детей группы риска, так как именно при регулярном наблюдении можно своевременно заметить отклонения в развитии ребёнка.
            </p>
            <div className="rounded-3xl overflow-hidden shadow-xl aspect-[4/3] relative hidden lg:block">
              <div className="absolute inset-0 bg-blue-900/10 z-10"></div>
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1632053005736-6bd9cfc4daf9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWRpYXRyaWNpYW4lMjBleGFtaW5pbmclMjBiYWJ5fGVufDF8fHx8MTc3ODY0ODczOHww&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Осмотр ребенка" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <div className="flex-1 w-full lg:order-1">
            <div className="grid gap-4">
              {roles.map((role, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white p-5 rounded-2xl shadow-sm border border-blue-100 flex items-center gap-5 hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                    {role.icon}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 leading-tight">{role.title}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};