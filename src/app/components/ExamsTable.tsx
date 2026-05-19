import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck } from 'lucide-react';

export const ExamsTable = () => {
  const tableData = [
    {
      age: 'Период новорождённости',
      highlight: false,
      specialists: 'Врач-педиатр',
      labs: 'Неонатальный скрининг на врождённые и наследственные заболевания, расширенный неонатальный скрининг, аудиологический скрининг',
      importance: 'Раннее выявление врождённых и функциональных нарушений, которые могут влиять на развитие ребёнка.'
    },
    {
      age: '1 месяц',
      highlight: true,
      specialists: 'Врач-педиатр, детский хирург, офтальмолог',
      labs: 'УЗИ органов брюшной полости, УЗИ почек, УЗИ тазобедренных суставов, эхокардиография, нейросонография, офтальмоскопия в условиях мидриаза',
      importance: 'Оценка состояния головного мозга, сердца, внутренних органов, зрения и опорно-двигательной системы.'
    },
    {
      age: '2 месяца',
      highlight: false,
      specialists: 'Врач-педиатр',
      labs: 'Плановые исследования перечнем приказа №211н не предусмотрены',
      importance: 'Контроль питания, сна, прибавки массы тела и общего состояния ребёнка.'
    },
    {
      age: '3 месяца',
      highlight: true,
      specialists: 'Врач-педиатр, врач-невролог, врач-травматолог-ортопед',
      labs: 'Общий клинический анализ крови, общий клинический анализ мочи',
      importance: 'Оценка нервно-психического развития, мышечного тонуса, двигательной активности и общего состояния.'
    },
    {
      age: '4 месяца',
      highlight: false,
      specialists: 'Врач-педиатр',
      labs: 'Плановые исследования перечнем приказа №211н не предусмотрены',
      importance: 'Контроль физического развития, питания и формирования возрастных навыков.'
    },
    {
      age: '5 месяцев',
      highlight: false,
      specialists: 'Врач-педиатр',
      labs: 'Плановые исследования перечнем приказа №211н не предусмотрены',
      importance: 'Динамическое наблюдение за развитием ребёнка.'
    },
    {
      age: '6 месяцев',
      highlight: false,
      specialists: 'Врач-педиатр',
      labs: 'Плановые исследования перечнем приказа №211н не предусмотрены',
      importance: 'Контроль моторного развития, реакции на окружающих, питания и сна.'
    },
    {
      age: '7 месяцев',
      highlight: false,
      specialists: 'Врач-педиатр',
      labs: 'Плановые исследования перечнем приказа №211н не предусмотрены',
      importance: 'Оценка двигательной активности и общего состояния.'
    },
    {
      age: '8 месяцев',
      highlight: false,
      specialists: 'Врач-педиатр',
      labs: 'Плановые исследования перечнем приказа №211н не предусмотрены',
      importance: 'Контроль формирования возрастных навыков.'
    },
    {
      age: '9 месяцев',
      highlight: false,
      specialists: 'Врач-педиатр',
      labs: 'Плановые исследования перечнем приказа №211н не предусмотрены',
      importance: 'Оценка физического и нервно-психического развития.'
    },
    {
      age: '10 месяцев',
      highlight: false,
      specialists: 'Врач-педиатр',
      labs: 'Плановые исследования перечнем приказа №211н не предусмотрены',
      importance: 'Контроль поведения, питания и двигательных навыков.'
    },
    {
      age: '11 месяцев',
      highlight: false,
      specialists: 'Врач-педиатр',
      labs: 'Плановые исследования перечнем приказа №211н не предусмотрены',
      importance: 'Подготовка к комплексной оценке состояния ребёнка в 12 месяцев.'
    },
    {
      age: '12 месяцев',
      highlight: true,
      specialists: 'Врач-педиатр, врач-невролог, детский хирург, офтальмолог, оториноларинголог, детский стоматолог',
      labs: 'Общий клинический анализ крови, общий клинический анализ мочи, офтальмоскопия в условиях мидриаза, исследование вызванной отоакустической эмиссии, электрокардиография',
      importance: 'Комплексная оценка состояния здоровья, нервной системы, зрения, слуха и сердечно-сосудистой системы.'
    }
  ];

  return (
    <section id="schedule" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <ShieldCheck className="w-12 h-12 text-blue-500 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Профилактические медицинские осмотры детей первого года жизни
          </h2>
          <p className="text-lg text-gray-500">
            По приказу Минздрава России №211н
          </p>
        </div>

        {/* Mobile View: Cards */}
        <div className="md:hidden space-y-4">
          {tableData.map((row, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`p-5 rounded-2xl border shadow-sm ${row.highlight ? 'bg-blue-50/50 border-blue-200' : 'bg-white border-gray-100'}`}
            >
              <div className="mb-4">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${row.highlight ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                  {row.age}
                </span>
              </div>
              <div className="space-y-3 text-sm">
                <div>
                  <strong className="block text-gray-900 mb-1">Специалисты:</strong>
                  <span className="text-gray-700">{row.specialists}</span>
                </div>
                <div>
                  <strong className="block text-gray-900 mb-1">Исследования:</strong>
                  <span className="text-gray-600">{row.labs}</span>
                </div>
                <div className="pt-2">
                  <strong className="block text-emerald-900 mb-1">Почему это важно:</strong>
                  <span className="text-emerald-800">{row.importance}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Desktop View: Table */}
        <div className="hidden md:block overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="py-5 px-6 font-semibold text-gray-900 w-48 bg-gray-50 sticky left-0 z-10">
                  Возраст ребёнка
                </th>
                <th className="py-5 px-6 font-semibold text-gray-900 w-1/4">
                  Специалисты
                </th>
                <th className="py-5 px-6 font-semibold text-gray-900 w-1/3">
                  Лабораторные, инструментальные и иные исследования
                </th>
                <th className="py-5 px-6 font-semibold text-gray-900">
                  Почему это важно после гипоксии
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {tableData.map((row, index) => (
                <tr 
                  key={index} 
                  className={`transition-colors hover:bg-blue-50/50 ${row.highlight ? 'bg-blue-50/30' : 'bg-white'}`}
                >
                  <td className={`py-4 px-6 font-medium sticky left-0 z-10 ${row.highlight ? 'bg-blue-50/30' : 'bg-white'}`}>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${row.highlight ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                      {row.age}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-700">
                    {row.specialists}
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">
                    {row.labs}
                  </td>
                  <td className="py-4 px-6 text-sm text-emerald-800 bg-emerald-50/10">
                    {row.importance}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};