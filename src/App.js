import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import AnalyzerPage from './components/AnalyzerPage';
import './index.css';

export default function App() {
  const [page, setPage] = useState('landing');
  return page === 'landing'
    ? <LandingPage onEnter={() => setPage('analyzer')} />
    : <AnalyzerPage onBack={() => setPage('landing')} />;
}
