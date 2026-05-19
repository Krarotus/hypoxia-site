import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutProject } from './components/AboutProject';
import { HypoxiaInfo } from './components/HypoxiaInfo';
import { WarningSigns } from './components/WarningSigns';
import { ExamsTable } from './components/ExamsTable';
import { ChildDevelopment } from './components/ChildDevelopment';
import { FeldsherRole } from './components/FeldsherRole';
import { EmergencySigns } from './components/EmergencySigns';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans selection:bg-blue-200 selection:text-blue-900">
      <Header />
      <main id="home" className="pt-16">
        <Hero />
        <AboutProject />
        <HypoxiaInfo />
        <WarningSigns />
        <ExamsTable />
        <ChildDevelopment />
        <FeldsherRole />
        <EmergencySigns />
      </main>
      <Footer />
    </div>
  );
}