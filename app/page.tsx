'use client';

import React, { useState } from 'react';
import FileUploader from '@/components/FileUploader';
import LoadingAnimation from '@/components/LoadingAnimation';
import Dashboard from '@/components/Dashboard';
import { AnalysisResult, AnalysisState } from '@/types/analysis';
import {
  Code2,
  Sparkles,
  Shield,
  Zap,
  AlertCircle,
  Github,
  ChevronRight
} from 'lucide-react';

export default function Home() {
  const [state, setState] = useState<AnalysisState>({
    isAnalyzing: false,
    result: null,
    error: null,
    fileName: null,
    fileContent: null,
  });

  const handleFileSelect = (content: string, fileName: string) => {
    setState(prev => ({
      ...prev,
      fileContent: content,
      fileName: fileName,
      error: null,
    }));
  };

  const handleAnalyze = async () => {
    if (!state.fileContent || !state.fileName) return;

    setState(prev => ({ ...prev, isAnalyzing: true, error: null }));

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content: state.fileContent,
          fileName: state.fileName,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Analiz sırasında bir hata oluştu.');
      }

      setState(prev => ({
        ...prev,
        isAnalyzing: false,
        result: data as AnalysisResult,
      }));
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        isAnalyzing: false,
        error: error.message || 'Beklenmeyen bir hata oluştu.',
      }));
    }
  };

  const handleReset = () => {
    setState({
      isAnalyzing: false,
      result: null,
      error: null,
      fileName: null,
      fileContent: null,
    });
  };

  // Show loading animation
  if (state.isAnalyzing) {
    return <LoadingAnimation fileName={state.fileName || undefined} />;
  }

  // Show dashboard with results
  if (state.result && state.fileName) {
    return (
      <Dashboard
        result={state.result}
        fileName={state.fileName}
        onReset={handleReset}
      />
    );
  }

  // Show main upload page
  return (
    <main className="min-h-screen bg-background overflow-hidden flex flex-col">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-radial from-primary/5 to-transparent" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-border/50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center shadow-lg shadow-primary/20">
              <Code2 size={22} className="text-white" />
            </div>
            <div>
              <h1 className="font-bold text-foreground">Code Analyzer</h1>
              <p className="text-xs text-muted">AI Destekli Kod Kalite Analizi</p>
            </div>
          </div>
          <a
            href="https://github.com/abdullah-tanriverdi"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center text-muted hover:text-foreground hover:border-primary/50 transition-all"
          >
            <Github size={20} />
          </a>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center">
        {/* Compact Title */}
        <section className="max-w-6xl mx-auto px-6 pt-8 pb-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 fade-in">
            <span className="gradient-text">AI Destekli</span> Kod Kalite Analizörü
          </h2>
          <p className="text-muted max-w-xl mx-auto fade-in stagger-1">
            Kodunuzu yapay zeka ile analiz edin, güvenlik ve performans sorunlarını tespit edin.
          </p>
        </section>

        {/* Upload Section - NOW AT TOP */}
        <section className="max-w-6xl mx-auto px-6 pb-8 w-full">
          <FileUploader
            onFileSelect={handleFileSelect}
            isDisabled={state.isAnalyzing}
          />

          {/* Analyze Button */}
          {state.fileContent && (
            <div className="text-center mt-6 fade-in">
              <button
                onClick={handleAnalyze}
                disabled={state.isAnalyzing}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-purple-600 text-white font-semibold text-lg shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Sparkles size={22} />
                <span>Kodu Analiz Et</span>
                <ChevronRight size={22} />
              </button>
            </div>
          )}

          {/* Error Message */}
          {state.error && (
            <div className="mt-6 max-w-2xl mx-auto p-4 rounded-xl bg-error/10 border border-error/20 flex items-start gap-3 fade-in">
              <AlertCircle size={20} className="text-error shrink-0 mt-0.5" />
              <div>
                <p className="text-error font-medium">Hata</p>
                <p className="text-error/80 text-sm">{state.error}</p>
              </div>
            </div>
          )}
        </section>


      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 mt-auto">
        <div className="max-w-6xl mx-auto px-6 py-4 text-center">
          <p className="text-xs text-muted">
            Yapay zeka destekli kod analizi • Güvenli ve gizli • Verileriniz saklanmaz
          </p>
        </div>
      </footer>
    </main>
  );
}
