'use client';

import React from 'react';
import { AnalysisResult } from '@/types/analysis';
import ScoreCircle from './ScoreCircle';
import {
    FileCode,
    AlertCircle,
    AlertTriangle,
    Lightbulb,
    CheckCircle2,
    ArrowLeft,
    TrendingUp,
    Shield,
    Zap,
    Eye
} from 'lucide-react';

interface DashboardProps {
    result: AnalysisResult;
    fileName: string;
    onReset: () => void;
}

export default function Dashboard({ result, fileName, onReset }: DashboardProps) {
    const errorCount = result.issues.filter(i => i.type === 'error').length;
    const warningCount = result.issues.filter(i => i.type === 'warning').length;

    const getScoreGrade = (score: number) => {
        if (score >= 90) return { grade: 'A+', color: 'text-green-400', bg: 'bg-green-400/10' };
        if (score >= 80) return { grade: 'A', color: 'text-green-400', bg: 'bg-green-400/10' };
        if (score >= 70) return { grade: 'B', color: 'text-blue-400', bg: 'bg-blue-400/10' };
        if (score >= 60) return { grade: 'C', color: 'text-yellow-400', bg: 'bg-yellow-400/10' };
        if (score >= 40) return { grade: 'D', color: 'text-orange-400', bg: 'bg-orange-400/10' };
        return { grade: 'F', color: 'text-red-400', bg: 'bg-red-400/10' };
    };

    const gradeInfo = getScoreGrade(result.score);

    return (
        <div className="min-h-screen bg-background p-6 md:p-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8 fade-in">
                    <button
                        onClick={onReset}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-card border border-border text-muted hover:text-foreground hover:border-primary/50 transition-all"
                    >
                        <ArrowLeft size={18} />
                        <span>Yeni Analiz</span>
                    </button>
                    <div className="flex items-center gap-3">
                        <FileCode size={20} className="text-primary" />
                        <span className="font-mono text-sm bg-card px-3 py-1.5 rounded-lg border border-border">
                            {fileName}
                        </span>
                    </div>
                </div>

                {/* Score Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    {/* Main Score Card */}
                    <div className="lg:col-span-1 glass rounded-2xl p-8 text-center fade-in stagger-1 hover-lift">
                        <h2 className="text-lg font-semibold text-muted mb-6">Genel Kalite Puanı</h2>
                        <ScoreCircle score={result.score} size={200} />
                        <div className={`mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full ${gradeInfo.bg}`}>
                            <span className={`text-2xl font-bold ${gradeInfo.color}`}>{gradeInfo.grade}</span>
                            <span className="text-muted">Seviye</span>
                        </div>
                    </div>

                    {/* Stats Cards */}
                    <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4 fade-in stagger-2">
                        <div className="glass rounded-xl p-4 hover-lift">
                            <div className="w-10 h-10 rounded-lg bg-error/10 flex items-center justify-center mb-3">
                                <AlertCircle size={20} className="text-error" />
                            </div>
                            <p className="text-2xl font-bold text-foreground">{errorCount}</p>
                            <p className="text-sm text-muted">Hata</p>
                        </div>
                        <div className="glass rounded-xl p-4 hover-lift">
                            <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center mb-3">
                                <AlertTriangle size={20} className="text-warning" />
                            </div>
                            <p className="text-2xl font-bold text-foreground">{warningCount}</p>
                            <p className="text-sm text-muted">Uyarı</p>
                        </div>
                        <div className="glass rounded-xl p-4 hover-lift">
                            <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center mb-3">
                                <Lightbulb size={20} className="text-success" />
                            </div>
                            <p className="text-2xl font-bold text-foreground">{result.suggestions.length}</p>
                            <p className="text-sm text-muted">Öneri</p>
                        </div>
                        <div className="glass rounded-xl p-4 hover-lift">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                                <CheckCircle2 size={20} className="text-primary" />
                            </div>
                            <p className="text-2xl font-bold text-foreground">{result.score >= 70 ? 'İyi' : 'Düşük'}</p>
                            <p className="text-sm text-muted">Durum</p>
                        </div>
                    </div>
                </div>

                {/* Summary Section */}
                <div className="glass rounded-2xl p-6 mb-8 fade-in stagger-3 hover-lift">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Eye size={20} className="text-primary" />
                        </div>
                        <h3 className="text-lg font-semibold text-foreground">Özet Değerlendirme</h3>
                    </div>
                    <p className="text-foreground/80 leading-relaxed">{result.summary}</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Issues List */}
                    <div className="glass rounded-2xl p-6 fade-in stagger-3">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-lg bg-error/10 flex items-center justify-center">
                                <Shield size={20} className="text-error" />
                            </div>
                            <h3 className="text-lg font-semibold text-foreground">Tespit Edilen Sorunlar</h3>
                            <span className="ml-auto text-sm text-muted bg-card px-3 py-1 rounded-full">
                                {result.issues.length} adet
                            </span>
                        </div>

                        {result.issues.length === 0 ? (
                            <div className="text-center py-8">
                                <CheckCircle2 size={48} className="text-success mx-auto mb-4" />
                                <p className="text-foreground font-medium">Harika!</p>
                                <p className="text-muted text-sm">Herhangi bir sorun tespit edilmedi.</p>
                            </div>
                        ) : (
                            <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                                {result.issues.map((issue, index) => (
                                    <div
                                        key={index}
                                        className={`p-4 rounded-xl border transition-all hover:scale-[1.02] ${issue.type === 'error'
                                                ? 'bg-error/5 border-error/20 hover:border-error/40'
                                                : 'bg-warning/5 border-warning/20 hover:border-warning/40'
                                            }`}
                                    >
                                        <div className="flex items-start gap-3">
                                            {issue.type === 'error' ? (
                                                <AlertCircle size={18} className="text-error shrink-0 mt-0.5" />
                                            ) : (
                                                <AlertTriangle size={18} className="text-warning shrink-0 mt-0.5" />
                                            )}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className={`text-xs font-medium px-2 py-0.5 rounded ${issue.type === 'error'
                                                            ? 'bg-error/20 text-error'
                                                            : 'bg-warning/20 text-warning'
                                                        }`}>
                                                        {issue.type === 'error' ? 'HATA' : 'UYARI'}
                                                    </span>
                                                    <span className="text-xs text-muted font-mono">
                                                        Satır {issue.line}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-foreground/80">{issue.message}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Suggestions List */}
                    <div className="glass rounded-2xl p-6 fade-in stagger-4">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                                <TrendingUp size={20} className="text-success" />
                            </div>
                            <h3 className="text-lg font-semibold text-foreground">İyileştirme Önerileri</h3>
                            <span className="ml-auto text-sm text-muted bg-card px-3 py-1 rounded-full">
                                {result.suggestions.length} adet
                            </span>
                        </div>

                        {result.suggestions.length === 0 ? (
                            <div className="text-center py-8">
                                <Zap size={48} className="text-primary mx-auto mb-4" />
                                <p className="text-foreground font-medium">Mükemmel!</p>
                                <p className="text-muted text-sm">Kodunuz zaten optimize edilmiş görünüyor.</p>
                            </div>
                        ) : (
                            <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                                {result.suggestions.map((suggestion, index) => (
                                    <div
                                        key={index}
                                        className="p-4 rounded-xl bg-success/5 border border-success/20 hover:border-success/40 transition-all hover:scale-[1.02]"
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center shrink-0 mt-0.5">
                                                <span className="text-xs font-bold text-success">{index + 1}</span>
                                            </div>
                                            <p className="text-sm text-foreground/80">{suggestion}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-12 text-center fade-in">
                    <p className="text-sm text-muted">
                        AI Destekli Kod Kalite Analizörü ile analiz edildi
                    </p>
                </div>
            </div>
        </div>
    );
}
