import React from 'react';
import { motion } from 'motion/react';
import { Info, Baby, AlertTriangle, Activity, MessageCircle } from 'lucide-react';

export const ChildDevelopment = () => {
  const developmentData = [
    {
      age: '1 месяц',
      motor: 'Кратковременно поднимает голову лёжа на животе.',
      social: 'Реагирует на звук, смотрит на лицо взрослого.',
      alert: 'Слабое сосание, выраженная вялость, отсутствие реакции на звук или свет.'
    },
    {
      age: '2 месяца',
      motor: 'Лучше удерживает голову, активнее двигает руками и ногами.',
      social: 'Появляется улыбка, ребёнок следит за предметом.',
      alert: 'Сильная сонливость, отсутствие зрительного контакта, слабая двигательная активность.'
    },
    {
      age: '3 месяца',
      motor: 'Удерживает голову, опирается на предплечья.',
      social: 'Оживляется при общении, начинает гулить.',
      alert: 'Нарушение мышечного тонуса, отсутствие удержания головы, слабая реакция на взрослого.'
    },
    {
      age: '4 месяца',
      motor: 'Переворачивается на бок, тянется к игрушке.',
      social: 'Узнаёт близких, активно реагирует на общение.',
      alert: 'Отсутствие интереса к игрушкам, выраженная скованность или вялость.'
    },
    {
      age: '5 месяцев',
      motor: 'Переворачивается со спины на живот, берёт предметы.',
      social: 'Эмоционально реагирует на взрослых, интересуется окружающим.',
      alert: 'Отсутствие попыток переворота, слабая активность, нарушение тонуса.'
    },
    {
      age: '6 месяцев',
      motor: 'Переворачивается, может сидеть с поддержкой.',
      social: 'Активно тянется к предметам, различает близких.',
      alert: 'Не удерживает голову, не интересуется игрушками, не пытается менять положение тела.'
    },
    {
      age: '7 месяцев',
      motor: 'Сидит с поддержкой или самостоятельно.',
      social: 'Лепечет, реагирует на имя.',
      alert: 'Отсутствие лепета, слабая двигательная активность, отсутствие реакции на обращение.'
    },
    {
      age: '8 месяцев',
      motor: 'Ползает или пытается ползать, опирается на руки.',
      social: 'Различает близких и чужих, проявляет эмоции.',
      alert: 'Не сидит, не опирается на руки, мало реагирует на окружающих.'
    },
    {
      age: '9 месяцев',
      motor: 'Сидит, ползает, может вставать у опоры.',
      social: 'Активно общается жестами и звуками.',
      alert: 'Отсутствие попыток сидеть, ползать или вставать у опоры.'
    },
    {
      age: '10 месяцев',
      motor: 'Встаёт у опоры, переступает.',
      social: 'Повторяет звуки, проявляет интерес к предметам.',
      alert: 'Выраженная задержка движений, отсутствие интереса к предметам.'
    },
    {
      age: '11 месяцев',
      motor: 'Ходит у опоры, активно ползает.',
      social: 'Понимает простые просьбы, активно взаимодействует со взрослыми.',
      alert: 'Не реагирует на обращение, мало двигается, нет попыток вставать.'
    },
    {
      age: '12 месяцев',
      motor: 'Может делать первые шаги, стоит у опоры.',
      social: 'Произносит простые слоги или слова, понимает обращённую речь.',
      alert: 'Не стоит у опоры, нет реакции на речь, отсутствуют простые коммуникативные реакции.'
    }
  ];

  return (
    <section className="py-20 bg-blue-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
            <Baby className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Развитие ребёнка до года: на что обратить внимание родителям
          </h2>
          <p className="text-lg text-gray-600">
            Возрастные навыки помогают родителям и фельдшеру вовремя заметить возможные отклонения после перенесённой гипоксии плода.
          </p>
        </div>

        {/* Mobile View: Cards */}
        <div className="lg:hidden space-y-4 mb-12">
          {developmentData.map((row, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-5 rounded-2xl border border-blue-100 shadow-sm"
            >
              <div className="mb-4">
                <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold bg-blue-100 text-blue-800">
                  {row.age}
                </span>
              </div>
              <div className="space-y-4 text-sm">
                <div className="flex gap-3">
                  <Activity className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-gray-900 mb-0.5">Двигательное развитие:</strong>
                    <span className="text-gray-700">{row.motor}</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <MessageCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-gray-900 mb-0.5">Реакции и общение:</strong>
                    <span className="text-gray-700">{row.social}</span>
                  </div>
                </div>
                <div className="flex gap-3 pt-2 border-t border-gray-50">
                  <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-amber-900 mb-0.5">На что обратить внимание после гипоксии:</strong>
                    <span className="text-amber-800">{row.alert}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Desktop View: Table */}
        <div className="hidden lg:block overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-12 bg-white">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="py-5 px-6 font-semibold text-gray-900 w-32 bg-gray-50 sticky left-0 z-10 border-r border-gray-100">
                  Возраст
                </th>
                <th className="py-5 px-6 font-semibold text-gray-900 w-[28%]">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-emerald-600" />
                    Двигательное развитие
                  </div>
                </th>
                <th className="py-5 px-6 font-semibold text-gray-900 w-[28%]">
                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-blue-600" />
                    Реакции и общение
                  </div>
                </th>
                <th className="py-5 px-6 font-semibold text-gray-900">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    На что обратить внимание после гипоксии
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {developmentData.map((row, index) => (
                <tr 
                  key={index} 
                  className="transition-colors hover:bg-blue-50/30 bg-white"
                >
                  <td className="py-4 px-6 font-medium bg-white sticky left-0 z-10 border-r border-gray-100">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-blue-50 text-blue-700">
                      {row.age}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-700 leading-relaxed">
                    {row.motor}
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-700 leading-relaxed">
                    {row.social}
                  </td>
                  <td className="py-4 px-6 text-sm text-amber-900 bg-amber-50/30 leading-relaxed font-medium">
                    {row.alert}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Note */}
        <div className="max-w-3xl mx-auto">
          <div className="flex items-start gap-4 p-6 bg-blue-50 rounded-2xl border border-blue-100 mb-6">
            <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-blue-900 leading-relaxed font-medium">
              Темпы развития ребёнка могут отличаться. Однако выраженное отставание возрастных навыков, нарушение мышечного тонуса, судороги, отказ от еды, отсутствие реакции на звук или свет требуют консультации врача-педиатра или невролога.
            </p>
          </div>
          
          <p className="text-xs text-center text-gray-400 px-4">
            Адаптировано на основе открытых материалов о развитии ребёнка первого года жизни и используется в справочных целях.
          </p>
        </div>
      </div>
    </section>
  );
};