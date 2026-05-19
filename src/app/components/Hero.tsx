import React from 'react';
import { motion } from 'motion/react';
import { Calendar, AlertCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-white pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center lg:text-left pt-12"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6">
              Медицинская памятка
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Наблюдение детей первого года жизни после перенесённой гипоксии плода
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto lg:mx-0">
              Информационный ресурс для родителей и фельдшеров
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a 
                href="#schedule" 
                className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors gap-2"
              >
                <Calendar className="w-5 h-5" />
                Посмотреть график осмотров
              </a>
              <a 
                href="#warnings" 
                className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-white hover:bg-gray-50 text-blue-900 border border-blue-200 rounded-xl font-medium transition-colors shadow-sm gap-2"
              >
                <AlertCircle className="w-5 h-5 text-blue-600" />
                Тревожные признаки
              </a>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 w-full"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-blue-900/10 z-10"></div>
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1581093794344-ceee452ef300?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RoZXIlMjBob2xkaW5nJTIwaW5mYW50JTIwc29mdCUyMGxpZ2h0fGVufDF8fHx8MTc3ODY0ODczN3ww&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Мама с ребенком" 
                className="w-full h-full object-cover object-center aspect-[4/3]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};