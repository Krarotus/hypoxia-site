import React from 'react';
import { FileText } from 'lucide-react';

export const Footer = () => {
  return (
    <footer id="footer" className="bg-gray-900 pt-16 pb-8 border-t border-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12 border-b border-gray-800 pb-12">
          <div className="text-center md:text-left max-w-2xl">
            <h3 className="text-xl font-bold mb-3">Наблюдение детей группы риска</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Сайт создан в рамках выпускной квалификационной работы и предназначен для санитарно-просветительной работы с родителями.
            </p>
          </div>
          
          <a
            href="https://normativ.kontur.ru/document?moduleId=1&documentId=500364"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            <FileText className="w-5 h-5" />
              Открыть памятку для родителей
          </a>
        </div>
        
        <div className="text-center text-sm text-gray-500 flex flex-col gap-2">
          <p className="text-gray-400 font-medium">
            Информация носит справочный характер и не заменяет консультацию врача.
          </p>
          <p>© {new Date().getFullYear()} Выпускная квалификационная работа. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
};